import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/splash.scss';

const COLORS = ['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35','#ff9500','#00e5ff'];

function playSplashSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(600 + Math.random() * 600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.38);
  } catch {}
}

export default function ColorSplash() {
  const [splashes, setSplashes] = useState([]);
  const [active, setActive]     = useState(true);

  const handleClick = useCallback((e) => {
    if (!active) return;
    if (e.target.closest('nav, button, a, input, canvas')) return;

    playSplashSound();

    const count  = Math.floor(Math.random() * 3) + 1; // 1-3 blobs per click
    const newOnes = Array.from({ length: count }, () => ({
      id:     Date.now() + Math.random(),
      x:      e.clientX + (Math.random() - 0.5) * 60,
      y:      e.clientY + (Math.random() - 0.5) * 60,
      color:  COLORS[Math.floor(Math.random() * COLORS.length)],
      size:   Math.random() * 110 + 60,
      rotate: Math.random() * 360,
    }));

    setSplashes(prev => [...prev.slice(-60), ...newOnes]);
    newOnes.forEach(s => {
      setTimeout(() => setSplashes(p => p.filter(x => x.id !== s.id)), 2200);
    });
  }, [active]);

  useEffect(() => {
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [handleClick]);

  return (
    <>
      <motion.button
        className={`splash-toggle splash-toggle--${active ? 'on' : 'off'}`}
        onClick={() => setActive(v => !v)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.08 }}
        title="Toggle color splash"
      >
        {active ? '🎨 Splash ON' : '🚫 Splash OFF'}
      </motion.button>

      <div className="splash-canvas" aria-hidden="true">
        <AnimatePresence>
          {splashes.map(s => (
            <motion.div
              key={s.id}
              className="splash-drop"
              style={{
                left: s.x, top: s.y,
                width: s.size, height: s.size,
                background: `radial-gradient(circle at 30% 30%, ${s.color}bb, ${s.color})`,
              }}
              initial={{ scale: 0, rotate: 0, opacity: 0.9 }}
              animate={{ scale: [0, 1.35, 1.1], rotate: s.rotate, opacity: [0.9, 0.85, 0.75] }}
              exit={{ scale: 2.8, opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
