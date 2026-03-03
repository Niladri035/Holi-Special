import { motion } from 'framer-motion';
import '../styles/splash.scss';

const footerLinks = [
  { label: 'Home',   href: '#home'  },
  { label: 'Story',  href: '#story' },
  { label: 'Wishes', href: '#wish'  },
  { label: 'Game',   href: '#game'  },
];

const colorDots = ['#ff2e93','#00bfff','#ffd60a','#06d6a0','#b14cf7','#ff6b35'];

export default function Footer() {
  return (
    <footer className="footer">
      {/* Top wave SVG */}
      <div className="footer__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,80 C360,0 1080,0 1440,80 L1440,0 L0,0 Z" fill="var(--bg)" />
        </svg>
      </div>

      <div className="footer__inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="footer__logo">RangVerse</span>
          <p className="footer__tagline">A riot of colors · An ocean of joy 🌈</p>

          <div className="footer__colors">
            {colorDots.map((c, i) => (
              <motion.div
                key={i}
                className="footer__color-dot"
                style={{ background: c, '--delay': `${i * 0.28}s` }}
                whileHover={{ scale: 1.8 }}
                transition={{ type: 'spring', stiffness: 400 }}
              />
            ))}
          </div>

          <nav className="footer__links" aria-label="Footer navigation">
            {footerLinks.map(({ label, href }) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </nav>

          <p className="footer__copy">
            Made with 🎨 for Holi 2025 &nbsp;|&nbsp; RangVerse Interactive Experience
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
