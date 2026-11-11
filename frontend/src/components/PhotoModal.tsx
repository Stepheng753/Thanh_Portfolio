import React, { useEffect } from 'react';
import { X, MapPin } from 'lucide-react';
import { PhotoItem } from '../types';

export interface PhotoModalProps {
  photo: PhotoItem | null;
  onClose: () => void;
}

export const PhotoModal: React.FC<PhotoModalProps> = ({ photo, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (photo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-photo-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#fcf4f6] text-[#111111] shadow-2xl border border-[#111111]/10 transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enlarged photo"
          className="absolute top-4 right-4 z-10 rounded-full bg-[#111111] hover:bg-[#ef6f8e] p-2 text-white transition-colors cursor-pointer shadow-sm"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Box */}
        <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden bg-[#fcf4f6] border-b border-[#111111]/10">
          <img
            src={photo.imageUrl}
            alt={photo.title}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Caption & Metadata Box */}
        <div className="flex flex-col gap-2 p-6 sm:p-7 bg-[#F7F7F4]">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-block rounded-full bg-[#F1F1ED] border border-[#111111]/10 px-3 py-1 utility-label text-[#111111]">
              {photo.groupLabel}
            </span>
            {photo.location && (
              <span className="flex items-center gap-1 utility-label text-[#737373]">
                <MapPin className="h-3 w-3 text-[#ef6f8e]" />
                <span>{photo.location}</span>
              </span>
            )}
          </div>

          <h3 id="modal-photo-title" className="font-serif font-bold text-2xl text-[#111111] mt-1">
            {photo.title}
          </h3>

          <p className="text-sm leading-relaxed text-[#111111]/70 font-normal font-sans">
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PhotoModal;
