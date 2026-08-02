import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { PhotoItem } from '../types';
import { Image, Search, ChevronLeft, ChevronRight, X, MapPin } from 'lucide-react';

interface PhotoGalleryProps {
  photos: PhotoItem[];
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Memories', count: photos.length },
    { id: 'early', label: 'Early Years', count: photos.filter(p => p.category === 'early').length },
    { id: 'family', label: 'Family & Home', count: photos.filter(p => p.category === 'family').length },
    { id: 'travel', label: 'Travel & Adventure', count: photos.filter(p => p.category === 'travel').length },
    { id: 'grandkids', label: 'Grandkids', count: photos.filter(p => p.category === 'grandkids').length },
    { id: 'golden', label: 'Golden Days', count: photos.filter(p => p.category === 'golden').length },
  ];

  // Filtered photos
  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => {
      const matchesCategory = activeCategory === 'all' || photo.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        photo.title.toLowerCase().includes(q) ||
        (photo.caption && photo.caption.toLowerCase().includes(q)) ||
        (photo.location && photo.location.toLowerCase().includes(q)) ||
        (photo.year && photo.year.includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [photos, activeCategory, searchQuery]);

  // Lightbox handlers
  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredPhotos.length - 1 : lightboxIndex - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredPhotos.length - 1 ? 0 : lightboxIndex + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'Escape') setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="relative py-20 px-4 bg-white/60">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8B4B8]/30 px-4 py-1 text-sm font-semibold text-[#6B2737] border border-[#E8B4B8]/50">
            <Image className="h-4 w-4 text-[#C9A227]" />
            <span>Over 100+ Precious Moments</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B2737]">
            Photo Gallery & Albums
          </h2>
          <p className="font-body text-[#6B2737]/80 max-w-xl mx-auto text-base sm:text-lg">
            Browse through decades of smiles, family trips, celebrations, and quiet everyday blessings.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-4">
          {/* Search Input */}
          <div className="mx-auto max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C9A227]" />
            <input
              type="text"
              placeholder="Search by title, year, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-[#C9A227]/30 bg-white pl-10 pr-4 py-2.5 text-sm font-body text-[#6B2737] placeholder-[#6B2737]/50 shadow-xs focus:border-[#C9A227] focus:outline-hidden"
            />
          </div>

          {/* Album Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all shadow-xs ${
                  activeCategory === cat.id
                    ? 'bg-[#6B2737] text-white shadow-md'
                    : 'bg-[#FDF6ED] text-[#6B2737] border border-[#C9A227]/30 hover:border-[#C9A227]'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid (Masonry Columns) */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-16 bg-[#FDF6ED]/50 rounded-2xl border border-dashed border-[#C9A227]/40">
            <p className="font-serif-heading text-lg text-[#6B2737]">No photos found matching your search.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-3 text-sm font-semibold text-[#C9A227] underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-[#FDF6ED] border border-[#C9A227]/20 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-108 transition-transform duration-500"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6B2737]/80 via-[#6B2737]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  {photo.year && <span className="text-xs font-semibold text-[#C9A227]">{photo.year}</span>}
                  <h4 className="font-serif-heading text-sm font-bold truncate">{photo.title}</h4>
                  {photo.caption && <p className="text-xs text-white/80 line-clamp-2">{photo.caption}</p>}
                </div>

                {/* Year tag badge if present */}
                {photo.year && (
                  <div className="absolute top-2 right-2 bg-black/40 text-white backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-semibold">
                    {photo.year}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md outline-hidden animate-fadeIn"
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          {/* Photo Content Card */}
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center p-2">
            <img
              src={currentPhoto.url}
              alt={currentPhoto.title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/20"
            />

            {/* Photo Details Banner */}
            <div className="mt-4 w-full max-w-2xl rounded-2xl bg-[#FDF6ED] p-4 text-[#6B2737] shadow-lg space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {currentPhoto.year && (
                    <span className="bg-[#6B2737] text-white px-2.5 py-0.5 rounded-full text-xs font-bold font-serif-heading">
                      {currentPhoto.year}
                    </span>
                  )}
                  {currentPhoto.location && (
                    <span className="flex items-center gap-1 text-xs text-[#C9A227] font-semibold">
                      <MapPin className="h-3.5 w-3.5" />
                      {currentPhoto.location}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#6B2737]/60 font-semibold">
                  Photo {lightboxIndex + 1} of {filteredPhotos.length}
                </span>
              </div>

              <h3 className="font-serif-heading text-lg font-bold">{currentPhoto.title}</h3>
              {currentPhoto.caption && <p className="font-body text-sm text-[#6B2737]/80">{currentPhoto.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
