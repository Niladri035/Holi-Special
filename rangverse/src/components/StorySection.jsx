import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/splash.scss';

const stories = [
  {
    icon: '🔥',
    character: 'Prahlad & Holika',
    text: 'Young Prahlad, a devoted follower of Lord Vishnu, refused to worship his father Hiranyakashipu. His aunt Holika, blessed with a boon of immunity, tricked him into a pyre — yet Holika burned and Prahlad emerged unscathed. The eternal triumph of good over evil.',
    c1: '#ff6b35', c2: '#ff2e93',
  },
  {
    icon: '🌸',
    character: 'Krishna & Radha',
    text: "Lord Krishna, playfully self-conscious of his dark complexion, smeared colors on Radha's fair cheeks at his mother's suggestion. This divine romance gave birth to the tradition of drenching each other in colors — spreading love with every splash.",
    c1: '#b14cf7', c2: '#00bfff',
  },
  {
    icon: '🌾',
    character: 'Spring Harvest',
    text: "Holi marks the end of winter and the bloom of spring — when farmers celebrate the Rabi harvest. Mustard fields in full yellow, wheat ripening gold: communities unite in gratitude, laughter, and vibrant color to welcome nature's renewal.",
    c1: '#06d6a0', c2: '#ffd60a',
  },
];

const blobs = [
  { bg: '#ff2e93', size: 380, top: '5%',   left: '-8%',  dur: '7s',  delay: '0s' },
  { bg: '#00bfff', size: 320, top: '35%',  right: '-8%', dur: '9s',  delay: '2s' },
  { bg: '#ffd60a', size: 260, bottom: '5%',left: '28%',  dur: '6s',  delay: '1s' },
  { bg: '#06d6a0', size: 200, top: '55%',  left: '2%',   dur: '8s',  delay: '3s' },
];

function CardIcon({ icon, c1, c2, inView }) {
  return (
    <motion.span
      className="icon"
      initial={{ scale: 0, rotate: -30 }}
      animate={inView ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
      style={{ background: `linear-gradient(135deg,${c1},${c2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
    >
      {icon}
    </motion.span>
  );
}

function StoryCard({ story, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="story__card"
      style={{ '--c1': story.c1, '--c2': story.c2 }}
      initial={{ opacity: 0, y: 70 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.14, ease: [0.25, 0.8, 0.25, 1] }}
      whileHover={{ y: -10 }}
    >
      <CardIcon icon={story.icon} c1={story.c1} c2={story.c2} inView={inView} />
      <h3 style={{ background: `linear-gradient(135deg,${story.c1},${story.c2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
        {story.character}
      </h3>
      <p>{story.text}</p>
    </motion.div>
  );
}

export default function StorySection() {
  const headRef = useRef(null);
  const headIn  = useInView(headRef, { once: true, margin: '-60px' });

  return (
    <section id="story" className="story">
      {blobs.map((b, i) => (
        <div key={i} className="story__blob" style={{
          background: b.bg, width: b.size, height: b.size,
          top: b.top, left: b.left, right: b.right, bottom: b.bottom,
          '--dur': b.dur, '--delay': b.delay,
        }} />
      ))}

      <div className="container">
        <div className="story__header" ref={headRef}>
          <motion.span
            className="story__eyebrow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headIn ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            ✨ Ancient Legends
          </motion.span>
          <motion.h2
            className="section-title gradient-text-pink-blue"
            initial={{ opacity: 0, y: 40 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            THE STORY OF HOLI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headIn ? { opacity: 0.72, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.24 }}
            style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}
          >
            Three timeless tales that gave birth to the most joyful day in the Indian calendar.
          </motion.p>
        </div>

        <div className="story__grid">
          {stories.map((s, i) => <StoryCard key={i} story={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
