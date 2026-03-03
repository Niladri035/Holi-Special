import { useEffect, useState } from 'react';

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 22 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(onDone, 500);
      }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div className="loading">
      <div className="loading__emojis">
        {['🎨','🌈','🎉','💦','🌸'].map((e, i) => (
          <span key={i} className="loading__emoji" style={{ '--d': `${i * 0.18}s` }}>{e}</span>
        ))}
      </div>
      <div className="loading__logo">RangVerse</div>
      <div className="loading__subtitle">Festival of Colors · 2025</div>
      <div className="loading__bar-wrap">
        <div className="loading__bar" style={{ width: `${progress}%`, transition: 'width 0.12s linear' }} />
      </div>
    </div>
  );
}
