import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

/**
 * Eased count-up for milestone years, respecting reduced-motion preferences.
 */
function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();
  const startFrom = Math.max(0, to - 45);
  const [n, setN] = useState(reducedMotion ? to : startFrom);

  useEffect(() => {
    if (reducedMotion) {
      setN(to);
      return;
    }
    if (!inView) return;

    let raf;
    let start;
    const duration = 950;
    const tick = (t) => {
      start = start ?? t;
      const linear = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - linear, 3);
      setN(Math.round(startFrom + (to - startFrom) * eased));
      if (linear < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, startFrom, reducedMotion]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const TERMINAL_LINES = [
  '> initializing human_machine_interface ...',
  '> sensing heartbeat, muscle, neural signals .. OK',
  '> decoding intent ............................ OK',
  '> actuating prosthetic & neural links ........ OK',
  '> status: symbiosis online_',
];

function BootTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();
  const fullText = TERMINAL_LINES.join('\n');
  const [text, setText] = useState(reducedMotion ? fullText : '');

  useEffect(() => {
    if (reducedMotion) {
      setText(fullText);
      return;
    }
    if (!inView) return;

    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setText(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(id);
    }, 28);

    return () => clearInterval(id);
  }, [inView, fullText, reducedMotion]);

  return (
    <div
      ref={ref}
      aria-label="Simulated human-machine interface boot log"
      className="hud-border p-6 min-h-[220px] flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-700/40">
        <div className="flex gap-2" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-amber/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
          HMI // KERNEL v4.2
        </span>
      </div>
      <pre className="whitespace-pre-wrap text-xs sm:text-sm text-cyan font-mono leading-relaxed">
        {text}
        <span className="animate-pulse text-amber">█</span>
      </pre>
    </div>
  );
}

const STATS = [
  { to: 1958, suffix: '', label: 'FIRST IMPLANTED PACEMAKER' },
  { to: 1960, suffix: '', label: '“CYBORG” TERM COINED' },
  { to: 1998, suffix: '', label: 'FIRST CYBERNETIC IMPLANT TEST' },
  { to: 2004, suffix: '', label: 'FIRST BRAINGATE IMPLANT' },
];

export function Specs() {
  return (
    <section
      id="specs"
      className="scroll-mt-24 py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-slate-400/10"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-16">
        {STATS.map((s) => (
          <div key={s.label} className="hud-border p-5 sm:p-6 text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-slate-100">
              <Counter to={s.to} suffix={s.suffix} />
            </div>
            <div className="mt-2.5 text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] text-amber font-mono leading-snug">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-amber mb-3 block">
            Evolution Timeline
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display uppercase tracking-wider text-slate-100">
            A Short <span className="text-cyan">History</span>
          </h2>
          <p className="text-slate-400 mt-4 leading-relaxed border-l-2 border-cyan/70 pl-4">
            From the first pacemakers to brain implants, the merging of body and machine is decades old. These milestones show how far it has come.
          </p>
        </div>
        <BootTerminal />
      </div>
    </section>
  );
}

const PHASES = [
  ['01', 'SENSE', 'Wearables and implants read signals from the body, such as heartbeat, muscle activity and brain waves.'],
  ['02', 'DECODE', 'AI turns those raw signals into intent, like a gesture, a word or a step.'],
  ['03', 'ACT', 'Prosthetics, screens and devices respond in real time to what the person means to do.'],
  ['04', 'ADAPT', 'Systems keep learning from the user, feeling more natural and personal with every use.'],
];

export function Roadmap() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="workflow"
      className="scroll-mt-24 py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-slate-400/10"
    >
      <div className="flex flex-col items-center mb-16">
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan mb-3">
          Closed-Loop Architecture
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-center uppercase tracking-wider text-slate-100">
          How It <span className="text-amber">Works</span>
        </h2>
      </div>

      <div className="relative">
        {/* Connecting signal rail on desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-10 left-[12%] right-[12%] h-px bg-gradient-to-r from-cyan/20 via-amber/40 to-cyan/20 pointer-events-none"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {PHASES.map(([n, t, d], i) => {
            const isActive = activeStep === i;
            return (
              <motion.button
                key={n}
                type="button"
                onClick={() => setActiveStep(i)}
                onMouseEnter={() => setActiveStep(i)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className={`hud-border p-6 text-left flex flex-col transition-transform duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ${
                  isActive ? 'border-cyan/50 -translate-y-1' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-4xl font-bold font-display transition-colors ${
                      isActive ? 'text-cyan' : 'text-slate-600'
                    }`}
                  >
                    {n}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-amber animate-pulse' : 'bg-slate-700'
                    }`}
                  />
                </div>
                <h3 className="text-lg font-bold font-display text-slate-100 tracking-wide">
                  {t}
                </h3>
                <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  {d}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Uplink() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <section
      id="uplink"
      className="scroll-mt-24 py-24 px-6 relative z-10 border-t border-slate-400/10"
    >
      <div className="hud-border p-8 md:p-14 max-w-3xl mx-auto text-center">
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan mb-3 block">
          Telemetry Dispatch
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-display uppercase tracking-wider text-slate-100">
          Stay <span className="text-cyan">Connected</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-lg mx-auto leading-relaxed">
          Enter your email to get updates on cyborg and human–machine technology.
        </p>

        {sent ? (
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="flex justify-center items-center gap-2 text-cyan font-mono text-sm">
              <CheckCircle2 size={18} className="text-amber" aria-hidden="true" />
              YOU’RE CONNECTED // THANKS FOR JOINING
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail('');
                setSent(false);
              }}
              className="text-xs font-mono text-slate-400 hover:text-cyan underline underline-offset-4"
            >
              Register another address
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center"
          >
            <label htmlFor="uplink-email" className="sr-only">
              Email address
            </label>
            <input
              id="uplink-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-obsidian/80 border border-slate-600/60 focus:border-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan/60 px-4 py-3 text-slate-100 placeholder-slate-500 font-mono text-sm w-full sm:w-72 transition-colors"
            />
            <button
              type="submit"
              className="cyborg-btn cyborg-btn-primary w-full sm:w-auto"
            >
              SUBSCRIBE <Send size={15} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
