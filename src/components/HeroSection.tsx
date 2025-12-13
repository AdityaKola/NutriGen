import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Brain, Salad, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        '.hero-badge',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-buttons',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-stats',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
          '-=0.2'
        )
        .fromTo(
          '.floating-card',
          { opacity: 0, scale: 0.8, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)' },
          '-=0.4'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden gradient-mesh"
    >
      {/* Background gradient mesh */}
      <div className="gradient-mesh-center" />
      <div className="absolute inset-0 bg-background" />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-foreground/10 float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div ref={contentRef} className="text-center lg:text-left">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">
                AI-Powered Nutrition
              </span>
            </div>

            {/* Title */}
            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight mb-6">
              Transform Your
              <br />
              <span className="gradient-text glow-text">Health Journey</span>
              <br />
              With AI
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
              Generate personalized recipes, track calories effortlessly, and get
              expert nutrition advice powered by advanced AI technology.
            </p>

            {/* Buttons */}
            <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button
                size="lg"
                className="btn-glow bg-accent text-accent-foreground font-medium px-8 py-6 text-base rounded-lg"
              >
                Explore our services
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border/30 text-foreground hover:bg-muted/30 px-8 py-6 text-base rounded-lg"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '50K+', label: 'Active Users' },
                { value: '1M+', label: 'Recipes Generated' },
                { value: '99%', label: 'Accuracy Rate' },
              ].map((stat, index) => (
                <div key={index} className="hero-stats text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-display font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Cards */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[600px]">
              {/* Main Card */}
              <div className="floating-card absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 glass-card p-6 glow-primary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Brain className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">AI Analysis</h3>
                    <p className="text-sm text-muted-foreground">Processing...</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Protein</span>
                    <span className="text-primary font-medium">32g</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Carbs</span>
                    <span className="text-primary font-medium">45g</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-1/2 bg-gradient-to-r from-primary to-accent rounded-full" />
                  </div>
                </div>
              </div>

              {/* Recipe Card */}
              <div className="floating-card absolute top-8 right-0 w-56 glass-card p-4 float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Salad className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground text-sm">Quick Recipe</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Mediterranean Quinoa Bowl
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded-md bg-primary/20 text-primary text-xs">
                    420 cal
                  </span>
                  <span className="px-2 py-1 rounded-md bg-accent/20 text-accent text-xs">
                    25min
                  </span>
                </div>
              </div>

              {/* Health Score Card */}
              <div className="floating-card absolute bottom-12 left-0 w-48 glass-card p-4 float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground text-sm">Health Score</span>
                </div>
                <div className="text-3xl font-display font-bold gradient-text">92/100</div>
                <p className="text-xs text-muted-foreground">Excellent!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator">
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
