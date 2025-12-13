import { useState, useEffect, useRef } from 'react';
import { Search, Clock, Users, Flame, ChefHat, Filter, Loader2, Trash2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useRecipes } from '@/hooks/useRecipes';
import gsap from 'gsap';

interface Ingredient {
  name: string;
  amount: string;
}

const Recipes = () => {
  const { recipes, loading, generating, generateRecipe, deleteRecipe } = useRecipes();
  const [searchQuery, setSearchQuery] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [activeTab, setActiveTab] = useState<'search' | 'ingredients'>('search');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<typeof recipes[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      '.recipe-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.recipe-card',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
    );
  }, [recipes]);

  const handleGenerate = async () => {
    const prompt = activeTab === 'search' 
      ? `Generate a healthy recipe for: ${searchQuery}`
      : `Generate a healthy recipe using these ingredients: ${ingredients}`;
    
    await generateRecipe(prompt);
    setSearchQuery('');
    setIngredients('');
  };

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getDifficultyColor = (prepTime: number | null, cookTime: number | null) => {
    const totalTime = (prepTime || 0) + (cookTime || 0);
    if (totalTime <= 20) return 'text-emerald-400 bg-emerald-400/20';
    if (totalTime <= 40) return 'text-amber-400 bg-amber-400/20';
    return 'text-rose-400 bg-rose-400/20';
  };

  const getDifficultyLabel = (prepTime: number | null, cookTime: number | null) => {
    const totalTime = (prepTime || 0) + (cookTime || 0);
    if (totalTime <= 20) return 'Easy';
    if (totalTime <= 40) return 'Medium';
    return 'Hard';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="recipe-header text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
              <ChefHat className="w-4 h-4" />
              AI Recipe Generator
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Generate <span className="gradient-text">Healthy Recipes</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Enter ingredients or search for dishes to discover
              delicious and nutritious AI-generated recipes.
            </p>
          </div>

          {/* Input Tabs */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="flex gap-2 mb-6 p-1 glass-card rounded-xl">
              <button
                onClick={() => setActiveTab('search')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'search'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Search className="w-4 h-4" />
                Search/Generate
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'ingredients'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Filter className="w-4 h-4" />
                By Ingredients
              </button>
            </div>

            {/* Search Input */}
            {activeTab === 'search' && (
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search or generate recipes (e.g., 'healthy pasta', 'low carb dinner')"
                    className="pl-12 h-14 bg-muted/50 border-border/50 text-lg"
                  />
                </div>
                <Button 
                  className="h-14 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground gap-2"
                  onClick={handleGenerate}
                  disabled={generating || !searchQuery.trim()}
                >
                  {generating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  Generate
                </Button>
              </div>
            )}

            {/* Ingredients Input */}
            {activeTab === 'ingredients' && (
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Input
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="Enter ingredients (e.g., 'chicken, broccoli, garlic')"
                    className="h-14 bg-muted/50 border-border/50 text-lg"
                  />
                  <Button 
                    className="h-14 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground gap-2"
                    onClick={handleGenerate}
                    disabled={generating || !ingredients.trim()}
                  >
                    {generating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    Generate
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Separate ingredients with commas. AI will generate recipes using what you have.
                </p>
              </div>
            )}
          </div>

          {/* Recipe Grid */}
          {filteredRecipes.length === 0 ? (
            <div className="text-center py-16">
              <ChefHat className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-xl font-display font-semibold mb-2">No recipes yet</h3>
              <p className="text-muted-foreground mb-6">
                Generate your first AI-powered recipe by entering a dish or ingredients above!
              </p>
            </div>
          ) : (
            <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="recipe-card glass-card rounded-2xl overflow-hidden group cursor-pointer feature-card"
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    setDialogOpen(true);
                  }}
                >
                  {/* Image Placeholder */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                    {recipe.image_url ? (
                      <img
                        src={recipe.image_url}
                        alt={recipe.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ChefHat className="w-16 h-16 text-primary/50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.prep_time_minutes, recipe.cook_time_minutes)}`}>
                        {getDifficultyLabel(recipe.prep_time_minutes, recipe.cook_time_minutes)}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-foreground">
                        <Flame className="w-4 h-4 text-primary" />
                        {recipe.calories_per_serving || 0} cal
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {recipe.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {recipe.description || 'A delicious AI-generated recipe.'}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {(recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0)} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {recipe.servings || 1} servings
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {recipe.tags?.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recipe Detail Dialog */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              {selectedRecipe && (
                <>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-display">{selectedRecipe.title}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6 pt-4">
                    <p className="text-muted-foreground">{selectedRecipe.description}</p>
                    
                    {/* Nutrition */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="font-bold text-primary">{selectedRecipe.calories_per_serving || 0}</div>
                        <div className="text-xs text-muted-foreground">Calories</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="font-bold text-primary">{selectedRecipe.protein_grams || 0}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="font-bold text-primary">{selectedRecipe.carbs_grams || 0}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <div className="font-bold text-primary">{selectedRecipe.fat_grams || 0}g</div>
                        <div className="text-xs text-muted-foreground">Fat</div>
                      </div>
                    </div>

                    {/* Ingredients */}
                    <div>
                      <h4 className="font-semibold mb-3">Ingredients</h4>
                      <ul className="space-y-2">
                        {(selectedRecipe.ingredients as unknown as Ingredient[])?.map((ing: Ingredient, i: number) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            {ing.amount} {ing.name}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Instructions */}
                    <div>
                      <h4 className="font-semibold mb-3">Instructions</h4>
                      <ol className="space-y-3">
                        {selectedRecipe.instructions?.map((step, i) => (
                          <li key={i} className="flex gap-3 text-sm">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Button
                      variant="destructive"
                      onClick={() => {
                        deleteRecipe(selectedRecipe.id);
                        setDialogOpen(false);
                      }}
                      className="w-full"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Recipe
                    </Button>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Recipes;
