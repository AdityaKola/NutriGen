import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Tables, TablesInsert } from '@/integrations/supabase/types';

type Recipe = Tables<'recipes'>;
type RecipeInsert = TablesInsert<'recipes'>;

interface Ingredient {
  name: string;
  amount: string;
}

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchRecipes = async () => {
    if (!user) {
      setRecipes([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRecipes(data || []);
    } catch (error: any) {
      console.error('Error fetching recipes:', error);
      toast({
        title: 'Error loading recipes',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [user]);

  const generateRecipe = async (prompt: string): Promise<Recipe | null> => {
    if (!user) {
      toast({
        title: 'Please sign in',
        description: 'You need to be signed in to generate recipes.',
        variant: 'destructive',
      });
      return null;
    }

    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-nutritionist', {
        body: {
          type: 'generate-recipe',
          messages: [{ role: 'user', content: prompt }],
        },
      });

      if (error) throw error;

      // Parse the AI response as JSON
      let recipeData;
      try {
        const jsonMatch = data.message.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          recipeData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No JSON found in response');
        }
      } catch (parseError) {
        console.error('Error parsing recipe JSON:', parseError);
        toast({
          title: 'Recipe generation issue',
          description: 'Could not parse recipe data. Please try again.',
          variant: 'destructive',
        });
        return null;
      }

      // Save the recipe to the database
      const newRecipe: RecipeInsert = {
        user_id: user.id,
        title: recipeData.title,
        description: recipeData.description,
        ingredients: recipeData.ingredients,
        instructions: recipeData.instructions,
        calories_per_serving: recipeData.calories_per_serving,
        protein_grams: recipeData.protein_grams,
        carbs_grams: recipeData.carbs_grams,
        fat_grams: recipeData.fat_grams,
        prep_time_minutes: recipeData.prep_time_minutes,
        cook_time_minutes: recipeData.cook_time_minutes,
        servings: recipeData.servings,
        tags: recipeData.tags,
        is_public: false,
      };

      const { data: savedRecipe, error: saveError } = await supabase
        .from('recipes')
        .insert(newRecipe)
        .select()
        .single();

      if (saveError) throw saveError;

      setRecipes((prev) => [savedRecipe, ...prev]);
      toast({
        title: 'Recipe created!',
        description: `"${savedRecipe.title}" has been added to your recipes.`,
      });

      return savedRecipe;
    } catch (error: any) {
      console.error('Error generating recipe:', error);
      toast({
        title: 'Error generating recipe',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    } finally {
      setGenerating(false);
    }
  };

  const deleteRecipe = async (id: string) => {
    try {
      const { error } = await supabase.from('recipes').delete().eq('id', id);
      if (error) throw error;
      setRecipes((prev) => prev.filter((r) => r.id !== id));
      toast({
        title: 'Recipe deleted',
        description: 'The recipe has been removed.',
      });
    } catch (error: any) {
      toast({
        title: 'Error deleting recipe',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  return {
    recipes,
    loading,
    generating,
    fetchRecipes,
    generateRecipe,
    deleteRecipe,
  };
}
