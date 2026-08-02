import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Mic, MicOff, RefreshCw, Volume2, Flame, Award } from 'lucide-react';
import { CelebrationConfig } from '../types';

interface InteractiveCakeProps {
  config: CelebrationConfig;
  onSendLove: () => void;
}

export const InteractiveCake: React.FC<InteractiveCakeProps> = ({ config, onSendLove }) => {
  // 8 candles representing 8 decades (or 80 years)
  const TOTAL_CANDLES = 8;
  const [candles, setCandles] = useState<boolean[]>(Array(TOTAL_CANDLES).fill(true));
  const [celebrated, setCelebrated] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [micVolume, setMicVolume] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Remaining lit candle count
  const litCount = candles.filter((lit) => lit).length;

  // Sound synthesis for Happy Birthday chime
  const playBirthdayChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      
      // Play a lovely pentatonic chime arpeggio: C5, E5, G5, A5, C6
      const notes = [523.25, 659.25, 783.99, 880.00, 1046.50, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        const startTime = ctx.currentTime + idx * 0.12;
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + 1.3);
      });
    } catch {
      // Audio fallback
    }
  };

  // Blow single candle out
  const blowCandle = (index: number) => {
    if (!candles[index]) return;

    const next = [...candles];
    next[index] = false;
    setCandles(next);

    // If this was the last candle
    if (next.every((c) => !c)) {
      triggerCelebration();
    }
  };

  // Blow all candles out
  const blowAllCandles = () => {
    setCandles(Array(TOTAL_CANDLES).fill(false));
    triggerCelebration();
  };

  // Reset candles
  const resetCandles = () => {
    setCandles(Array(TOTAL_CANDLES).fill(true));
    setCelebrated(false);
  };

  // Grand celebration trigger
  const triggerCelebration = () => {
    setCelebrated(true);
    playBirthdayChime();
    onSendLove();

    // Canvas Confetti Burst
    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#C9A227', '#E8B4B8', '#6B2737', '#FDF6ED', '#A8B89F']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#C9A227', '#E8B4B8', '#6B2737', '#FDF6ED', '#A8B89F']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  // Web Audio API Mic Blow detection
  const toggleMic = async () => {
    if (isMicActive) {
      stopMic();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      micStreamRef.current = stream;
      
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setIsMicActive(true);

      const checkAudioLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setMicVolume(Math.min(100, Math.round((average / 128) * 100)));

        // Blow threshold (if user blows into mic)
        if (average > 35 && litCount > 0) {
          // Blow out candles sequentially as user blows
          setCandles((prevCandles) => {
            const litIndices = prevCandles
              .map((lit, idx) => (lit ? idx : -1))
              .filter((idx) => idx !== -1);
            if (litIndices.length > 0) {
              const targetIdx = litIndices[Math.floor(Math.random() * litIndices.length)];
              const next = [...prevCandles];
              next[targetIdx] = false;
              if (next.every((c) => !c)) {
                triggerCelebration();
              }
              return next;
            }
            return prevCandles;
          });
        }

        animFrameRef.current = requestAnimationFrame(checkAudioLevel);
      };

      checkAudioLevel();
    } catch {
      alert("Microphone permission was denied or is unavailable on this device. You can tap the candles directly!");
      stopMic();
    }
  };

  const stopMic = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsMicActive(false);
    setMicVolume(0);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  return (
    <section id="cake" className="relative py-20 px-4 bg-gradient-to-b from-[#FDF6ED] via-[#FFFDF9] to-[#FDF6ED]">
      <div className="mx-auto max-w-4xl text-center space-y-8">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8B4B8]/20 px-4 py-1 text-sm font-semibold text-[#6B2737] border border-[#E8B4B8]/40">
            <Flame className="h-4 w-4 text-[#C9A227]" />
            <span>Interactive Tradition</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B2737]">
            Blow Out Lola's Birthday Candles
          </h2>
          <p className="font-body text-[#6B2737]/80 max-w-xl mx-auto text-base sm:text-lg">
            Tap on each candle flame or use your microphone to blow them out and make a golden birthday wish for {config.lolaName}!
          </p>
        </div>

        {/* Interactive Candle Status Banner */}
        <div className="inline-flex items-center gap-3 rounded-full bg-[#6B2737] text-white px-6 py-2.5 shadow-md">
          <Sparkles className="h-5 w-5 text-[#C9A227]" />
          <span className="font-serif-heading font-semibold text-sm sm:text-base">
            {litCount > 0
              ? `${litCount} candle${litCount > 1 ? 's' : ''} left to blow!`
              : "🎉 All candles blown out! Happy Birthday Lola!"}
          </span>
        </div>

        {/* Cake Container */}
        <div className="relative mx-auto max-w-lg p-6 sm:p-10 rounded-3xl bg-white/80 shadow-xl border border-[#C9A227]/20 backdrop-blur-sm">
          {/* Confetti & Fireworks overlay if celebrated */}
          {celebrated && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#C9A227] text-white font-script text-2xl px-6 py-2 rounded-full shadow-lg border-2 border-white z-20"
            >
              🎉 Golden Wish Granted! 🎉
            </motion.div>
          )}

          {/* SVG Illustrated Birthday Cake */}
          <div className="relative mx-auto w-full max-w-md flex flex-col items-center">
            {/* Candles Row */}
            <div className="relative z-10 flex justify-center items-end space-x-2 sm:space-x-3 h-24 mb-[-8px]">
              {candles.map((isLit, idx) => (
                <div
                  key={idx}
                  onClick={() => blowCandle(idx)}
                  className="group relative flex flex-col items-center cursor-pointer select-none transition-transform hover:scale-110"
                  title={isLit ? "Click to blow candle" : "Blown out!"}
                >
                  {/* Candle Flame */}
                  <div className="h-10 w-6 flex items-center justify-center">
                    <AnimatePresence>
                      {isLit ? (
                        <motion.div
                          key="flame"
                          initial={{ scale: 0.2, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0, y: -15 }}
                          className="relative flex flex-col items-center"
                        >
                          <div className="h-7 w-4 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white animate-flame shadow-lg" />
                          <div className="absolute top-1 h-3 w-2 rounded-full bg-white/80 blur-[1px]" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="smoke"
                          initial={{ opacity: 1, y: 0 }}
                          animate={{ opacity: 0, y: -20, scale: 1.5 }}
                          transition={{ duration: 1 }}
                          className="text-stone-400 font-bold text-xs"
                        >
                          💨
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Candle Wick */}
                  <div className="h-2 w-0.5 bg-stone-700" />

                  {/* Candle Body */}
                  <div
                    className={`h-12 w-3.5 rounded-t-sm shadow-xs border border-white/40 ${
                      idx % 2 === 0
                        ? 'bg-gradient-to-b from-[#E8B4B8] to-[#C9A227]'
                        : 'bg-gradient-to-b from-[#C9A227] to-[#6B2737]'
                    }`}
                  >
                    <div className="mt-2 h-0.5 w-full bg-white/60" />
                    <div className="mt-2 h-0.5 w-full bg-white/60" />
                  </div>
                </div>
              ))}
            </div>

            {/* SVG Illustrated Birthday Cake */}
            <svg viewBox="0 0 320 230" className="w-full h-auto drop-shadow-xl">
              <defs>
                <linearGradient id="cakeCreamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="100%" stopColor="#F7EBE8" />
                </linearGradient>
                <linearGradient id="cakeRoseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F5D0D6" />
                  <stop offset="100%" stopColor="#E8B4B8" />
                </linearGradient>
                <linearGradient id="cakeGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5D77F" />
                  <stop offset="50%" stopColor="#C9A227" />
                  <stop offset="100%" stopColor="#A38118" />
                </linearGradient>
                <linearGradient id="cakeWineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8C3449" />
                  <stop offset="100%" stopColor="#5A1E2B" />
                </linearGradient>
                <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E2D4C3" />
                  <stop offset="30%" stopColor="#FFFDF9" />
                  <stop offset="70%" stopColor="#E8D9C5" />
                  <stop offset="100%" stopColor="#D4C2AB" />
                </linearGradient>
                <filter id="cakeShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="5" stdDeviation="6" floodOpacity="0.18" />
                </filter>
              </defs>

              {/* Pedestal Stand Base */}
              <ellipse cx="160" cy="215" rx="100" ry="10" fill="#C9A227" opacity="0.3" />
              <path d="M 125 210 L 135 185 L 185 185 L 195 210 Z" fill="url(#cakeGoldGrad)" />
              <ellipse cx="160" cy="185" rx="135" ry="12" fill="url(#pedestalGrad)" stroke="#C9A227" strokeWidth="1.5" />
              <ellipse cx="160" cy="183" rx="130" ry="10" fill="#FFFDF9" opacity="0.8" />

              {/* Tier 3 (Bottom Tier - Burgundy & Gold) */}
              <path d="M 40 125 L 40 170 A 120 18 0 0 0 280 170 L 280 125 Z" fill="url(#cakeWineGrad)" />
              <ellipse cx="160" cy="125" rx="120" ry="18" fill="#752737" stroke="#C9A227" strokeWidth="1" />

              {/* Decorative Gold Lace/Band on Bottom Tier */}
              <path d="M 40 150 Q 160 178 280 150 L 280 162 Q 160 190 40 162 Z" fill="url(#cakeGoldGrad)" opacity="0.9" />
              <text x="160" y="158" textAnchor="middle" fill="#FFFDF9" fontFamily="serif" fontSize="13" fontWeight="bold" letterSpacing="0.5">
                {config.lolaName}'s {config.age}th Jubilee
              </text>

              {/* Tier 2 (Middle Tier - Soft Rose Pink) */}
              <path d="M 70 75 L 70 115 A 90 14 0 0 0 250 115 L 250 75 Z" fill="url(#cakeRoseGrad)" />
              <ellipse cx="160" cy="75" rx="90" ry="14" fill="#F0C2C8" stroke="#C9A227" strokeWidth="1" />

              {/* Elegant White Frosting Drips on Tier 2 */}
              <path d="M 70 75 Q 85 92 100 78 Q 115 95 130 78 Q 145 96 160 79 Q 175 96 190 78 Q 205 94 220 78 Q 235 92 250 75 L 250 70 L 70 70 Z" fill="#FFFDF9" opacity="0.95" />

              {/* Decorative Sugar Pearls on Tier 2 */}
              <circle cx="95" cy="113" r="3.5" fill="url(#cakeGoldGrad)" />
              <circle cx="127" cy="117" r="3.5" fill="url(#cakeGoldGrad)" />
              <circle cx="160" cy="118" r="4" fill="url(#cakeGoldGrad)" />
              <circle cx="193" cy="117" r="3.5" fill="url(#cakeGoldGrad)" />
              <circle cx="225" cy="113" r="3.5" fill="url(#cakeGoldGrad)" />

              {/* Tier 1 (Top Tier - Cream Vanilla) */}
              <path d="M 100 30 L 100 65 A 60 10 0 0 0 220 65 L 220 30 Z" fill="url(#cakeCreamGrad)" stroke="#E8B4B8" strokeWidth="0.5" />
              <ellipse cx="160" cy="30" rx="60" ry="10" fill="#FFFDF9" stroke="#C9A227" strokeWidth="1.5" />

              {/* Frosting Swirls & Drips on Top Tier */}
              <path d="M 100 30 Q 115 44 130 32 Q 145 46 160 33 Q 175 45 190 32 Q 205 44 220 30 L 220 26 L 100 26 Z" fill="#FFFDF9" opacity="0.9" />

              {/* Decorative Sugar Roses on Top Tier Rim */}
              <g transform="translate(108, 28)">
                <circle cx="0" cy="0" r="5" fill="#8C3449" />
                <circle cx="-1" cy="-1" r="3" fill="#E8B4B8" />
              </g>
              <g transform="translate(160, 24)">
                <circle cx="0" cy="0" r="6.5" fill="#C9A227" />
                <circle cx="-1" cy="-1" r="4" fill="#FFFDF9" />
              </g>
              <g transform="translate(212, 28)">
                <circle cx="0" cy="0" r="5" fill="#8C3449" />
                <circle cx="-1" cy="-1" r="3" fill="#E8B4B8" />
              </g>
            </svg>
          </div>

          {/* Cake Control Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {/* Mic Blow Toggle Button */}
            <button
              onClick={toggleMic}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all shadow-xs ${
                isMicActive
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-[#FDF6ED] text-[#6B2737] border border-[#C9A227]/40 hover:border-[#C9A227]'
              }`}
            >
              {isMicActive ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              <span>{isMicActive ? `Mic Active (Vol: ${micVolume}%)` : "Blow with Mic"}</span>
            </button>

            {/* Blow All Button */}
            {litCount > 0 && (
              <button
                onClick={blowAllCandles}
                className="flex items-center gap-2 rounded-full bg-[#6B2737] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#4A1B26] transition-all shadow-md"
              >
                <Sparkles className="h-4 w-4 text-[#C9A227]" />
                <span>Blow All Candles</span>
              </button>
            )}

            {/* Relight Candles Button */}
            <button
              onClick={resetCandles}
              className="flex items-center gap-1.5 rounded-full border border-[#6B2737]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#6B2737] hover:bg-[#FDF6ED] transition-all"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Relight Candles</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
