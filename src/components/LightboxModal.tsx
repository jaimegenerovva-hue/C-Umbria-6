import React, { useEffect } from 'react';
import { GalleryImage } from '../types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxModalProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  image,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    if (image) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <div
      id="lightbox-backdrop"
      className="fixed inset-0 z-50 bg-[#1C1917]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="lightbox-container"
        className="relative max-w-5xl w-full max-h-[92vh] flex flex-col md:flex-row bg-[#FAF8F5] border border-[#C5A059]/40 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="lightbox-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-[#1C1917] bg-[#F3ECE2] hover:bg-[#C5A059] hover:text-white p-2 border border-[#C5A059]/40 transition-colors"
          aria-label="Cerrar vista"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Prev & Next Controls on Mobile/Desktop */}
        <button
          id="lightbox-prev-btn"
          onClick={onPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 text-[#1C1917] bg-[#FAF8F5]/90 hover:bg-[#C5A059] hover:text-white p-3 border border-[#C5A059]/40 transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          id="lightbox-next-btn"
          onClick={onNext}
          className="absolute right-3 md:right-[340px] top-1/2 -translate-y-1/2 z-20 text-[#1C1917] bg-[#FAF8F5]/90 hover:bg-[#C5A059] hover:text-white p-3 border border-[#C5A059]/40 transition-colors"
          aria-label="Siguiente"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Left/Center: Vertical Image Container */}
        <div className="flex-1 bg-[#1C1917] flex items-center justify-center p-4 min-h-[350px] md:min-h-[550px] overflow-hidden">
          <img
            src={image.src}
            alt={image.title}
            referrerPolicy="no-referrer"
            className="max-h-[80vh] w-auto object-contain rounded-xs border border-[#C5A059]/30 shadow-lg"
          />
        </div>

        {/* Right Sidebar: Editorial Text Details */}
        <div className="w-full md:w-[320px] bg-[#FAF8F5] p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#E3CD9E]/40">
          <div className="space-y-4">
            {image.tag && (
              <span className="inline-block text-[10px] tracking-[0.25em] text-[#C5A059] uppercase border-b border-[#C5A059]/40 pb-1 font-medium">
                {image.tag}
              </span>
            )}
            <h3 className="font-serif-display text-2xl text-[#1C1917]">
              {image.title}
            </h3>
            <p className="text-xs uppercase tracking-widest text-[#C5A059]">
              {image.subtitle}
            </p>
            <p className="text-xs text-[#44403C] leading-relaxed pt-2">
              {image.description}
            </p>
          </div>

          <div className="pt-6 border-t border-[#E3CD9E]/30 space-y-3">
            {typeof currentIndex === 'number' && typeof totalCount === 'number' && (
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A059]">
                Foto {currentIndex + 1} de {totalCount}
              </p>
            )}
            <p className="text-[10px] uppercase tracking-widest text-[#A39B8E]">
              Formato Vertical Original · Villa Villares Altos
            </p>
            <button
              onClick={onClose}
              className="w-full py-2.5 text-xs uppercase tracking-widest text-[#1C1917] border border-[#C5A059] hover:bg-[#C5A059] hover:text-white transition-colors"
            >
              Cerrar Galería
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
