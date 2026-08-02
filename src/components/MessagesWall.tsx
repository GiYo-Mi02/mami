import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GuestbookMessage } from '../types';
import { MessageSquare, Plus, Heart, Sparkles, Pin } from 'lucide-react';

interface MessagesWallProps {
  messages: GuestbookMessage[];
  onAddMessage: (msg: GuestbookMessage) => void;
}

export const MessagesWall: React.FC<MessagesWallProps> = ({ messages, onAddMessage }) => {
  const [showModal, setShowModal] = useState(false);
  const [author, setAuthor] = useState('');
  const [relationship, setRelationship] = useState('');
  const [message, setMessage] = useState('');
  const [noteColor, setNoteColor] = useState<'cream' | 'blush' | 'sage' | 'gold'>('gold');
  const [sticker, setSticker] = useState('🎂');

  const colorStyles = {
    cream: 'bg-[#FDF6ED] border-[#C9A227]/40 text-[#6B2737]',
    blush: 'bg-[#E8B4B8]/30 border-[#E8B4B8] text-[#4A1B26]',
    sage: 'bg-[#A8B89F]/30 border-[#A8B89F] text-[#2D3E28]',
    gold: 'bg-[#E5C258]/30 border-[#C9A227] text-[#4A1B26]',
  };

  const stickers = ['👑', '🌸', '💖', '✨', '🌷', '🎁', '🍰', '🎈', '🕊️', '💐'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newMsg: GuestbookMessage = {
      id: `msg-${Date.now()}`,
      author: author.trim(),
      relationship: relationship.trim() || 'Family & Friend',
      message: message.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      color: noteColor,
      sticker: sticker,
    };

    onAddMessage(newMsg);
    setAuthor('');
    setRelationship('');
    setMessage('');
    setShowModal(false);
  };

  return (
    <section id="messages" className="relative py-20 px-4 bg-[#f2e3c6] corkboard-pattern shadow-inner border-y border-[#C9A227]/30">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#6B2737] text-white px-4 py-1 text-sm font-semibold shadow-md">
            <MessageSquare className="h-4 w-4 text-[#C9A227]" />
            <span>Pinned with Love</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B2737]">
            Family Messages & Wishes
          </h2>
          <p className="font-body text-[#6B2737]/90 max-w-xl mx-auto text-base sm:text-lg">
            Heartfelt notes from children, grandchildren, relatives, and lifelong friends pinned to Lola's golden wall of love.
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E5C258] px-6 py-3 font-body text-sm font-bold text-[#4A1B26] shadow-lg hover:shadow-xl hover:scale-105 transition-all mt-4"
          >
            <Plus className="h-5 w-5" />
            <span>Pin Your Wish for Lola</span>
          </button>
        </div>

        {/* Guestbook Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {messages.map((item, idx) => {
            const rot = (idx % 5 - 2) * 2; // subtle random pin tilt (-4 to +4 deg)
            const colorClass = colorStyles[item.color || 'gold'];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, rotate: rot - 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: rot }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.1 }}
                className={`relative rounded-2xl p-6 shadow-md border hover:shadow-xl hover:scale-103 transition-all duration-300 font-body ${colorClass}`}
              >
                {/* Pushpin */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="h-5 w-5 rounded-full bg-rose-600 shadow-md border-2 border-white flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-rose-200" />
                  </div>
                </div>

                {/* Sticker Emoji */}
                {item.sticker && (
                  <div className="absolute top-3 right-3 text-2xl select-none">
                    {item.sticker}
                  </div>
                )}

                {/* Content */}
                <div className="space-y-3 pt-2">
                  <p className="font-script text-xl sm:text-2xl leading-relaxed text-[#6B2737] font-semibold">
                    "{item.message}"
                  </p>

                  <div className="pt-3 border-t border-[#6B2737]/10 flex flex-col">
                    <span className="font-serif-heading text-base font-bold text-[#6B2737]">
                      {item.author}
                    </span>
                    <div className="flex items-center justify-between text-xs text-[#6B2737]/70 font-semibold mt-0.5">
                      <span>{item.relationship}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Add Message Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#FDF6ED] p-6 sm:p-8 shadow-2xl border border-[#C9A227]/40">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-[#6B2737] hover:text-[#C9A227] text-xl font-bold"
            >
              ✕
            </button>

            <h3 className="font-serif-heading text-2xl font-bold text-[#6B2737] mb-4">
              Pin Your Wish for Lola
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Marco & Sofia"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-body text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">Relationship to Lola</label>
                <input
                  type="text"
                  placeholder="e.g. Granddaughter, Family Friend, Niece"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-body text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">Your Message / Wish *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write your heartfelt message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-script text-xl text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
                />
              </div>

              {/* Sticker Selector */}
              <div>
                <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">Select Sticker</label>
                <div className="flex gap-2 overflow-x-auto py-1">
                  {stickers.map((stk) => (
                    <button
                      key={stk}
                      type="button"
                      onClick={() => setSticker(stk)}
                      className={`text-2xl p-1.5 rounded-lg border ${
                        sticker === stk ? 'bg-[#C9A227]/30 border-[#C9A227]' : 'border-transparent'
                      }`}
                    >
                      {stk}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full px-5 py-2 text-sm font-semibold text-[#6B2737] hover:bg-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#6B2737] text-white px-6 py-2 text-sm font-semibold hover:bg-[#C9A227] transition-colors"
                >
                  Pin Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
