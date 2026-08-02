import React, { useState } from 'react';
import { CelebrationConfig } from '../types';
import { initialConfig } from '../data/celebrationData';
import { Settings, Sparkles, Check, X } from 'lucide-react';

interface EditDetailsModalProps {
  config: CelebrationConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newConfig: CelebrationConfig) => void;
}

export const EditDetailsModal: React.FC<EditDetailsModalProps> = ({
  config,
  isOpen,
  onClose,
  onSave,
}) => {
  const [lolaName, setLolaName] = useState(config.lolaName);
  const [age, setAge] = useState(config.age.toString());
  const [birthDate, setBirthDate] = useState(config.birthDate);
  const [heroQuote, setHeroQuote] = useState(config.heroQuote);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...config,
      lolaName: lolaName.trim() || initialConfig.lolaName,
      age: parseInt(age, 10) || initialConfig.age,
      birthDate: birthDate.trim() || initialConfig.birthDate,
      heroQuote: heroQuote.trim() || config.heroQuote,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FDF6ED] p-6 sm:p-8 shadow-2xl border border-[#C9A227]/40 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6B2737] hover:text-[#C9A227] text-xl font-bold"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 mb-4 text-[#6B2737]">
          <Settings className="h-5 w-5 text-[#C9A227]" />
          <h3 className="font-serif-heading text-2xl font-bold">
            Personalize Celebration Details
          </h3>
        </div>

        <p className="font-body text-xs text-[#6B2737]/70 mb-6">
          Customize Lola's name, age, and birthday date to fit your family celebration!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">
              Grandmother's Name *
            </label>
            <input
              type="text"
              required
              value={lolaName}
              onChange={(e) => setLolaName(e.target.value)}
              className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-script text-2xl text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
              placeholder="e.g. Lola Elena, Lola Rosa"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">
                Age Turning *
              </label>
              <input
                type="number"
                required
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-body text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">
                Birthday Date *
              </label>
              <input
                type="text"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-body text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
                placeholder="e.g. October 24, 1946"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6B2737] uppercase mb-1">
              Dedicated Love Quote
            </label>
            <textarea
              rows={3}
              value={heroQuote}
              onChange={(e) => setHeroQuote(e.target.value)}
              className="w-full rounded-xl border border-[#C9A227]/30 bg-white p-3 text-sm font-body text-[#6B2737] focus:border-[#C9A227] focus:outline-hidden"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2 text-sm font-semibold text-[#6B2737] hover:bg-stone-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-full bg-[#6B2737] text-white px-6 py-2 text-sm font-semibold hover:bg-[#C9A227] transition-colors"
            >
              <Check className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
