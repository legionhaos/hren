import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sceneState } from './store/sceneState';
import { Preloader } from './components/Preloader';
import { FilmGrain } from './components/FilmGrain';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { SceneCanvas } from './components/scene/SceneCanvas';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSolutionSection } from './components/sections/ProblemSolutionSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { MetricsSection } from './components/sections/MetricsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FinalCTAFooter } from './components/sections/FinalCTAFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);

  const handlePreloaderDone = useCallback(() => {
    setReady(true);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  // Lenis Smooth Scroll + GSAP ScrollTrigger sync + Global Pointer Tracking
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', (e: any) => {
      ScrollTrigger.update();
      sceneState.scrollProgress = e.progress ?? 0;
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onPointerMove = (e: PointerEvent) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Preloader onComplete={handlePreloaderDone} />
      <FilmGrain />
      <CustomCursor />
      <SceneCanvas />
      <Navbar />

      <main className="relative z-10">
        <HeroSection ready={ready} />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <MetricsSection />
        <TestimonialsSection />
        <FinalCTAFooter />
      </main>
    </div>
  );
}

export default App;
