import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  const audioElemRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const timeoutIdRef = useRef<number | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;

    if (isPlaying) {
      startMusic();
    } else {
      stopMusic();
    }

    return () => {
      stopMusic();
    };
  }, [isPlaying]);

  const stopMusic = () => {
    // Stop HTML Audio Element
    if (audioElemRef.current) {
      try {
        audioElemRef.current.pause();
        audioElemRef.current.currentTime = 0;
      } catch {}
      audioElemRef.current = null;
    }

    // Stop Web Audio Synthesizer fallback
    if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {}
      audioCtxRef.current = null;
    }
  };

  const startMusic = () => {
    stopMusic();

    // Try HTML audio element first with happybirthday.mp3 or birthday-theme.mp3
    const audio = new Audio('/audio/happybirthday.mp3');
    audio.loop = true;
    audioElemRef.current = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback to birthday-theme.mp3
        const fallbackAudio = new Audio('/audio/birthday-theme.mp3');
        fallbackAudio.loop = true;
        audioElemRef.current = fallbackAudio;

        const fbPromise = fallbackAudio.play();
        if (fbPromise !== undefined) {
          fbPromise.catch(() => {
            // Final fallback to Web Audio API synthesizer
            if (isPlayingRef.current) {
              startSynthesizedMusic();
            }
          });
        }
      });
    }
  };

  const startSynthesizedMusic = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Happy Birthday Melody in C Major
      const melody = [
        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 293.66, dur: 0.7 },
        { note: 261.63, dur: 0.7 },  { note: 349.23, dur: 0.7 },  { note: 329.63, dur: 1.2 },

        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 293.66, dur: 0.7 },
        { note: 261.63, dur: 0.7 },  { note: 392.00, dur: 0.7 },  { note: 349.23, dur: 1.2 },

        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 523.25, dur: 0.7 },
        { note: 440.00, dur: 0.7 },  { note: 349.23, dur: 0.7 },  { note: 329.63, dur: 0.7 },
        { note: 293.66, dur: 0.9 },

        { note: 466.16, dur: 0.35 }, { note: 466.16, dur: 0.35 }, { note: 440.00, dur: 0.7 },
        { note: 349.23, dur: 0.7 },  { note: 392.00, dur: 0.7 },  { note: 349.23, dur: 1.4 },
      ];

      let noteIdx = 0;

      const playNextNote = () => {
        if (!isPlayingRef.current || !audioCtxRef.current) return;

        const { note, dur } = melody[noteIdx];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur + 0.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + dur + 0.25);

        noteIdx = (noteIdx + 1) % melody.length;
        timeoutIdRef.current = window.setTimeout(playNextNote, (dur + 0.1) * 1000);
      };

      playNextNote();
    } catch {
      // Graceful fallback
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      <button
        onClick={onToggle}
        className={`group flex items-center gap-2.5 rounded-full px-4 py-3 shadow-xl transition-all duration-300 backdrop-blur-md ${
          isPlaying
            ? 'bg-[#C9A227] text-white border-2 border-amber-300 animate-pulse-glow ring-2 ring-amber-400/30'
            : 'bg-[#FDF6ED]/95 text-[#6B2737] border-2 border-[#C9A227]/40 hover:border-[#C9A227]'
        }`}
      >
        <Music className={`h-5 w-5 ${isPlaying ? 'animate-bounce' : ''}`} />
        <span className="font-serif-heading text-xs font-bold tracking-wider uppercase hidden sm:inline">
          {isPlaying ? 'Birthday Melody Playing' : 'Play Background Music'}
        </span>
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-amber-100" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#6B2737]/60" />
        )}
      </button>
    </div>
  );
};
