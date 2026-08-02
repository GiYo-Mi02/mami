import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadingComplete }) => {
  const [lit, setLit] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Candle lighting up step
    const lightTimer = setTimeout(() => {
      setLit(true);
    }, 400);

    // Progress counter
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 60);

    const finishTimer = setTimeout(() => {
      onLoadingComplete();
    }, 1800);

    return () => {
      clearTimeout(lightTimer);
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDF6ED] px-4 text-center"
    >
      <div className="relative mb-8 flex flex-col items-center">
        {/* Soft Background Radial Glow */}
        <div className="absolute -inset-12 rounded-full bg-[#E5C258]/20 blur-2xl animate-pulse" />

        {/* Animated Candle SVG */}
        <div className="relative h-32 w-24">
          {/* Flame */}
          <AnimatePresence>
            {lit && (
              <motion.div
                initial={{ scale: 0, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="absolute top-2 left-1/2 -translate-x-1/2"
              >
                {/* Flame core */}
                <div className="relative h-10 w-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-amber-500 via-yellow-400 to-amber-100 animate-flame" />
                  <div className="absolute inset-1 rounded-full bg-yellow-100 blur-[1px]" />
                  <Sparkles className="absolute -top-3 -right-2 h-4 w-4 text-[#C9A227] animate-spin" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Candle Wick */}
          <div className="absolute top-11 left-1/2 h-3 w-1 -translate-x-1/2 rounded-full bg-stone-700" />

          {/* Candle Body */}
          <div className="absolute top-14 left-1/2 h-18 w-12 -translate-x-1/2 rounded-t-lg bg-gradient-to-r from-[#E8B4B8] via-[#FDF6ED] to-[#E8B4B8] shadow-md border border-[#C9A227]/30">
            {/* Decorative Gold Stripe */}
            <div className="mt-4 h-1 w-full bg-[#C9A227]/60" />
            <div className="mt-2 h-1 w-full bg-[#C9A227]/40" />
          </div>
        </div>
      </div>

      {/* Loading Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        <p className="font-script text-3xl text-[#C9A227] font-semibold">
          Gathering a lifetime of memories...
        </p>
        <p className="font-serif-heading text-lg text-[#6B2737]/80 tracking-wider">
          A Golden Celebration for Lola
        </p>
      </motion.div>

      {/* Elegant Spinner & Progress bar */}
      <div className="mt-8 w-48 space-y-2">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8B4B8]/30">
          <motion.div
            className="h-full bg-gradient-to-r from-[#C9A227] to-[#E8B4B8]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-[#6B2737]/60 font-body">
          <span>Love & Gratitude</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};
