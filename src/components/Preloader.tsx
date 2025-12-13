import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate logo entrance
    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.8, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    // Animate progress bar
    tl.to(
      progressBarRef.current,
      {
        width: '100%',
        duration: 2.5,
        ease: 'power2.inOut',
        onUpdate: function () {
          const progressValue = Math.round(this.progress() * 100);
          setProgress(progressValue);
        },
      },
      '-=0.3'
    );

    // Add glow pulse during loading
    tl.to(
      logoRef.current,
      {
        textShadow: '0 0 40px hsl(175 85% 50% / 0.8), 0 0 80px hsl(175 85% 50% / 0.4)',
        duration: 0.5,
        yoyo: true,
        repeat: 3,
      },
      '-=2'
    );

    // Exit animation
    tl.to(logoRef.current, {
      opacity: 0,
      scale: 1.1,
      duration: 0.4,
      ease: 'power2.in',
    });

    tl.to(
      preloaderRef.current,
      {
        opacity: 0,
        scale: 0.95,
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: () => {
          if (preloaderRef.current) {
            preloaderRef.current.style.display = 'none';
          }
          onComplete();
        },
      },
      '-=0.2'
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="preloader">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Subtle gradient mesh */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="gradient-mesh-center" />

      {/* Logo and progress */}
      <div ref={logoRef} className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
            NutriGen
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-muted-foreground text-lg tracking-wide">
          AI-Powered Nutrition Assistant
        </p>

        {/* Progress bar */}
        <div className="w-64 space-y-3">
          <div className="progress-container">
            <div ref={progressBarRef} className="progress-bar" />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Loading...</span>
            <span ref={percentRef} className="text-foreground font-medium">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
