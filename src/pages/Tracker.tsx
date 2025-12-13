import { useState, useEffect } from 'react';
import { Plus, Flame, TrendingUp, Calendar, Target, Camera, Utensils, Star, BarChart3, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useNutritionTracker } from '@/hooks/useNutritionTracker';
import gsap from 'gsap';

const Tracker = () => {
  const { logs, goals, totals, loading, addMeal, deleteMeal } = useNutritionTracker();
  const [isAddingMeal, setIsAddingMeal] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newMeal, setNewMeal] = useState({
    food_name: '',
    meal_type: 'Breakfast' as 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack',
    calories: '',
    protein_grams: '',
    carbs_grams: '',
    fat_grams: '',
  });

  const targetCalories = goals?.calories_goal || 2000;
  const targetProtein = goals?.protein_goal || 50;
  const targetCarbs = goals?.carbs_goal || 250;
  
  const remainingCalories = targetCalories - totals.calories;
  const progress = Math.min((totals.calories / targetCalories) * 100, 100);

  useEffect(() => {
    gsap.fromTo(
      '.tracker-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.stat-card',
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
    );

    gsap.fromTo(
      '.meal-entry',
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
    );
  }, []);

  const handleAddMeal = async () => {
    if (!newMeal.food_name || !newMeal.calories) return;

    setIsAddingMeal(true);
    await addMeal({
      food_name: newMeal.food_name,
      meal_type: newMeal.meal_type,
      calories: parseInt(newMeal.calories) || 0,
      protein_grams: parseFloat(newMeal.protein_grams) || 0,
      carbs_grams: parseFloat(newMeal.carbs_grams) || 0,
      fat_grams: parseFloat(newMeal.fat_grams) || 0,
    });

    setNewMeal({
      food_name: '',
      meal_type: 'Breakfast',
      calories: '',
      protein_grams: '',
      carbs_grams: '',
      fat_grams: '',
    });
    setIsAddingMeal(false);
    setDialogOpen(false);
  };

  const getHealthScore = () => {
    if (totals.calories >= targetCalories * 0.8 && totals.calories <= targetCalories * 1.1) return 92;
    if (totals.calories >= targetCalories * 0.6 && totals.calories <= targetCalories * 1.2) return 75;
    return 60;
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
          <div className="tracker-header flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
                <BarChart3 className="w-4 h-4" />
                Calorie Tracker
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
                Today's <span className="gradient-text">Progress</span>
              </h1>
              <p className="text-muted-foreground">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button variant="outline" className="gap-2">
                <Camera className="w-4 h-4" />
                Scan Food
              </Button>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground gap-2">
                    <Plus className="w-4 h-4" />
                    Add Meal
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Meal</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div>
                      <Label htmlFor="food_name">Food Name</Label>
                      <Input
                        id="food_name"
                        value={newMeal.food_name}
                        onChange={(e) => setNewMeal({ ...newMeal, food_name: e.target.value })}
                        placeholder="e.g., Grilled Chicken Salad"
                      />
                    </div>
                    <div>
                      <Label htmlFor="meal_type">Meal Type</Label>
                      <Select
                        value={newMeal.meal_type}
                        onValueChange={(value: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack') =>
                          setNewMeal({ ...newMeal, meal_type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Breakfast">Breakfast</SelectItem>
                          <SelectItem value="Lunch">Lunch</SelectItem>
                          <SelectItem value="Dinner">Dinner</SelectItem>
                          <SelectItem value="Snack">Snack</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="calories">Calories</Label>
                        <Input
                          id="calories"
                          type="number"
                          value={newMeal.calories}
                          onChange={(e) => setNewMeal({ ...newMeal, calories: e.target.value })}
                          placeholder="400"
                        />
                      </div>
                      <div>
                        <Label htmlFor="protein">Protein (g)</Label>
                        <Input
                          id="protein"
                          type="number"
                          value={newMeal.protein_grams}
                          onChange={(e) => setNewMeal({ ...newMeal, protein_grams: e.target.value })}
                          placeholder="30"
                        />
                      </div>
                      <div>
                        <Label htmlFor="carbs">Carbs (g)</Label>
                        <Input
                          id="carbs"
                          type="number"
                          value={newMeal.carbs_grams}
                          onChange={(e) => setNewMeal({ ...newMeal, carbs_grams: e.target.value })}
                          placeholder="45"
                        />
                      </div>
                      <div>
                        <Label htmlFor="fat">Fat (g)</Label>
                        <Input
                          id="fat"
                          type="number"
                          value={newMeal.fat_grams}
                          onChange={(e) => setNewMeal({ ...newMeal, fat_grams: e.target.value })}
                          placeholder="15"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleAddMeal}
                      disabled={isAddingMeal || !newMeal.food_name || !newMeal.calories}
                      className="w-full"
                    >
                      {isAddingMeal ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      Add Meal
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Calories */}
            <div className="stat-card glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Flame className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">Today</span>
              </div>
              <div className="text-3xl font-display font-bold text-foreground mb-1">
                {totals.calories.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                of {targetCalories.toLocaleString()} kcal
              </div>
              <Progress value={progress} className="h-2" />
              <div className="text-xs text-muted-foreground mt-2">
                {remainingCalories > 0 ? `${remainingCalories} kcal remaining` : 'Goal reached!'}
              </div>
            </div>

            {/* Protein */}
            <div className="stat-card glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-muted-foreground">Protein</span>
              </div>
              <div className="text-3xl font-display font-bold text-foreground mb-1">
                {Math.round(totals.protein)}g
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                of {targetProtein}g target
              </div>
              <Progress value={Math.min((totals.protein / targetProtein) * 100, 100)} className="h-2" />
            </div>

            {/* Carbs */}
            <div className="stat-card glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-muted-foreground">Carbs</span>
              </div>
              <div className="text-3xl font-display font-bold text-foreground mb-1">
                {Math.round(totals.carbs)}g
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                of {targetCarbs}g target
              </div>
              <Progress value={Math.min((totals.carbs / targetCarbs) * 100, 100)} className="h-2" />
            </div>

            {/* Health Score */}
            <div className="stat-card glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-muted-foreground">Score</span>
              </div>
              <div className="text-3xl font-display font-bold gradient-text mb-1">
                {getHealthScore()}/100
              </div>
              <div className="text-sm text-muted-foreground">
                Health Score
              </div>
              <div className="text-xs text-emerald-400 mt-2">
                {getHealthScore() >= 80 ? 'Excellent!' : getHealthScore() >= 60 ? 'Good' : 'Keep going!'}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Today's Meals */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Today's Meals
                </h2>
                
                {logs.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Utensils className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No meals logged yet today.</p>
                    <p className="text-sm">Click "Add Meal" to start tracking!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {logs.map((meal) => (
                      <div
                        key={meal.id}
                        className="meal-entry flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          meal.meal_type === 'Breakfast' ? 'bg-amber-500/20 text-amber-400' :
                          meal.meal_type === 'Lunch' ? 'bg-emerald-500/20 text-emerald-400' :
                          meal.meal_type === 'Dinner' ? 'bg-indigo-500/20 text-indigo-400' :
                          'bg-rose-500/20 text-rose-400'
                        }`}>
                          <Utensils className="w-5 h-5" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {meal.food_name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {meal.meal_type}
                          </div>
                        </div>

                        <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{meal.protein_grams || 0}g P</span>
                          <span>{meal.carbs_grams || 0}g C</span>
                          <span>{meal.fat_grams || 0}g F</span>
                        </div>

                        <div className="text-right">
                          <div className="font-display font-bold text-primary">
                            {meal.calories || 0}
                          </div>
                          <div className="text-xs text-muted-foreground">kcal</div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteMeal(meal.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <Button 
                  variant="outline" 
                  className="w-full mt-6 gap-2"
                  onClick={() => setDialogOpen(true)}
                >
                  <Plus className="w-4 h-4" />
                  Add Another Meal
                </Button>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Daily Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-muted-foreground">Total Calories</span>
                  <span className="font-bold text-foreground">{totals.calories} kcal</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-muted-foreground">Protein</span>
                  <span className="font-bold text-foreground">{Math.round(totals.protein)}g</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-muted-foreground">Carbs</span>
                  <span className="font-bold text-foreground">{Math.round(totals.carbs)}g</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-muted-foreground">Fat</span>
                  <span className="font-bold text-foreground">{Math.round(totals.fat)}g</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <span className="text-muted-foreground">Fiber</span>
                  <span className="font-bold text-foreground">{Math.round(totals.fiber)}g</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold gradient-text">
                    {logs.length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Meals logged today
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Tracker;
