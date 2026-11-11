import React, { useState } from 'react';
import { Camera, Image as ImageIcon, MapPin, Maximize2 } from 'lucide-react';
import { PhotoItem, PhotoGroup } from '../types';
import { PhotoModal } from './PhotoModal';

export interface PhotosProps {
  photos: PhotoItem[];
}

export const Photos: React.FC<PhotosProps> = ({ photos }) => {
  const [activeGroup, setActiveGroup] = useState<PhotoGroup | 'all'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const categories: { key: PhotoGroup | 'all'; label: string }[] = [
    { key: 'all', label: 'All Photos' },
    { key: 'myself', label: 'Myself' },
    { key: 'family', label: 'My Family' },
    { key: 'friends', label: 'My Friends' },
    { key: 'daily', label: 'My Daily Life' },
  ];

  const filteredPhotos =
    activeGroup === 'all'
      ? photos
      : photos.filter((photo) => photo.group === activeGroup);

  return (
    <section id="photos" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-rose-700 uppercase">
            <Camera className="h-3.5 w-3.5" />
            <span>Memories & Moments</span>
          </div>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Photo Gallery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-stone-600">
            A visual diary categorized into four special chapters of my life: myself, my beloved family, cherished friends, and everyday joys in Vietnam.
          </p>
        </div>

        {/* Filter Pills / Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = activeGroup === cat.key;
            const count =
              cat.key === 'all'
                ? photos.length
                : photos.filter((p) => p.group === cat.key).length;

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveGroup(cat.key)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-rose-300 hover:text-stone-900'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/25 text-white'
                      : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-stone-900/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {photo.groupLabel}
                  </span>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-stone-800 opacity-0 shadow backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:bg-white hover:scale-110">
                  <Maximize2 className="h-4 w-4" />
                </div>

                {/* Floating caption on hover inside image */}
                <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="line-clamp-1 text-sm font-semibold text-white">
                    {photo.title}
                  </p>
                  {photo.location && (
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-stone-300">
                      <MapPin className="h-3 w-3 text-rose-400" />
                      {photo.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Card Body */}
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-rose-600 transition-colors">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 p-12 text-center">
            <ImageIcon className="h-12 w-12 text-stone-400" />
            <h3 className="mt-3 text-lg font-semibold text-stone-800">No photos in this group yet</h3>
            <p className="mt-1 text-sm text-stone-500">Check back soon for new uploads!</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <PhotoModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </section>
  );
};
