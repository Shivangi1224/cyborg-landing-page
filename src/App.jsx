import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Eye, Zap, ChevronRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { MobileMenu, Specs, Roadmap, Uplink } from './Sections';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#ffb000] relative overflow-hidden font-space">
      <div className="scanlines"></div>
      
      {/* Interactive Cursor Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-200"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 176, 0, 0.08), transparent 40%)`
        }}
      />

      {/* Navigation Top Bar */}
      <nav className="flex justify-between items-center p-4 md:p-6 border-b border-[#ffb000]/20 bg-black/70 backdrop-blur-md fixed w-full z-40 top-0">
        <div className="text-xl md:text-2xl font-bold font-orbitron tracking-widest flex items-center gap-2">
          <Terminal className="text-[#ff3b1f]" />
          AUGMENT
        </div>
        <div className="hidden md:flex gap-8 font-semibold text-sm tracking-widest">
          <a href="#modules" className="hover:text-[#ff3b1f] transition-colors">TECH</a>
          <a href="#specs" className="hover:text-[#ff3b1f] transition-colors">HISTORY</a>
          <a href="#uplink" className="hover:text-[#ff3b1f] transition-colors">JOIN</a>
        </div>
        <button onClick={() => (window.location.hash = 'uplink')} className="cyborg-btn text-xs py-2 px-4 hidden sm:block">
          STAY CONNECTED
        </button>
        <MobileMenu />
      </nav>

      {/* Hero Section */}
      <main className="pt-32 px-6 max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center min-h-[95vh] justify-center gap-12">
        
        {/* Left Content */}
        <div className="md:w-1/2 flex flex-col gap-6 items-start w-full">
          <div className="text-[#ff3b1f] text-xs md:text-sm tracking-[0.3em] font-bold uppercase flex items-center gap-2 bg-[#ff3b1f]/10 py-1 px-3 border border-[#ff3b1f]/30">
            <span className="w-2 h-2 bg-[#ff3b1f] animate-pulse"></span>
            Human × Machine
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-orbitron uppercase leading-none glitch-wrapper">
            <span className="glitch text-white" data-text="BEYOND">BEYOND</span><br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb000] to-[#ff3b1f]">
              HUMAN
            </span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-400 max-w-lg mt-4 border-l-2 border-[#ff3b1f] pl-4 leading-relaxed">
            Machines are already helping the human body. Pacemakers keep hearts beating, hearing implants help people hear, and robotic arms and legs help people move. AUGMENT shows how humans and machines work together, and where this is going.
          </p>
          
          <div className="flex gap-4 mt-8 flex-col sm:flex-row w-full sm:w-auto">
            <button onClick={() => (window.location.hash = 'modules')} className="cyborg-btn cyborg-btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
              EXPLORE THE TECH <Zap size={18} />
            </button>
            <button onClick={() => (window.location.hash = 'specs')} className="cyborg-btn flex items-center justify-center gap-2 w-full sm:w-auto">
              SEE THE HISTORY <ChevronRight size={18} />
            </button>
          </div>
        </div>
        
        {/* Right 3D Visual Replacement */}
        <div className="md:w-1/2 w-full mt-10 md:mt-0 relative aspect-square max-h-[500px] flex items-center justify-center">
          {/* Rotating Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[90%] h-[90%] rounded-full border-2 border-dashed border-[#ffb000]/30"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-[70%] h-[70%] rounded-full border border-[#ff3b1f]/50 shadow-[0_0_30px_rgba(255, 59, 31,0.2)]"
          />
          <motion.div 
            animate={{ rotate: 180 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
            className="absolute w-[50%] h-[50%] rounded-full border-4 border-t-[#ffb000] border-r-transparent border-b-[#ffb000] border-l-transparent opacity-60"
          />
          
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} className="absolute w-[90%] h-[90%] rounded-full radar" />

          {/* Center Core */}
          <div className="absolute w-[35%] h-[35%] bg-gradient-to-br from-[#ffb000]/20 to-[#ff3b1f]/20 backdrop-blur-md rounded-full border-2 border-[#ffb000] flex items-center justify-center shadow-[0_0_60px_rgba(255, 176, 0,0.4)]">
            <Eye size={48} className="text-[#fff] drop-shadow-[0_0_15px_#ffb000]" />
          </div>

          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] right-[5%] bg-black/60 border border-[#ff3b1f]/50 p-3 backdrop-blur-sm text-xs font-orbitron text-[#ff3b1f]"
          >
            BIO-SYNC: ACTIVE
          </motion.div>
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[15%] left-[5%] bg-black/60 border border-[#ffb000]/50 p-3 backdrop-blur-sm flex items-center gap-2 text-xs"
          >
            <Activity size={14} className="text-[#ffb000]" /> HUMAN IN THE LOOP
          </motion.div>
        </div>
      </main>

      {/* Modules Section */}
      <section id="modules" className="py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-[#ffb000]/20 mt-12">
        <div className="flex flex-col items-center mb-16">
          <div className="h-12 w-[1px] bg-gradient-to-b from-transparent to-[#ff3b1f] mb-4"></div>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron text-center uppercase tracking-wider">
            <span className="text-[#ff3b1f]">Core</span> Augmentations
          </h2>
          <p className="text-gray-400 mt-4 text-center max-w-2xl">Three areas where technology is already extending the human body and mind.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Shield size={32}/>, title: "Medical Implants", status: "IN USE TODAY", desc: "Pacemakers, cochlear implants and neurostimulators already restore heart rhythm, hearing and movement for millions of people." },
            { icon: <Zap size={32}/>, title: "Bionic Limbs", status: "IN USE TODAY", desc: "Prosthetics with motors and sensors, controlled by muscle signals, give back grip, motion and even a sense of touch." },
            { icon: <Terminal size={32}/>, title: "Brain–Computer Links", status: "IN TRIALS", desc: "Implants and wearables decode brain activity so people can control computers and machines with thought alone." }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.03, y: -5 }}
              className="hud-border p-8 flex flex-col gap-5"
            >
              <div className="text-[#ff3b1f] bg-[#ff3b1f]/10 w-16 h-16 flex items-center justify-center border border-[#ff3b1f]/30 clip-polygon shadow-[inset_0_0_15px_rgba(255, 59, 31,0.2)]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold font-orbitron text-white uppercase tracking-wide">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              <div className="mt-auto pt-4 border-t border-[#ffb000]/10 flex justify-between items-center text-xs text-[#ffb000]/60 font-orbitron">
                <span>STATUS: {feature.status}</span>
                <span className="w-2 h-2 rounded-full bg-[#ffb000] animate-pulse"></span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Specs />
      <Roadmap />
      <Uplink />

      {/* Footer / Data Stream */}
      <footer className="border-t border-[#ffb000]/30 p-6 bg-black text-center text-[10px] md:text-xs tracking-[0.2em] relative z-10 font-orbitron flex flex-col items-center gap-2">
        <div className="flex gap-1 mb-2">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`h-1 w-2 ${i % 3 === 0 ? 'bg-[#ff3b1f]' : 'bg-[#ffb000]'} opacity-50`}></div>
          ))}
        </div>
        <p className="text-gray-500">© 2026 AUGMENT // <span className="text-[#ffb000]">HUMAN × MACHINE</span> // A CONCEPT LANDING PAGE</p>
      </footer>
    </div>
  );
}
