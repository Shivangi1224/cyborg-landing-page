import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { Zap, ChevronRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Modules } from './components/Modules';
import { Specs, Roadmap, Uplink } from './Sections';

const Hero3D = lazy(() =>
  import('./components/Hero3D').then((mod) => ({ default: mod.Hero3D }))
);

function Hero3DFallback() {
  return (
    <div className="w-full aspect-square max-h-[480px] flex items-center justify-center">
      <div className="w-40 h-40 rounded-full border border-cyan/30 border-dashed animate-pulse" />
    </div>
  );
}

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      const { clientX, clientY } = e;
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${clientX}px`);
        el.style.setProperty('--my', `${clientY}px`);
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        ref={rootRef}
        className="min-h-screen bg-obsidian text-slate-200 relative overflow-x-clip font-sans"
        style={{ '--mx': '50vw', '--my': '30vh' }}
      >
        <div className="scanlines" aria-hidden="true" />

        {/* Zero-rerender GPU-composited cursor ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 hidden md:block"
          style={{
            background:
              'radial-gradient(480px circle at var(--mx) var(--my), rgba(34, 211, 238, 0.07), transparent 55%)',
          }}
        />

        <Navbar />

        {/* Hero Section */}
        <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center min-h-[92vh] justify-center gap-10 lg:gap-14">
          {/* Left Content */}
          <div className="md:w-1/2 flex flex-col gap-6 items-start w-full">
            <div className="text-cyan text-xs md:text-sm tracking-[0.28em] font-mono font-medium uppercase flex items-center gap-2.5 bg-cyan/10 py-1.5 px-3.5 border border-cyan/25">
              <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
              Human × Machine
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display uppercase leading-[0.95] tracking-tight glitch-wrapper">
              <span className="glitch" data-text="BEYOND">
                BEYOND
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-sky-300 to-amber">
                HUMAN
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-400 max-w-lg mt-2 border-l-2 border-cyan/70 pl-4 leading-relaxed">
              Machines are already helping the human body. Pacemakers keep hearts beating, hearing implants help people hear, and robotic arms and legs help people move. AUGMENT shows how humans and machines work together, and where this is going.
            </p>

            <div className="flex gap-4 mt-4 flex-col sm:flex-row w-full sm:w-auto">
              <a
                href="#modules"
                className="cyborg-btn cyborg-btn-primary w-full sm:w-auto"
              >
                EXPLORE THE TECH <Zap size={17} aria-hidden="true" />
              </a>
              <a
                href="#specs"
                className="cyborg-btn w-full sm:w-auto"
              >
                SEE THE HISTORY <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Interactive 3D Cybernetic Core */}
          <div className="md:w-1/2 w-full mt-4 md:mt-0">
            <Suspense fallback={<Hero3DFallback />}>
              <Hero3D />
            </Suspense>
          </div>
        </main>

        <Modules />
        <Specs />
        <Roadmap />
        <Uplink />

        {/* Footer */}
        <footer className="border-t border-slate-400/10 py-8 px-6 bg-obsidian/90 text-center text-[11px] tracking-[0.22em] relative z-10 font-mono flex flex-col items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {[...Array(16)].map((_, i) => (
              <span
                key={i}
                className={`h-1 w-2.5 rounded-full ${
                  i % 4 === 0 ? 'bg-amber/60' : 'bg-cyan/40'
                }`}
              />
            ))}
          </div>
          <p className="text-slate-400">
            © 2026 AUGMENT // <span className="text-cyan">HUMAN × MACHINE</span> // A CONCEPT LANDING PAGE
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
