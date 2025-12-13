import { useState, useEffect } from 'react';
import { Calendar, Target, Dumbbell, Scale, Utensils, Plus, Loader2, Trash2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMealPlanner } from '@/hooks/useMealPlanner';
import gsap from 'gsap';

const MealPlanner = () => {
  const {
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
  } = useMealPlanner();

  const [goal, setGoal] = useState('weight-loss');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [addMealDialogOpen, setAddMealDialogOpen] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [newPlan, setNewPlan] = useState({
    name: '',
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });
  const [newMeal, setNewMeal] = useState({
    meal_date: new Date().toISOString().split('T')[0],
    meal_type: 'Breakfast' as string,
    custom_meal_name: '',
    notes: '',
  });

  useEffect(() => {
    gsap.fromTo(
      '.planner-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.day-card',
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', delay: 0.3 }
    );
  }, [currentPlan]);

  const handleCreatePlan = async () => {
    if (!newPlan.name) return;
    await createMealPlan(newPlan.name, newPlan.start_date, newPlan.end_date);
    setNewPlan({
      name: '',
      start_date: new Date().toISOString().split('T')[0],
      end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
    setCreateDialogOpen(false);
  };

  const handleAddMeal = async () => {
    if (!currentPlan || !newMeal.custom_meal_name) return;
    await addMealToPlan(currentPlan.id, {
      meal_date: newMeal.meal_date,
      meal_type: newMeal.meal_type,
      custom_meal_name: newMeal.custom_meal_name,
      notes: newMeal.notes || null,
    });
    setNewMeal({
      meal_date: new Date().toISOString().split('T')[0],
      meal_type: 'Breakfast',
      custom_meal_name: '',
      notes: '',
    });
    setAddMealDialogOpen(false);
  };

  const handleGenerateAIPlan = async () => {
    const goalLabel = goal === 'weight-loss' ? 'weight loss' : goal === 'muscle-gain' ? 'muscle gain' : 'balanced nutrition';
    const suggestion = await generateAIMealPlan(goalLabel);
    if (suggestion) {
      setAiSuggestion(suggestion);
    }
  };

  const getMealTypeColor = (type: string) => {
    switch (type) {
      case 'Breakfast':
        return 'from-amber-500 to-orange-500';
      case 'Lunch':
        return 'from-emerald-500 to-teal-500';
      case 'Dinner':
        return 'from-indigo-500 to-purple-500';
      case 'Snack':
        return 'from-rose-500 to-pink-500';
      default:
        return 'from-primary to-accent';
    }
  };

  // Group meals by date
  const mealsByDate = currentPlan?.items.reduce((acc, item) => {
    const date = item.meal_date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {} as Record<string, typeof currentPlan.items>) || {};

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
          <div className="planner-header text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
              <Calendar className="w-4 h-4" />
              AI Meal Planner
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Your Weekly <span className="gradient-text">Meal Plan</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              AI-generated personalized meal plans based on your health goals and preferences.
            </p>
          </div>

          {/* Goal Selection & Actions */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="glass-card p-6 rounded-2xl">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Goal</label>
                  <Select value={goal} onValueChange={setGoal}>
                    <SelectTrigger className="bg-muted/50 border-border/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">
                        <div className="flex items-center gap-2">
                          <Scale className="w-4 h-4" />
                          Weight Loss
                        </div>
                      </SelectItem>
                      <SelectItem value="muscle-gain">
                        <div className="flex items-center gap-2">
                          <Dumbbell className="w-4 h-4" />
                          Muscle Gain
                        </div>
                      </SelectItem>
                      <SelectItem value="balanced">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4" />
                          Balanced
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Current Plan</label>
                  <Select
                    value={currentPlan?.id || ''}
                    onValueChange={(id) => {
                      const plan = mealPlans.find((p) => p.id === id);
                      if (plan) setCurrentPlan(plan);
                    }}
                  >
                    <SelectTrigger className="bg-muted/50 border-border/50">
                      <SelectValue placeholder="Select a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {mealPlans.map((plan) => (
                        <SelectItem key={plan.id} value={plan.id}>
                          {plan.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full gap-2">
                        <Plus className="w-4 h-4" />
                        New Plan
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create Meal Plan</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label>Plan Name</Label>
                          <Input
                            value={newPlan.name}
                            onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                            placeholder="e.g., January Weight Loss"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Start Date</Label>
                            <Input
                              type="date"
                              value={newPlan.start_date}
                              onChange={(e) => setNewPlan({ ...newPlan, start_date: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>End Date</Label>
                            <Input
                              type="date"
                              value={newPlan.end_date}
                              onChange={(e) => setNewPlan({ ...newPlan, end_date: e.target.value })}
                            />
                          </div>
                        </div>
                        <Button onClick={handleCreatePlan} className="w-full" disabled={!newPlan.name}>
                          Create Plan
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="flex items-end">
                  <Button
                    onClick={handleGenerateAIPlan}
                    disabled={generating}
                    className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground gap-2"
                  >
                    {generating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    AI Suggest
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* AI Suggestion */}
          {aiSuggestion && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    AI Meal Suggestion
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => setAiSuggestion(null)}>
                    Dismiss
                  </Button>
                </div>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                    {aiSuggestion}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* Meal Plan Content */}
          {!currentPlan ? (
            <div className="max-w-4xl mx-auto text-center py-16">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-xl font-display font-semibold mb-2">No meal plan selected</h3>
              <p className="text-muted-foreground mb-6">
                Create a new meal plan to start planning your weekly meals!
              </p>
              <Button onClick={() => setCreateDialogOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Your First Plan
              </Button>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold">{currentPlan.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {new Date(currentPlan.start_date).toLocaleDateString()} -{' '}
                    {new Date(currentPlan.end_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Dialog open={addMealDialogOpen} onOpenChange={setAddMealDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Meal
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Meal to Plan</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label>Date</Label>
                          <Input
                            type="date"
                            value={newMeal.meal_date}
                            onChange={(e) => setNewMeal({ ...newMeal, meal_date: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Meal Type</Label>
                          <Select
                            value={newMeal.meal_type}
                            onValueChange={(value) => setNewMeal({ ...newMeal, meal_type: value })}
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
                        <div>
                          <Label>Meal Name</Label>
                          <Input
                            value={newMeal.custom_meal_name}
                            onChange={(e) => setNewMeal({ ...newMeal, custom_meal_name: e.target.value })}
                            placeholder="e.g., Greek Yogurt Parfait"
                          />
                        </div>
                        <div>
                          <Label>Notes (optional)</Label>
                          <Textarea
                            value={newMeal.notes}
                            onChange={(e) => setNewMeal({ ...newMeal, notes: e.target.value })}
                            placeholder="Any additional notes..."
                          />
                        </div>
                        <Button onClick={handleAddMeal} className="w-full" disabled={!newMeal.custom_meal_name}>
                          Add Meal
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="destructive"
                    onClick={() => deleteMealPlan(currentPlan.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Meals by Date */}
              {Object.keys(mealsByDate).length === 0 ? (
                <div className="text-center py-12 glass-card rounded-2xl">
                  <Utensils className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No meals added yet. Click "Add Meal" to start planning!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(mealsByDate)
                    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
                    .map(([date, meals]) => (
                      <div key={date} className="glass-card p-6 rounded-2xl">
                        <h3 className="font-display font-semibold mb-4">
                          {new Date(date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </h3>
                        <div className="space-y-3">
                          {meals.map((meal) => (
                            <div
                              key={meal.id}
                              className="day-card flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                            >
                              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getMealTypeColor(meal.meal_type)} flex items-center justify-center`}>
                                <Utensils className="w-5 h-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm text-muted-foreground">{meal.meal_type}</div>
                                <div className="font-medium">{meal.custom_meal_name || 'Unnamed meal'}</div>
                                {meal.notes && (
                                  <div className="text-sm text-muted-foreground mt-1">{meal.notes}</div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeMealFromPlan(meal.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MealPlanner;
