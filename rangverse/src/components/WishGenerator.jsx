import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import html2canvas from 'html2canvas';
import '../styles/splash.scss';

const CARD_THEMES = [
  { from: '#ff2e93', to: '#ffd60a' },
  { from: '#00bfff', to: '#06d6a0' },
  { from: '#b14cf7', to: '#ff6b35' },
  { from: '#ffd60a', to: '#ff6b35' },
];

export default function WishGenerator() {
  const [name, setName]         = useState('');
  const [card, setCard]         = useState(null);
  const [showConfetti, setShow] = useState(false);
  const [downloading, setDl]    = useState(false);
  const cardRef = useRef(null);

  const generate = useCallback(() => {
    if (!name.trim()) return;
    const theme = CARD_THEMES[Math.floor(Math.random() * CARD_THEMES.length)];
    setCard({ name: name.trim(), ...theme });
    setShow(true);
    setTimeout(() => setShow(false), 5500);
  }, [name]);

  const download = useCallback(async () => {
    if (!cardRef.current) return;
    setDl(true);
    try {
      const canvas = await html2canvas(cardRef.current, { scale: 2, backgroundColor: null, useCORS: true });
      const a = document.createElement('a');
      a.download = `holi-wish-${card.name}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    } catch (e) { console.error(e); }
    finally { setDl(false); }
  }, [card]);

  return (
    <section id="wish" className="wish">
      {showConfetti && (
        <ReactConfetti
          width={window.innerWidth} height={window.innerHeight}
          colors={['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35']}
          numberOfPieces={300} recycle={false}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 9990, pointerEvents: 'none' }}
        />
      )}

      <div className="container">
        <div className="wish__header">
          <motion.h2
            className="section-title gradient-text-green-yellow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
          >
            WISH GENERATOR
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 0.72 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ textAlign: 'center', marginBottom: '2rem', lineHeight: 1.7 }}
          >
            Create a personalised Holi greeting card &amp; share the love 🌈
          </motion.p>
        </div>

        <motion.div
          className="wish__form"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          style={{ margin: '0 auto 2rem' }}
        >
          <input
            id="wish-name-input"
            className="wish__input"
            type="text"
            placeholder="Enter your name…"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && generate()}
            maxLength={28}
            autoComplete="off"
          />
          <motion.button
            id="wish-generate-btn"
            className="wish__btn"
            onClick={generate}
            whileTap={{ scale: 0.93 }}
            whileHover={{ scale: 1.05 }}
          >
            🌈 Generate
          </motion.button>
        </motion.div>

        <AnimatePresence mode="wait">
          {card && (
            <motion.div
              key={card.name + card.from}
              className="wish__card"
              ref={cardRef}
              initial={{ scale: 0.6, opacity: 0, rotate: -6, y: 40 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.7, opacity: 0, y: -30 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              style={{ margin: '0 auto' }}
            >
              {/* Corner deco */}
              <span className="wish__card-deco">🌈</span>
              <span className="wish__card-deco">🎨</span>

              <span className="wish__card-emoji">🌈</span>
              <div
                className="wish__card-greeting"
                style={{
                  background: `linear-gradient(135deg, ${card.from}, ${card.to})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Happy Holi, {card.name}! 🎉
              </div>
              <p className="wish__card-sub">
                May your life overflow with every color of joy, love &amp; laughter 🌸
              </p>
              <motion.button
                id="wish-download-btn"
                className="wish__card-download"
                onClick={download}
                disabled={downloading}
                whileTap={{ scale: 0.93 }}
                whileHover={{ scale: 1.04 }}
              >
                {downloading ? '⏳ Saving…' : '📥 Download Card'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
