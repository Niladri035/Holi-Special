import { useEffect, useRef } from 'react';
import '../styles/main.scss';

const COLORS = ['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35'];

export default function CursorTrail() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const mouse   = useRef({ x: -200, y: -200 });
  const ring    = useRef({ x: -200, y: -200 });
  const rafId   = useRef(null);
  const colorIdx = useRef(0);

  useEffect(() => {
    const dot  = dotRef.current;
    const r    = ringRef.current;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      // Spawn trail dot
      if (Math.random() > 0.45) {
        const size  = Math.random() * 12 + 4;
        const color = COLORS[colorIdx.current % COLORS.length];
        colorIdx.current++;

        const el = document.createElement('div');
        el.className = 'cursor-trail';
        el.style.cssText = `
          width:${size}px; height:${size}px;
          background:${color};
          left:${e.clientX}px; top:${e.clientY}px;
          opacity:0.90;
          transition: opacity 0.85s ease, transform 0.85s ease;
        `;
        document.body.appendChild(el);

        requestAnimationFrame(() => {
          el.style.opacity = '0';
          el.style.transform = `translate(-50%,-50%) scale(0)`;
        });
        setTimeout(() => el.remove(), 950);
      }
    };

    const animate = () => {
      const { x, y } = mouse.current;

      // Dot: instant
      if (dot) { dot.style.left = `${x}px`; dot.style.top = `${y}px`; }

      // Ring: lerp
      ring.current.x += (x - ring.current.x) * 0.1;
      ring.current.y += (y - ring.current.y) * 0.1;
      if (r) {
        r.style.left = `${ring.current.x}px`;
        r.style.top  = `${ring.current.y}px`;
        // Color-cycle the ring border
        r.style.borderColor = COLORS[Math.floor(Date.now() / 500) % COLORS.length];
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
