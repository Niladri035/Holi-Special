import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ColorSplash from './components/ColorSplash';
import StorySection from './components/StorySection';
import WishGenerator from './components/WishGenerator';
import MiniGame from './components/MiniGame';
import Footer from './components/Footer';
import CursorTrail from './components/CursorTrail';
import './styles/main.scss';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const done = useCallback(() => setLoaded(true), []);

  return (
    <ThemeProvider>
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            style={{ position: 'fixed', inset: 0, zIndex: 99999 }}
          >
            <LoadingScreen onDone={done} />
          </motion.div>
        )}
      </AnimatePresence>

      {loaded && (
        <>
          {/* Rainbow scroll indicator */}
          <ScrollProgress />

          {/* Custom animated cursor */}
          <CursorTrail />

          {/* Global color splash on every click */}
          <ColorSplash />

          {/* Navigation */}
          <Navbar />

          {/* Page sections */}
          <main>
            <Hero />
            <StorySection />
            <WishGenerator />
            <MiniGame />
          </main>

          <Footer />
        </>
      )}
    </ThemeProvider>
  );
}
