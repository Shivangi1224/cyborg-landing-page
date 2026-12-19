import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'modules', label: 'Tech' },
  { id: 'specs', label: 'History' },
  { id: 'workflow', label: 'How It Works' },
  { id: 'uplink', label: 'Join' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-40 border-b border-slate-400/10 bg-obsidian/80 backdrop-blur-xl"
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4"
      >
        <a
          href="#top"
          className="text-xl md:text-2xl font-bold font-display tracking-[0.2em] text-slate-100 flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan focus-visible:outline-offset-4 rounded-sm"
        >
          <Terminal className="text-cyan w-5 h-5" aria-hidden="true" />
          <span>AUGMENT</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-display font-medium text-xs uppercase tracking-[0.2em] text-slate-300">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-cyan transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan focus-visible:outline-offset-4 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#uplink"
            className="cyborg-btn text-xs py-2 px-4 hidden sm:inline-flex"
          >
            Stay Connected
          </a>

          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-200 hover:text-cyan transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan rounded-sm"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-slate-400/10 bg-obsidian/95 backdrop-blur-xl"
          >
            <div className="flex flex-col px-6 py-3 font-display text-xs uppercase tracking-[0.2em]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="py-3.5 text-slate-200 hover:text-cyan border-b border-slate-800/70 last:border-b-0 transition-colors"
                >
                  <span className="text-cyan/70 mr-2">&gt;</span>
                  {link.label}
                </a>
              ))}
              <a
                href="#uplink"
                onClick={() => setOpen(false)}
                className="cyborg-btn cyborg-btn-primary text-xs py-2.5 mt-3 mb-2 w-full"
              >
                Stay Connected
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
