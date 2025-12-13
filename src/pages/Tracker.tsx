import { useState, useEffect } from 'react';
import { Plus, Flame, TrendingUp, Calendar, Target, Camera, Utensils, Star, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import gsap from 'gsap';

interface MealEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

const todaysMeals: MealEntry[] = [
  { id: '1', name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 52, fat: 8, time: '8:30 AM', type: 'Breakfast' },
  { id: '2', name: 'Green Tea', calories: 5, protein: 0, carbs: 1, fat: 0, time: '9:00 AM', type: 'Snack' },
  { id: '3', name: 'Grilled Chicken Salad', calories: 450, protein: 38, carbs: 22, fat: 24, time: '12:30 PM', type: 'Lunch' },
  { id: '4', name: 'Protein Bar', calories: 210, protein: 20, carbs: 18, fat: 8, time: '3:30 PM', type: 'Snack' },
];

const weeklyData = [
  { day: 'Mon', calories: 1850, target: 2000 },
  { day: 'Tue', calories: 2100, target: 2000 },
  { day: 'Wed', calories: 1920, target: 2000 },
  { day: 'Thu', calories: 1780, target: 2000 },
  { day: 'Fri', calories: 2050, target: 2000 },
  { day: 'Sat', calories: 2200, target: 2000 },
  { day: 'Sun', calories: 985, target: 2000 },
];

const Tracker = () => {
  const [targetCalories] = useState(2000);
  const consumedCalories = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0);
  const remainingCalories = targetCalories - consumedCalories;
  const progress = (consumedCalories / targetCalories) * 100;

  const totalProtein = todaysMeals.reduce((sum, meal) => sum + meal.protein, 0);
  const totalCarbs = todaysMeals.reduce((sum, meal) => sum + meal.carbs, 0);
  const totalFat = todaysMeals.reduce((sum, meal) => sum + meal.fat, 0);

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

  const getHealthScore = () => {
    const avgCalories = weeklyData.reduce((sum, d) => sum + d.calories, 0) / 7;
    if (avgCalories >= 1800 && avgCalories <= 2200) return 92;
    if (avgCalories >= 1600 && avgCalories <= 2400) return 75;
    return 60;
  };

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
              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground gap-2">
                <Plus className="w-4 h-4" />
                Add Meal
              </Button>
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
                {consumedCalories.toLocaleString()}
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
                {totalProtein}g
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                of 120g target
              </div>
              <Progress value={(totalProtein / 120) * 100} className="h-2" />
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
                {totalCarbs}g
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                of 250g target
              </div>
              <Progress value={(totalCarbs / 250) * 100} className="h-2" />
            </div>

            {/* Health Score */}
            <div className="stat-card glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-muted-foreground">Weekly</span>
              </div>
              <div className="text-3xl font-display font-bold gradient-text mb-1">
                {getHealthScore()}/100
              </div>
              <div className="text-sm text-muted-foreground">
                Health Score
              </div>
              <div className="text-xs text-emerald-400 mt-2">Excellent!</div>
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
                
                <div className="space-y-4">
                  {todaysMeals.map((meal) => (
                    <div
                      key={meal.id}
                      className="meal-entry flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        meal.type === 'Breakfast' ? 'bg-amber-500/20 text-amber-400' :
                        meal.type === 'Lunch' ? 'bg-emerald-500/20 text-emerald-400' :
                        meal.type === 'Dinner' ? 'bg-indigo-500/20 text-indigo-400' :
                        'bg-rose-500/20 text-rose-400'
                      }`}>
                        <Utensils className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {meal.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {meal.type} • {meal.time}
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{meal.protein}g P</span>
                        <span>{meal.carbs}g C</span>
                        <span>{meal.fat}g F</span>
                      </div>

                      <div className="text-right">
                        <div className="font-display font-bold text-primary">
                          {meal.calories}
                        </div>
                        <div className="text-xs text-muted-foreground">kcal</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6 gap-2">
                  <Plus className="w-4 h-4" />
                  Add Another Meal
                </Button>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Weekly Overview
              </h2>

              <div className="space-y-4">
                {weeklyData.map((day, index) => {
                  const percentage = (day.calories / day.target) * 100;
                  const isToday = index === 6;
                  
                  return (
                    <div key={day.day} className={`${isToday ? 'opacity-100' : 'opacity-70'}`}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={`font-medium ${isToday ? 'text-primary' : 'text-muted-foreground'}`}>
                          {day.day} {isToday && '(Today)'}
                        </span>
                        <span className="text-foreground">{day.calories} kcal</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            percentage > 110 ? 'bg-rose-500' :
                            percentage > 100 ? 'bg-amber-500' :
                            'bg-gradient-to-r from-primary to-accent'
                          }`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold gradient-text">
                    1,841
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Average daily calories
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
