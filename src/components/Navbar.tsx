import React, { useState, useEffect } from 'react';
import { Heart, Volume2, VolumeX, Sparkles, Menu, X, Edit3 } from 'lucide-react';
import { CelebrationConfig } from '../types';

interface NavbarProps {
  config: CelebrationConfig;
  onSendLove: () => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onOpenEditModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  onSendLove,
  isPlayingMusic,
  onToggleMusic,
  onOpenEditModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Interactive Cake', href: '#cake' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Family Messages', href: '#messages' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FDF6ED]/90 backdrop-blur-md shadow-sm py-3 border-b border-[#C9A227]/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram / Brand */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B2737] text-[#FDF6ED] font-script text-xl shadow-md group-hover:bg-[#C9A227] transition-colors">
            {config.lolaName.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="font-serif-heading text-lg font-bold text-[#6B2737] tracking-wide leading-tight">
              {config.lolaName}
            </span>
            <span className="font-script text-xs text-[#C9A227]">
              {config.age}th Birthday
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#6B2737]/80 hover:text-[#C9A227] transition-colors font-body relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C9A227] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Customize Details Button */}
          <button
            onClick={onOpenEditModal}
            title="Edit Lola's Name / Details"
            className="flex items-center gap-1.5 rounded-full border border-[#C9A227]/40 bg-[#FDF6ED]/80 px-3 py-1.5 text-xs font-semibold text-[#6B2737] hover:border-[#C9A227] hover:bg-[#E8B4B8]/20 transition-all shadow-xs"
          >
            <Edit3 className="h-3.5 w-3.5 text-[#C9A227]" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          {/* Send Love Button */}
          <button
            onClick={onSendLove}
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6B2737] to-[#8C3449] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <Heart className="h-4 w-4 fill-rose-300 text-rose-200 animate-pulse" />
            <span>Send Love</span>
          </button>

          {/* Music Toggle */}
          <button
            onClick={onToggleMusic}
            title={isPlayingMusic ? 'Mute Music' : 'Play Birthday Song'}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all shadow-xs ${
              isPlayingMusic
                ? 'bg-[#C9A227] text-white border-[#C9A227] animate-pulse-glow'
                : 'bg-white/80 text-[#6B2737] border-[#C9A227]/40 hover:border-[#C9A227]'
            }`}
          >
            {isPlayingMusic ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A227]/30 text-[#6B2737]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#C9A227]/20 bg-[#FDF6ED] px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#6B2737] hover:text-[#C9A227] py-2 border-b border-[#C9A227]/10"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
