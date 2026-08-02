import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, ChevronDown } from 'lucide-react';
import { CelebrationConfig } from '../types';

interface HeroSectionProps {
  config: CelebrationConfig;
  onSendLove: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, onSendLove }) => {
  // Letter-by-letter animation variants
  const letterContainer = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.3 * i },
    }),
  };

  const letterVariant = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  const nameLetters = config.lolaName.split('');

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-16 text-center"
    >
      {/* Background Soft Parallax Bokeh Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Ambient Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#E8B4B8]/30 via-[#C9A227]/20 to-transparent blur-3xl" />
        <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-[#A8B89F]/20 blur-2xl" />
        <div className="absolute top-20 right-10 h-80 w-80 rounded-full bg-[#E8B4B8]/20 blur-2xl" />

        {/* Floating Bokeh Light Orbs */}
        {Array.from({ length: 20 }).map((_, i) => {
          const leftPos = (i * 5.2) % 100;
          const size = 10 + (i % 6) * 10;
          const duration = 10 + (i % 7) * 3;
          const delay = (i % 5) * 1.8;
          const opacity = 0.2 + (i % 4) * 0.12;
          return (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-tr from-[#C9A227] to-[#E8B4B8] blur-[2px]"
              style={{
                left: `${leftPos}%`,
                bottom: `-50px`,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animation: `floatUp ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-4xl space-y-6">
        {/* Subtle Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#FDF6ED]/80 px-4 py-1.5 shadow-xs backdrop-blur-xs"
        >
          <Sparkles className="h-4 w-4 text-[#C9A227]" />
          <span className="font-serif-heading text-sm font-semibold tracking-wider text-[#6B2737] uppercase">
            Golden 80th Jubilee
          </span>
          <Sparkles className="h-4 w-4 text-[#C9A227]" />
        </motion.div>

        {/* Main Heading & Letter-by-Letter Name Animation */}
        <div className="space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif-heading text-2xl sm:text-3xl text-[#6B2737]/80 font-medium tracking-wide"
          >
            Happy Birthday to our Beloved
          </motion.h2>

          <motion.div
            variants={letterContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center font-script text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#6B2737] drop-shadow-xs font-bold leading-none py-2"
          >
            {nameLetters.map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariant}
                className={letter === ' ' ? 'mr-4' : 'hover:text-[#C9A227] transition-colors cursor-default'}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Subtitle with Age & Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 font-serif-heading text-xl sm:text-2xl text-[#C9A227]"
        >
          <span className="font-bold">Celebrating {config.age} Golden Years</span>
          <span className="hidden sm:inline text-[#E8B4B8]">•</span>
          <span className="font-medium text-[#6B2737]/90">{config.birthDate}</span>
        </motion.div>

        {/* Heartfelt Intro Quote Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mx-auto max-w-2xl rounded-2xl border border-[#C9A227]/30 bg-white/70 p-6 sm:p-8 shadow-sm backdrop-blur-sm relative"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FDF6ED] px-3 font-script text-[#C9A227] text-lg">
            A Love Letter
          </div>
          <p className="font-serif-heading text-lg sm:text-xl italic text-[#6B2737]/90 leading-relaxed">
            "{config.heroQuote}"
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#A8B89F] font-body tracking-wider uppercase">
            <span>With All Our Love</span>
            <span>•</span>
            <span>Your Family</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#cake"
            className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E5C258] px-8 py-4 font-body text-base font-bold text-[#4A1B26] shadow-lg hover:shadow-xl hover:scale-105 transition-all animate-pulse-glow"
          >
            <span>Begin the Celebration</span>
            <ChevronDown className="h-5 w-5 group-hover:translate-y-1 transition-transform" />
          </a>

          <button
            onClick={onSendLove}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#E8B4B8] bg-white/80 px-6 py-3.5 font-body text-base font-semibold text-[#6B2737] hover:bg-[#E8B4B8]/20 transition-all shadow-xs"
          >
            <Heart className="h-5 w-5 text-rose-500 fill-rose-400" />
            <span>Send Floating Hearts</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
