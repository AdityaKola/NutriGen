import { useEffect, useRef } from 'react';
import { 
  Utensils, 
  Camera, 
  Calendar, 
  MessageSquare, 
  TrendingUp, 
  Bookmark,
  Zap,
  Image as ImageIcon
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Utensils,
    title: 'Recipe Generator',
    description: 'Type your ingredients and get AI-generated healthy recipes with step-by-step instructions.',
  },
  {
    icon: Camera,
    title: 'Image Recognition',
    description: 'Upload food photos and let AI detect ingredients, estimate calories, and suggest recipes.',
  },
  {
    icon: Calendar,
    title: 'Weekly Meal Planner',
    description: 'Get personalized 7-day meal plans based on your goals, preferences, and dietary needs.',
  },
  {
    icon: MessageSquare,
    title: 'AI Nutritionist',
    description: 'Chat with our AI nutritionist for personalized advice, meal suggestions, and health tips.',
  },
  {
    icon: TrendingUp,
    title: 'Calorie Tracker',
    description: 'Track daily calories, macros, and get weekly health scores with detailed analytics.',
  },
  {
    icon: Bookmark,
    title: 'Saved Favorites',
    description: 'Bookmark your favorite recipes, meal plans, and frequently cooked dishes for quick access.',
  },
  {
    icon: Zap,
    title: 'Fix My Meal',
    description: 'Upload unhealthy food photos and get AI suggestions to reduce calories and improve nutrition.',
  },
  {
    icon: ImageIcon,
    title: 'Photo Analysis',
    description: 'Snap a photo of any dish and get instant calorie estimates and nutritional breakdown.',
  },
];

const FeaturesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.features-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-title',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.feature-card',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="features-title text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/30 text-muted-foreground text-sm font-medium mb-6">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Everything You Need for
            <br />
            <span className="gradient-text">Healthy Living</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our AI-powered platform combines cutting-edge technology with nutritional expertise
            to help you achieve your health goals effortlessly.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card glass-card p-6 hover:bg-muted/20 transition-all duration-500 group cursor-pointer"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
