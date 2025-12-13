import { useState, useEffect } from 'react';
import { Calendar, Target, Dumbbell, Scale, Utensils, Download, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import gsap from 'gsap';

interface Meal {
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface DayPlan {
  day: string;
  meals: Meal[];
  totalCalories: number;
}

const weeklyPlan: DayPlan[] = [
  {
    day: 'Monday',
    totalCalories: 1850,
    meals: [
      { type: 'Breakfast', name: 'Greek Yogurt Parfait with Berries', calories: 320, protein: 20, carbs: 45, fat: 8 },
      { type: 'Lunch', name: 'Grilled Chicken Quinoa Bowl', calories: 520, protein: 42, carbs: 48, fat: 14 },
      { type: 'Snack', name: 'Apple with Almond Butter', calories: 210, protein: 6, carbs: 28, fat: 10 },
      { type: 'Dinner', name: 'Baked Salmon with Vegetables', calories: 480, protein: 38, carbs: 22, fat: 26 },
      { type: 'Snack', name: 'Mixed Nuts', calories: 180, protein: 5, carbs: 8, fat: 16 },
    ],
  },
  {
    day: 'Tuesday',
    totalCalories: 1920,
    meals: [
      { type: 'Breakfast', name: 'Avocado Toast with Eggs', calories: 380, protein: 18, carbs: 32, fat: 22 },
      { type: 'Lunch', name: 'Mediterranean Salad with Feta', calories: 450, protein: 15, carbs: 35, fat: 28 },
      { type: 'Snack', name: 'Protein Smoothie', calories: 280, protein: 25, carbs: 30, fat: 6 },
      { type: 'Dinner', name: 'Turkey Stir-Fry with Brown Rice', calories: 550, protein: 40, carbs: 55, fat: 16 },
      { type: 'Snack', name: 'Cottage Cheese with Pineapple', calories: 160, protein: 14, carbs: 18, fat: 3 },
    ],
  },
  {
    day: 'Wednesday',
    totalCalories: 1780,
    meals: [
      { type: 'Breakfast', name: 'Oatmeal with Banana and Honey', calories: 350, protein: 10, carbs: 65, fat: 7 },
      { type: 'Lunch', name: 'Tuna Wrap with Mixed Greens', calories: 420, protein: 32, carbs: 38, fat: 15 },
      { type: 'Snack', name: 'Hummus with Carrots', calories: 180, protein: 6, carbs: 22, fat: 8 },
      { type: 'Dinner', name: 'Chicken Tikka with Cauliflower Rice', calories: 520, protein: 45, carbs: 18, fat: 28 },
      { type: 'Snack', name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fat: 4 },
    ],
  },
  {
    day: 'Thursday',
    totalCalories: 1890,
    meals: [
      { type: 'Breakfast', name: 'Spinach and Feta Omelet', calories: 320, protein: 24, carbs: 6, fat: 22 },
      { type: 'Lunch', name: 'Beef and Vegetable Soup', calories: 380, protein: 28, carbs: 32, fat: 14 },
      { type: 'Snack', name: 'Trail Mix', calories: 220, protein: 6, carbs: 24, fat: 12 },
      { type: 'Dinner', name: 'Grilled Shrimp Tacos', calories: 580, protein: 35, carbs: 48, fat: 24 },
      { type: 'Snack', name: 'Dark Chocolate', calories: 150, protein: 2, carbs: 16, fat: 10 },
    ],
  },
  {
    day: 'Friday',
    totalCalories: 1820,
    meals: [
      { type: 'Breakfast', name: 'Chia Seed Pudding', calories: 280, protein: 8, carbs: 35, fat: 14 },
      { type: 'Lunch', name: 'Asian Chicken Lettuce Wraps', calories: 380, protein: 32, carbs: 18, fat: 20 },
      { type: 'Snack', name: 'Rice Cakes with PB', calories: 200, protein: 7, carbs: 26, fat: 9 },
      { type: 'Dinner', name: 'Baked Cod with Sweet Potato', calories: 520, protein: 40, carbs: 45, fat: 14 },
      { type: 'Snack', name: 'Edamame', calories: 180, protein: 15, carbs: 12, fat: 8 },
    ],
  },
  {
    day: 'Saturday',
    totalCalories: 2050,
    meals: [
      { type: 'Breakfast', name: 'Whole Grain Pancakes with Fruit', calories: 420, protein: 12, carbs: 68, fat: 12 },
      { type: 'Lunch', name: 'Grilled Veggie Burger', calories: 480, protein: 22, carbs: 52, fat: 20 },
      { type: 'Snack', name: 'Fruit Salad', calories: 150, protein: 2, carbs: 38, fat: 1 },
      { type: 'Dinner', name: 'Herb Roasted Chicken', calories: 620, protein: 52, carbs: 28, fat: 32 },
      { type: 'Snack', name: 'Cheese and Crackers', calories: 220, protein: 8, carbs: 18, fat: 14 },
    ],
  },
  {
    day: 'Sunday',
    totalCalories: 1950,
    meals: [
      { type: 'Breakfast', name: 'Eggs Benedict (Healthy)', calories: 450, protein: 26, carbs: 32, fat: 24 },
      { type: 'Lunch', name: 'Lentil and Vegetable Curry', calories: 420, protein: 18, carbs: 58, fat: 12 },
      { type: 'Snack', name: 'Smoothie Bowl', calories: 280, protein: 10, carbs: 48, fat: 6 },
      { type: 'Dinner', name: 'Grilled Steak with Asparagus', calories: 580, protein: 48, carbs: 12, fat: 38 },
      { type: 'Snack', name: 'Frozen Yogurt', calories: 160, protein: 5, carbs: 28, fat: 4 },
    ],
  },
];

const MealPlanner = () => {
  const [goal, setGoal] = useState('weight-loss');
  const [selectedDay, setSelectedDay] = useState(0);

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
  }, []);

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

          {/* Goal Selection */}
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
                  <label className="text-sm text-muted-foreground mb-2 block">Daily Calories</label>
                  <div className="h-10 px-4 bg-muted/50 rounded-lg flex items-center text-foreground font-medium">
                    1,800 - 2,000 kcal
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Meals per Day</label>
                  <div className="h-10 px-4 bg-muted/50 rounded-lg flex items-center text-foreground font-medium">
                    5 meals
                  </div>
                </div>

                <div className="flex items-end gap-2">
                  <Button className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground">
                    <Utensils className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Week Overview */}
          <div className="max-w-6xl mx-auto mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-semibold">This Week</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export PDF
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weeklyPlan.map((day, index) => (
                <button
                  key={day.day}
                  onClick={() => setSelectedDay(index)}
                  className={`day-card p-4 rounded-xl text-center transition-all ${
                    selectedDay === index
                      ? 'glass-card border-primary glow-primary'
                      : 'glass-card hover:bg-muted/50'
                  }`}
                >
                  <div className="text-xs text-muted-foreground mb-1">
                    {day.day.slice(0, 3)}
                  </div>
                  <div className={`text-lg font-display font-bold ${selectedDay === index ? 'text-primary' : 'text-foreground'}`}>
                    {index + 1}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {day.totalCalories} cal
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Day Detail */}
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  disabled={selectedDay === 0}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-display font-bold">
                  {weeklyPlan[selectedDay].day}
                </h2>
                <button
                  onClick={() => setSelectedDay(Math.min(6, selectedDay + 1))}
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  disabled={selectedDay === 6}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="text-right">
                <div className="text-2xl font-display font-bold gradient-text">
                  {weeklyPlan[selectedDay].totalCalories} kcal
                </div>
                <div className="text-sm text-muted-foreground">Total for the day</div>
              </div>
            </div>

            <div className="space-y-4">
              {weeklyPlan[selectedDay].meals.map((meal, index) => (
                <div
                  key={index}
                  className="glass-card p-5 rounded-xl flex items-center gap-6 hover:bg-muted/30 transition-all group"
                >
                  {/* Meal Type */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${getMealTypeColor(meal.type)} flex items-center justify-center flex-shrink-0`}>
                    <Utensils className="w-7 h-7 text-white" />
                  </div>

                  {/* Meal Info */}
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground mb-1">{meal.type}</div>
                    <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                      {meal.name}
                    </h3>
                  </div>

                  {/* Macros */}
                  <div className="hidden md:flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{meal.protein}g</div>
                      <div className="text-xs text-muted-foreground">Protein</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{meal.carbs}g</div>
                      <div className="text-xs text-muted-foreground">Carbs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{meal.fat}g</div>
                      <div className="text-xs text-muted-foreground">Fat</div>
                    </div>
                  </div>

                  {/* Calories */}
                  <div className="text-right">
                    <div className="text-xl font-display font-bold text-primary">
                      {meal.calories}
                    </div>
                    <div className="text-xs text-muted-foreground">kcal</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MealPlanner;
