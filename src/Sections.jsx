import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Menu, X, Send, CheckCircle2 } from 'lucide-react';

/* Mobile hamburger menu (nav had none) */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="md:hidden text-[#ffb000]">
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-[#ffb000]/30 flex flex-col font-orbitron text-sm tracking-widest">
          {[['modules', 'Tech'], ['specs', 'History'], ['uplink', 'Join']].map(([l, name]) => (
            <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="px-6 py-4 uppercase border-t border-[#ffb000]/10 hover:text-[#ff3b1f]">
              {'> '}{name}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* Count-up number, starts when scrolled into view */
function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf, start;
    const tick = (t) => {
      start = start ?? t;
      const p = Math.min((t - start) / 1500, 1);
      setN(Math.floor(to * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* Typewriter boot terminal */
const LINES = [
  '> loading human_machine_interface ...',
  '> sensing heartbeat, muscle, neural signals .. OK',
  '> decoding intent ............................ OK',
  '> moving the machine ......................... OK',
  '> the future is a collaboration_',
];

function BootTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [text, setText] = useState('');
  const full = LINES.join('\n');
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setText(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [inView, full]);
  return (
    <div ref={ref} className="hud-border p-6 bg-black/60 min-h-[220px]">
      <div className="flex gap-2 mb-4">
        <i className="w-3 h-3 rounded-full bg-[#ff3b1f]" />
        <i className="w-3 h-3 rounded-full bg-yellow-400" />
        <i className="w-3 h-3 rounded-full bg-[#ffb000]" />
      </div>
      <pre className="whitespace-pre-wrap text-sm md:text-base text-[#ffb000] font-space">
        {text}<span className="animate-pulse">█</span>
      </pre>
    </div>
  );
}

const STATS = [
  { to: 1958, suffix: '', label: 'FIRST IMPLANTED PACEMAKER' },
  { to: 1960, suffix: '', label: '“CYBORG” IS COINED' },
  { to: 1998, suffix: '', label: 'FIRST CYBERNETIC IMPLANT TEST' },
  { to: 2004, suffix: '', label: 'FIRST BRAINGATE IMPLANT' },
];

export function Specs() {
  return (
    <section id="specs" className="py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-[#ffb000]/20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {STATS.map((s) => (
          <div key={s.label} className="hud-border p-6 text-center">
            <div className="text-3xl md:text-5xl font-black font-orbitron text-white">
              <Counter to={s.to} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-[10px] md:text-xs tracking-[0.3em] text-[#ff3b1f] font-orbitron">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron uppercase tracking-wider">
            A Short <span className="text-[#ff3b1f]">History</span>
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed border-l-2 border-[#ffb000] pl-4">
            From the first pacemakers to brain implants, the merging of body and machine is decades old. These milestones show how far it has come.
          </p>
        </div>
        <BootTerminal />
      </div>
    </section>
  );
}

/* Roadmap */
const PHASES = [
  ['01', 'SENSE', 'Wearables and implants read signals from the body, such as heartbeat, muscle activity and brain waves.'],
  ['02', 'DECODE', 'AI turns those raw signals into intent, like a gesture, a word or a step.'],
  ['03', 'ACT', 'Prosthetics, screens and devices respond in real time to what the person means to do.'],
  ['04', 'ADAPT', 'Systems keep learning from the user, feeling more natural and personal with every use.'],
];

export function Roadmap() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-[#ffb000]/20">
      <h2 className="text-3xl md:text-5xl font-bold font-orbitron text-center uppercase tracking-wider mb-16">
        How It <span className="text-[#ff3b1f]">Works</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {PHASES.map(([n, t, d], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="hud-border p-6"
          >
            <div className="text-5xl font-black font-orbitron text-[#ff3b1f]/30">{n}</div>
            <h3 className="text-lg font-bold font-orbitron text-white mt-2">{t}</h3>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* Uplink / CTA form */
export function Uplink() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email) setSent(true);
  };
  return (
    <section id="uplink" className="py-24 px-6 relative z-10 border-t border-[#ffb000]/20">
      <div className="hud-border p-8 md:p-14 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-orbitron uppercase tracking-wider">
          Stay <span className="text-[#ff3b1f]">Connected</span>
        </h2>
        <p className="text-gray-400 mt-4">Enter your email to get updates on cyborg and human–machine technology.</p>
        {sent ? (
          <p className="mt-8 flex justify-center items-center gap-2 text-[#ffb000] font-orbitron text-sm">
            <CheckCircle2 /> YOU’RE CONNECTED // THANKS FOR JOINING
          </p>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-black/60 border border-[#ffb000]/40 focus:border-[#ff3b1f] outline-none px-4 py-3 text-[#ffb000] placeholder-[#ffb000]/30 w-full sm:w-72"
            />
            <button type="submit" className="cyborg-btn cyborg-btn-primary flex items-center justify-center gap-2">
              SUBSCRIBE <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
