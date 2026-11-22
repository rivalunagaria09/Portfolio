import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Experience from './components/Experience';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CuteLoader from './components/CuteLoader';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-300 relative">
      
      {/* Cute Starting Loading Animation */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <CuteLoader onFinish={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Top Scroll Progress Bar */}
        <div 
          className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 z-50 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Experience />
          <ResumeSection />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Back to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-dark-950 shadow-xl shadow-emerald-500/30 transition-all hover:scale-110 active:scale-95 focus:outline-none"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5 font-bold" />
          </button>
        )}
      </motion.div>

    </div>
  );
}
