import { useState, useEffect, useRef } from 'react';
import { Search, Upload, Clock, Users, Flame, ChefHat, Filter, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import gsap from 'gsap';

interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  calories: number;
  time: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

const sampleRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Mediterranean Quinoa Bowl',
    description: 'A vibrant bowl packed with protein-rich quinoa, fresh vegetables, and tangy feta cheese.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    calories: 420,
    time: '25 min',
    servings: 2,
    difficulty: 'Easy',
    tags: ['High Protein', 'Vegetarian', 'Healthy'],
  },
  {
    id: '2',
    title: 'Grilled Salmon with Asparagus',
    description: 'Omega-3 rich salmon paired with perfectly grilled asparagus and lemon herb butter.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    calories: 380,
    time: '30 min',
    servings: 2,
    difficulty: 'Medium',
    tags: ['Omega-3', 'Low Carb', 'Keto'],
  },
  {
    id: '3',
    title: 'Avocado Toast with Poached Eggs',
    description: 'Creamy avocado on whole grain toast topped with perfectly poached eggs.',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
    calories: 350,
    time: '15 min',
    servings: 1,
    difficulty: 'Easy',
    tags: ['Breakfast', 'Quick', 'Healthy Fats'],
  },
  {
    id: '4',
    title: 'Thai Green Curry',
    description: 'Aromatic coconut curry with vegetables and your choice of protein.',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
    calories: 450,
    time: '35 min',
    servings: 4,
    difficulty: 'Medium',
    tags: ['Asian', 'Spicy', 'Gluten-Free'],
  },
  {
    id: '5',
    title: 'Greek Yogurt Parfait',
    description: 'Layers of creamy Greek yogurt, fresh berries, and crunchy granola.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    calories: 280,
    time: '5 min',
    servings: 1,
    difficulty: 'Easy',
    tags: ['Breakfast', 'High Protein', 'Quick'],
  },
  {
    id: '6',
    title: 'Chicken Stir-Fry',
    description: 'Tender chicken with colorful vegetables in a savory soy-ginger sauce.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    calories: 320,
    time: '20 min',
    servings: 2,
    difficulty: 'Easy',
    tags: ['High Protein', 'Quick', 'Asian'],
  },
];

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>(sampleRecipes);
  const [activeTab, setActiveTab] = useState<'search' | 'ingredients' | 'image'>('search');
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
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-emerald-400 bg-emerald-400/20';
      case 'Medium':
        return 'text-amber-400 bg-amber-400/20';
      case 'Hard':
        return 'text-rose-400 bg-rose-400/20';
      default:
        return 'text-primary bg-primary/20';
    }
  };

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
              Enter ingredients, search for dishes, or upload a photo to discover
              delicious and nutritious recipes.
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
                Search Recipes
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
              <button
                onClick={() => setActiveTab('image')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'image'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                Upload Photo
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
                    placeholder="Search for recipes (e.g., 'healthy pasta', 'low carb dinner')"
                    className="pl-12 h-14 bg-muted/50 border-border/50 text-lg"
                  />
                </div>
                <Button className="h-14 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  Search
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
                  <Button className="h-14 px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground">
                    Generate
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Separate ingredients with commas. AI will suggest recipes using what you have.
                </p>
              </div>
            )}

            {/* Image Upload */}
            {activeTab === 'image' && (
              <div className="glass-card p-8 rounded-2xl border-dashed border-2 border-border hover:border-primary/50 transition-colors cursor-pointer text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">
                  Upload a photo of your ingredients
                </p>
                <p className="text-muted-foreground mb-4">
                  AI will detect ingredients and suggest matching recipes
                </p>
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                  Choose File
                </Button>
              </div>
            )}
          </div>

          {/* Recipe Grid */}
          <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="recipe-card glass-card rounded-2xl overflow-hidden group cursor-pointer feature-card"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                      {recipe.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-foreground">
                      <Flame className="w-4 h-4 text-primary" />
                      {recipe.calories} cal
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {recipe.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {recipe.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {recipe.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {recipe.servings} servings
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {recipe.tags.slice(0, 3).map((tag, index) => (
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
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Recipes;
