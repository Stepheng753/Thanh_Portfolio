import React, { useEffect } from 'react';
import type { MasonryItem } from '../types';

interface PhotoZoomModalProps {
  photo: MasonryItem | null;
  onClose: () => void;
}

export const PhotoZoomModal: React.FC<PhotoZoomModalProps> = ({ photo, onClose }) => {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title || 'Enlarged photo preview'}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] bg-[#fcf4f6] rounded-3xl overflow-hidden border border-[#111111]/10 flex flex-col md:flex-row shadow-2xl transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#111111] hover:bg-[#ef6f8e] text-white flex items-center justify-center transition-colors duration-300 cursor-pointer shadow-sm"
          aria-label="Close zoom modal"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Zoomed Image */}
        <div className="md:w-3/5 bg-[#fcf4f6] relative flex items-center justify-center overflow-hidden min-h-[300px] md:min-h-[500px] border-r border-[#111111]/10">
          <img
            src={photo.img}
            alt={photo.title || 'Travel Photo'}
            className="w-full h-full object-cover max-h-[75vh]"
          />
        </div>

        {/* Details Panel */}
        <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-[#fcf4f6]">
          <div>
            {photo.countryName && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full utility-label bg-white text-[#111111] border border-[#111111]/10 mb-4 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#ef6f8e]" />
                {photo.countryName}
              </div>
            )}

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] mb-3">
              {photo.title || 'Travel Moment'}
            </h3>

            {photo.location && (
              <p className="flex items-center gap-1.5 utility-label text-[#737373] mb-4">
                <svg className="w-3.5 h-3.5 text-[#ef6f8e] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {photo.location}
              </p>
            )}

            {photo.caption && (
              <p className="italic text-sm text-[#111111]/70 leading-relaxed bg-white p-4 rounded-xl border border-[#111111]/5 font-medium">
                "{photo.caption}"
              </p>
            )}
          </div>

          <div className="pt-6 border-t border-[#111111]/10 flex items-center justify-between utility-label text-[#737373]">
            <span>ESC to close</span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full utility-label text-white bg-[#111111] hover:bg-[#ef6f8e] hover:text-[#111111] transition-all duration-500 cursor-pointer shadow-xs"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoZoomModal;
