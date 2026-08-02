import React from 'react';
import { motion } from 'motion/react';

interface FloatingHeartsProps {
  active: boolean;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ active }) => {
  if (!active) return null;

  const heartCount = 20;
  const hearts = Array.from({ length: heartCount }, (_, i) => ({
    id: i,
    left: Math.random() * 90 + 5, // 5% to 95%
    size: Math.random() * 24 + 18,
    delay: Math.random() * 0.8,
    duration: Math.random() * 2 + 2.5,
    symbol: ['❤️', '💖', '💕', '✨', '🌸', '👑', '🎂'][i % 7],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            opacity: 0,
            y: '100vh',
            x: `${h.left}vw`,
            scale: 0.5,
            rotate: 0,
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: '-10vh',
            x: `${h.left + (Math.random() * 10 - 5)}vw`,
            scale: [0.5, 1.2, 1, 0.8],
            rotate: [0, 15, -15, 10],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            ease: 'easeOut',
          }}
          style={{ fontSize: `${h.size}px` }}
          className="absolute select-none drop-shadow-md"
        >
          {h.symbol}
        </motion.div>
      ))}
    </div>
  );
};
