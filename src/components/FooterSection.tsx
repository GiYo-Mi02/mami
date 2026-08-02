import React from 'react';
import { Heart, Sparkles, ArrowUp } from 'lucide-react';
import { CelebrationConfig } from '../types';

interface FooterSectionProps {
  config: CelebrationConfig;
  onSendLove: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ config, onSendLove }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#6B2737] text-[#FDF6ED] py-16 px-4 overflow-hidden">
      {/* Background Subtle Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-[#C9A227] blur-3xl" />
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-[#E8B4B8] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8">
        {/* Monogram Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C9A227] text-[#6B2737] font-script text-3xl font-bold shadow-lg border-2 border-[#FDF6ED]">
          {config.lolaName.charAt(0)}
        </div>

        {/* Heading & Heartfelt Closing */}
        <div className="space-y-3">
          <h3 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#E5C258]">
            To Our Dearest {config.lolaName}
          </h3>
          <p className="font-script text-2xl sm:text-3xl text-[#E8B4B8] max-w-2xl mx-auto leading-relaxed">
            "Thank you for filling our lives with warmth, sweetness, and endless love. Here's to {config.age} golden years and many more blessings ahead!"
          </p>
        </div>

        {/* Family Signatures List */}
        <div className="mx-auto max-w-xl rounded-2xl border border-[#C9A227]/30 bg-[#4A1B26]/60 p-6 space-y-3 backdrop-blur-xs">
          {config.familySignatures.map((sig, idx) => (
            <p
              key={idx}
              className={`font-body text-sm sm:text-base ${
                idx === 0 ? 'font-script text-2xl text-[#C9A227]' : 'text-[#FDF6ED]/90'
              }`}
            >
              {sig}
            </p>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onSendLove}
            className="flex items-center gap-2 rounded-full bg-[#C9A227] text-[#4A1B26] px-6 py-3 font-body font-bold text-sm hover:bg-[#E5C258] transition-all shadow-md"
          >
            <Heart className="h-4 w-4 fill-[#4A1B26]" />
            <span>Send Love to Lola</span>
          </button>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-body font-semibold text-xs uppercase tracking-wider text-white hover:bg-white/10 transition-all"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Copyright & Date */}
        <div className="pt-8 border-t border-[#C9A227]/20 text-xs font-body text-[#FDF6ED]/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{config.lolaName}'s Golden {config.age}th Celebration • {config.birthDate}</span>
          <span>Built with love by her family ❤️</span>
        </div>
      </div>
    </footer>
  );
};
