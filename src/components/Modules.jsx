import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Terminal } from 'lucide-react';

const AUGMENTATIONS = [
  {
    id: 'implants',
    icon: Shield,
    title: 'Medical Implants',
    status: 'IN USE TODAY',
    tone: 'cyan',
    metric: 'LATENCY: < 2 ms // CLOSED-LOOP BIO-REGULATION',
    desc: 'Pacemakers, cochlear implants and neurostimulators already restore heart rhythm, hearing and movement for millions of people.',
  },
  {
    id: 'bionics',
    icon: Zap,
    title: 'Bionic Limbs',
    status: 'IN USE TODAY',
    tone: 'amber',
    metric: 'ACTUATION: EMG + HAPTIC FEEDBACK // 14 DOF',
    desc: 'Prosthetics with motors and sensors, controlled by muscle signals, give back grip, motion and even a sense of touch.',
  },
  {
    id: 'bci',
    icon: Terminal,
    title: 'Brain–Computer Links',
    status: 'IN TRIALS',
    tone: 'cyan',
    metric: 'BANDWIDTH: 1,024+ CHANNELS // INTENT DECODING',
    desc: 'Implants and wearables decode brain activity so people can control computers and machines with thought alone.',
  },
];

export function Modules() {
  const [activeId, setActiveId] = useState('implants');

  return (
    <section
      id="modules"
      className="scroll-mt-24 py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-slate-400/10"
    >
      <div className="flex flex-col items-center mb-16">
        <div className="h-12 w-px bg-gradient-to-b from-transparent to-cyan/70 mb-4" aria-hidden="true" />
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan mb-3">
          System Domains
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-center uppercase tracking-wider text-slate-100">
          <span className="text-cyan">Core</span> Augmentations
        </h2>
        <p className="text-slate-400 mt-4 text-center max-w-2xl leading-relaxed">
          Three areas where technology is already extending the human body and mind.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {AUGMENTATIONS.map((feature, idx) => {
          const Icon = feature.icon;
          const isActive = activeId === feature.id;
          const isAmber = feature.tone === 'amber';

          return (
            <motion.button
              key={feature.id}
              type="button"
              onClick={() => setActiveId(feature.id)}
              onMouseEnter={() => setActiveId(feature.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              aria-pressed={isActive}
              className={`hud-border p-7 lg:p-8 flex flex-col gap-5 text-left w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ${
                isActive ? 'border-cyan/45 shadow-[0_0_30px_rgba(34,211,238,0.12)]' : ''
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div
                  className={`w-14 h-14 flex items-center justify-center border clip-chamfer ${
                    isAmber
                      ? 'text-amber bg-amber/10 border-amber/30 shadow-[inset_0_0_16px_rgba(245,158,11,0.16)]'
                      : 'text-cyan bg-cyan/10 border-cyan/30 shadow-[inset_0_0_16px_rgba(34,211,238,0.16)]'
                  }`}
                >
                  <Icon size={26} aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  0{idx + 1}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold font-display text-slate-100 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mt-3">
                  {feature.desc}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-700/40 w-full space-y-2">
                <div className="text-[11px] font-mono text-slate-400/90 truncate">
                  {feature.metric}
                </div>
                <div className="flex justify-between items-center text-xs font-display tracking-wider">
                  <span className={isAmber ? 'text-amber' : 'text-cyan'}>
                    STATUS: {feature.status}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isAmber ? 'bg-amber' : 'bg-cyan'
                    } ${isActive ? 'animate-pulse' : 'opacity-60'}`}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
