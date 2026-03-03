import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import '../styles/hero.scss';

const HOLI_COLORS = ['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35','#ff9500','#00e5ff','#ff4da6'];

const floats = [
  { emoji:'🎨', top:'12%', left:'7%',   dur:'4s',  delay:'0s',   r:'−5deg'  },
  { emoji:'🌈', top:'22%', right:'6%',  dur:'5.5s',delay:'0.5s', r:'8deg'   },
  { emoji:'🎉', top:'62%', left:'5%',   dur:'6s',  delay:'1s',   r:'−10deg' },
  { emoji:'💦', top:'70%', right:'7%',  dur:'3.5s',delay:'1.4s', r:'5deg'   },
  { emoji:'🌸', top:'42%', left:'2%',   dur:'5s',  delay:'0.7s', r:'0deg'   },
  { emoji:'✨', top:'48%', right:'3%',  dur:'4.5s',delay:'0.2s', r:'12deg'  },
  { emoji:'🎋', top:'82%', left:'18%',  dur:'6.5s',delay:'1.8s', r:'−8deg'  },
  { emoji:'🪅', top:'15%', left:'82%',  dur:'4.8s',delay:'0.9s', r:'15deg'  },
];

function fireExplosion(x, y) {
  for (let i = 0; i < 100; i++) {
    const el = document.createElement('div');
    el.className = 'explosion-particle';
    const size = Math.random() * 22 + 5;
    el.style.cssText = `
      width:${size}px; height:${size}px; border-radius:50%;
      background:${HOLI_COLORS[Math.floor(Math.random() * HOLI_COLORS.length)]};
      left:${x}px; top:${y}px;
      box-shadow: 0 0 ${size}px currentColor;
    `;
    document.body.appendChild(el);

    const angle  = Math.random() * Math.PI * 2;
    const dist   = Math.random() * 420 + 100;
    const tx     = Math.cos(angle) * dist;
    const ty     = Math.sin(angle) * dist;
    const rotate = Math.random() * 720 - 360;

    gsap.fromTo(el,
      { scale: 0, x: 0, y: 0, opacity: 1, rotate: 0 },
      {
        scale: Math.random() * 1.8 + 0.3,
        x: tx, y: ty, rotate,
        opacity: 0,
        duration: Math.random() * 1.4 + 0.7,
        ease: 'power3.out',
        onComplete: () => el.remove(),
      }
    );
  }

  // Screen-shake
  gsap.fromTo(document.body,
    { x: 0 },
    { x: 6, yoyo: true, repeat: 5, duration: 0.05, ease: 'power1.inOut', onComplete: () => gsap.set(document.body, { x: 0 }) }
  );
}

export default function Hero() {
  const btnRef = useRef(null);

  const handleExplosion = useCallback(() => {
    const rect = btnRef.current.getBoundingClientRect();
    fireExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);
    gsap.fromTo(btnRef.current,
      { scale: 1 },
      { scale: 1.3, yoyo: true, repeat: 3, duration: 0.1, ease: 'power2.inOut' }
    );
  }, []);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.16 } },
  };
  const item = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.8, 0.25, 1] } },
  };

  return (
    <section id="home" className="hero">
      {/* Orbital rings */}
      <div className="hero__ring hero__ring--1" aria-hidden="true" />
      <div className="hero__ring hero__ring--2" aria-hidden="true" />
      <div className="hero__ring hero__ring--3" aria-hidden="true" />

      {/* Blur glow orbs */}
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />
      <div className="hero__glow hero__glow--3" aria-hidden="true" />

      {/* Floating emojis */}
      <div className="hero__floats" aria-hidden="true">
        {floats.map(({ emoji, top, left, right, dur, delay, r }, i) => (
          <span
            key={i}
            className="hero__float-item"
            style={{ top, left, right, '--dur': dur, '--delay': delay, '--r': r }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <motion.div className="hero__content" variants={container} initial="hidden" animate="visible">

        <motion.div variants={item}>
          <div className="hero__tag">
            <span className="live-ping">
              <span className="live-ping__dot">
                <span className="inner" />
                <span className="ring" />
              </span>
            </span>
            🎨 &nbsp; Holi 2025 &nbsp;·&nbsp; Festival of Colors
          </div>
        </motion.div>

        <motion.h1 className="hero__title" variants={item}>
          Let&apos;s Play Holi
          <span className="line-2">RANGVERSE EXPERIENCE</span>
        </motion.h1>

        <motion.p className="hero__subtitle" variants={item}>
          Immerse yourself in the riot of colors, ancient legends, and pure joy of
          India&apos;s most vibrant festival. Click anywhere to splash color!
        </motion.p>

        <motion.div className="hero__cta-group" variants={item}>
          <button ref={btnRef} className="hero__btn" onClick={handleExplosion} id="hero-explosion-btn">
            🎆 Burst Colors!
          </button>
          <a href="#story" className="hero__btn hero__btn--secondary">
            📖 Our Story
          </a>
          <a href="#game" className="hero__btn hero__btn--secondary">
            🎮 Play Game
          </a>
        </motion.div>

        <motion.div className="hero__stats" variants={item}>
          <div className="stat-pill"><strong>🎨 ∞</strong> Colors</div>
          <div className="stat-pill"><strong>🌍 1B+</strong> Celebrate</div>
          <div className="stat-pill"><strong>✨ 3000+</strong> Years Old</div>
        </motion.div>
      </motion.div>

      {/* Scroll Hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="mouse"><div className="wheel" /></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
