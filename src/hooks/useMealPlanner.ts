import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Tables, TablesInsert } from '@/integrations/supabase/types';

type MealPlan = Tables<'meal_plans'>;
type MealPlanItem = Tables<'meal_plan_items'>;
type MealPlanInsert = TablesInsert<'meal_plans'>;
type MealPlanItemInsert = TablesInsert<'meal_plan_items'>;

export interface MealPlanWithItems extends MealPlan {
  items: MealPlanItem[];
}

export function useMealPlanner() {
  const [mealPlans, setMealPlans] = useState<MealPlanWithItems[]>([]);
  const [currentPlan, setCurrentPlan] = useState<MealPlanWithItems | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchMealPlans = async () => {
    if (!user) {
      setMealPlans([]);
      setCurrentPlan(null);
      setLoading(false);
      return;
    }

    try {
      const { data: plans, error: plansError } = await supabase
        .from('meal_plans')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (plansError) throw plansError;

      if (!plans || plans.length === 0) {
        setMealPlans([]);
        setCurrentPlan(null);
        setLoading(false);
        return;
      }

      // Fetch items for all plans
      const { data: items, error: itemsError } = await supabase
        .from('meal_plan_items')
        .select('*')
        .in('meal_plan_id', plans.map((p) => p.id));

      if (itemsError) throw itemsError;

      const plansWithItems: MealPlanWithItems[] = plans.map((plan) => ({
        ...plan,
        items: items?.filter((item) => item.meal_plan_id === plan.id) || [],
      }));

      setMealPlans(plansWithItems);
      setCurrentPlan(plansWithItems[0] || null);
    } catch (error: any) {
      console.error('Error fetching meal plans:', error);
      toast({
        title: 'Error loading meal plans',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMealPlans();
  }, [user]);

  const createMealPlan = async (
    name: string,
    startDate: string,
    endDate: string
  ): Promise<MealPlan | null> => {
    if (!user) {
      toast({
        title: 'Please sign in',
        description: 'You need to be signed in to create meal plans.',
        variant: 'destructive',
      });
      return null;
    }

    try {
      const newPlan: MealPlanInsert = {
        user_id: user.id,
        name,
        start_date: startDate,
        end_date: endDate,
      };

      const { data, error } = await supabase
        .from('meal_plans')
        .insert(newPlan)
        .select()
        .single();

      if (error) throw error;

      const planWithItems: MealPlanWithItems = { ...data, items: [] };
      setMealPlans((prev) => [planWithItems, ...prev]);
      setCurrentPlan(planWithItems);

      toast({
        title: 'Meal plan created!',
        description: `"${name}" is ready for planning.`,
      });

      return data;
    } catch (error: any) {
      console.error('Error creating meal plan:', error);
      toast({
        title: 'Error creating meal plan',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    }
  };

  const addMealToPlan = async (
    mealPlanId: string,
    item: Omit<MealPlanItemInsert, 'meal_plan_id'>
  ) => {
    try {
      const { data, error } = await supabase
        .from('meal_plan_items')
        .insert({ ...item, meal_plan_id: mealPlanId })
        .select()
        .single();

      if (error) throw error;

      setMealPlans((prev) =>
        prev.map((plan) =>
          plan.id === mealPlanId
            ? { ...plan, items: [...plan.items, data] }
            : plan
        )
      );

      if (currentPlan?.id === mealPlanId) {
        setCurrentPlan((prev) =>
          prev ? { ...prev, items: [...prev.items, data] } : null
        );
      }

      return data;
    } catch (error: any) {
      console.error('Error adding meal to plan:', error);
      toast({
        title: 'Error adding meal',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    }
  };

  const removeMealFromPlan = async (itemId: string) => {
    try {
      const { error } = await supabase
        .from('meal_plan_items')
        .delete()
        .eq('id', itemId);

      if (error) throw error;

      setMealPlans((prev) =>
        prev.map((plan) => ({
          ...plan,
          items: plan.items.filter((item) => item.id !== itemId),
        }))
      );

      if (currentPlan) {
        setCurrentPlan((prev) =>
          prev
            ? { ...prev, items: prev.items.filter((item) => item.id !== itemId) }
            : null
        );
      }

      toast({
        title: 'Meal removed',
        description: 'The meal has been removed from your plan.',
      });
    } catch (error: any) {
      toast({
        title: 'Error removing meal',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const deleteMealPlan = async (id: string) => {
    try {
      const { error } = await supabase.from('meal_plans').delete().eq('id', id);
      if (error) throw error;

      setMealPlans((prev) => prev.filter((plan) => plan.id !== id));
      if (currentPlan?.id === id) {
        setCurrentPlan(mealPlans.find((p) => p.id !== id) || null);
      }

      toast({
        title: 'Meal plan deleted',
        description: 'The meal plan has been removed.',
      });
    } catch (error: any) {
      toast({
        title: 'Error deleting meal plan',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const generateAIMealPlan = async (goal: string, days: number = 7) => {
    if (!user) return null;

    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-nutritionist', {
        body: {
          type: 'meal-plan',
          messages: [
            {
              role: 'user',
              content: `Create a ${days}-day meal plan for someone with the goal of "${goal}". Include breakfast, lunch, dinner, and 2 snacks for each day. Provide meal names with estimated calories and macros.`,
            },
          ],
        },
      });

      if (error) throw error;

      toast({
        title: 'Meal plan generated!',
        description: 'AI has created a personalized meal plan for you.',
      });

      return data.message;
    } catch (error: any) {
      console.error('Error generating meal plan:', error);
      toast({
        title: 'Error generating meal plan',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    } finally {
      setGenerating(false);
    }
  };

  return {
    mealPlans,
    currentPlan,
    loading,
    generating,
    setCurrentPlan,
    createMealPlan,
    addMealToPlan,
    removeMealFromPlan,
    deleteMealPlan,
    generateAIMealPlan,
    refetch: fetchMealPlans,
  };
}
