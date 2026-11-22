import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function CuteLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  const loadingMessages = [
    "Waking up AI algorithms... 🤖",
    "Brewing Java & Python coffee... ☕",
    "Polishing steganography pixels... 🔒",
    "Welcome to Riva's portfolio! ✨"
  ];

  useEffect(() => {
    // Progress interval
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 350);
          return 100;
        }
        const diff = Math.floor(Math.random() * 14) + 6;
        const next = Math.min(prev + diff, 100);
        
        // Cycle text based on progress
        if (next > 75) setLoadingTextIndex(3);
        else if (next > 45) setLoadingTextIndex(2);
        else if (next > 20) setLoadingTextIndex(1);

        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.5, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090e] text-slate-100 select-none overflow-hidden"
    >
      {/* Soft ambient background glow */}
      <div className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -bottom-10" />

      <div className="relative z-10 flex flex-col items-center max-w-xs text-center px-4 space-y-6">
        
        {/* Cute Animated AI Bot Character */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, -2, 2, 0]
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          {/* Sparkles over antenna */}
          <motion.div
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity
            }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-emerald-400"
          >
            <Sparkles className="w-5 h-5 fill-emerald-400/30" />
          </motion.div>

          {/* Little Antenna */}
          <div className="w-1.5 h-4 bg-emerald-400/80 mx-auto rounded-full" />

          {/* Cute Robot Head */}
          <div className="relative w-28 h-24 rounded-3xl bg-gradient-to-b from-dark-800 to-dark-900 border-2 border-emerald-400/40 shadow-xl shadow-emerald-500/20 p-3 flex flex-col items-center justify-center">
            
            {/* Cute Ears / Screws */}
            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-4 rounded-l-md bg-emerald-500/30 border-l border-y border-emerald-400/40" />
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-4 rounded-r-md bg-emerald-500/30 border-r border-y border-emerald-400/40" />

            {/* Face Screen */}
            <div className="w-full h-full rounded-2xl bg-[#06090e] border border-emerald-500/20 flex flex-col items-center justify-center px-3 py-2 relative overflow-hidden">
              
              {/* Cute Blinking Eyes */}
              <div className="flex items-center gap-5 my-auto">
                {/* Left Eye */}
                <motion.div
                  animate={{
                    scaleY: [1, 1, 0.1, 1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    times: [0, 0.45, 0.5, 0.55, 1]
                  }}
                  className="w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400 flex items-center justify-center"
                >
                  <div className="w-1 h-1 rounded-full bg-white -translate-y-0.5 translate-x-0.5" />
                </motion.div>

                {/* Right Eye */}
                <motion.div
                  animate={{
                    scaleY: [1, 1, 0.1, 1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    times: [0, 0.45, 0.5, 0.55, 1]
                  }}
                  className="w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400 flex items-center justify-center"
                >
                  <div className="w-1 h-1 rounded-full bg-white -translate-y-0.5 translate-x-0.5" />
                </motion.div>
              </div>

              {/* Cute Blushing Cheeks & Smile */}
              <div className="flex items-center justify-between w-full px-2 -mt-1">
                <span className="w-2 h-1 rounded-full bg-rose-400/70 blur-[0.5px]" />
                
                {/* Cheerful small smile */}
                <div className="w-2.5 h-1.5 border-b-2 border-emerald-300 rounded-b-full -translate-y-0.5" />

                <span className="w-2 h-1 rounded-full bg-rose-400/70 blur-[0.5px]" />
              </div>

            </div>
          </div>

          {/* Little Floating Heart Badge */}
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              rotate: [0, 8, -8, 0]
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity
            }}
            className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-dark-900 border border-emerald-400/40 text-emerald-400 shadow-md"
          >
            <Heart className="w-3.5 h-3.5 fill-emerald-400" />
          </motion.div>
        </motion.div>

        {/* Brand & Progress Bar */}
        <div className="w-full space-y-3 pt-2">
          
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-white tracking-tight flex items-center gap-1.5">
              <span>Riva Lunagaria</span>
            </span>
            <span className="text-emerald-400 font-bold">{progress}%</span>
          </div>

          {/* Progress Bar Track */}
          <div className="w-full h-2 rounded-full bg-dark-800 border border-white/10 overflow-hidden p-[1px]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-sm shadow-emerald-400/50"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Dynamic Playful Message */}
          <p className="text-xs text-slate-400 font-sans h-5 transition-all duration-300 flex items-center justify-center gap-1">
            {loadingMessages[loadingTextIndex]}
          </p>

        </div>

        {/* Skip button for quick convenience */}
        <button
          type="button"
          onClick={onFinish}
          className="text-[11px] text-slate-500 hover:text-slate-300 font-mono underline decoration-dotted transition-colors pt-2 cursor-pointer"
        >
          skip intro →
        </button>

      </div>
    </motion.div>
  );
}
