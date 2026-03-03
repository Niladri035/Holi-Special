import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import '../styles/splash.scss';

const links = [
  { label: 'Home',   href: '#home'  },
  { label: 'Story',  href: '#story' },
  { label: 'Wishes', href: '#wish'  },
  { label: 'Game',   href: '#game'  },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (scrolled && menuOpen) setMenuOpen(false);
  }, [scrolled, menuOpen]);

  // Lock body when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <motion.nav
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
      >
        <motion.a
          className="navbar__logo"
          href="#home"
          onClick={closeMenu}
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          RangVerse
        </motion.a>

        {/* Desktop links */}
        <ul className="navbar__links">
          {links.map(({ label, href }) => (
            <li key={label}><a href={href}>{label}</a></li>
          ))}
        </ul>

        <div className="navbar__right">
          {/* Theme toggle – always visible */}
          <motion.button
            className="navbar__theme-toggle"
            onClick={toggle}
            aria-label="Toggle theme"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06 }}
          >
            {theme === 'day' ? '🌙 Night' : '☀️ Day'}
          </motion.button>

          {/* Hamburger – tablet/mobile only */}
          <button
            className={`navbar__hamburger${menuOpen ? ' open' : ''}${scrolled && theme === 'day' ? ' navbar__hamburger--dark' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {links.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
              >
                {label}
              </motion.a>
            ))}
            <motion.button
              className="navbar__theme-toggle"
              onClick={toggle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              style={{ marginTop: '1.5rem', fontSize: '1rem', padding: '0.75rem 2rem' }}
            >
              {theme === 'day' ? '🌙 Night Holi' : '☀️ Day Holi'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
