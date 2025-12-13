import { useEffect, useRef } from 'react';
import { Upload, Cpu, Sparkles, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Upload,
    step: '01',
    title: 'Input Your Data',
    description: 'Type ingredients, upload food photos, or share your health goals with our AI.',
  },
  {
    icon: Cpu,
    step: '02',
    title: 'AI Processing',
    description: 'Our advanced AI analyzes your input using state-of-the-art vision and language models.',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Get Personalized Results',
    description: 'Receive custom recipes, meal plans, nutritional insights, and health recommendations.',
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Track & Improve',
    description: 'Monitor your progress, save favorites, and continuously optimize your nutrition.',
  },
];

const HowItWorksSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.how-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.how-title',
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        '.step-card',
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.connector-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="how-title text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/30 text-muted-foreground text-sm font-medium mb-6">
            How it works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            How <span className="gradient-text">NutriGen</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Transform your nutrition in four simple steps with the power of artificial intelligence.
          </p>
        </div>

        {/* Steps */}
        <div className="steps-container relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-px">
            <div className="h-full bg-border/30" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="step-card relative">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 text-7xl font-display font-bold text-muted/30">
                  {step.step}
                </div>

                {/* Card */}
                <div className="relative glass-card p-8 h-full group hover:bg-muted/10 transition-all duration-500">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.description}
                  </p>

                  {/* Step indicator */}
                  <div className="absolute top-8 right-8 text-xs font-medium text-muted-foreground/50">
                    Step {step.step}
                  </div>
                </div>

                {/* Connector - desktop */}
                {index < steps.length - 1 && (
                  <div className="connector-line hidden lg:block absolute top-20 -right-3 w-6 h-px bg-border/50 origin-left" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
