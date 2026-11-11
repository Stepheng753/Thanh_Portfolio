import React from 'react';
import { MapPin, Calendar, Maximize2, Heart } from 'lucide-react';
import { FamilyPhotoItem } from '../types';

export interface FamilyPhotoCardProps {
  photo: FamilyPhotoItem;
  onSelect: (photo: FamilyPhotoItem) => void;
}

export const FamilyPhotoCard: React.FC<FamilyPhotoCardProps> = ({ photo, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(photo)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#f2b5c4]/40 bg-[#fdf4f7] shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl"
    >
      {/* Photo Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#fae8ee] rounded-t-2xl">
        <img
          src={photo.imageUrl}
          alt={photo.title}
          loading="lazy"
          className="h-full w-full object-cover scale-100 group-hover:scale-108 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />

        {/* Muted Pastel Pink Wash before hover */}
        <div className="absolute inset-0 bg-[#f4acb7]/30 mix-blend-color pointer-events-none transition-opacity duration-700 ease-out group-hover:opacity-0" />
        <div className="absolute inset-0 bg-[#f7cad0]/20 mix-blend-multiply pointer-events-none transition-opacity duration-700 ease-out group-hover:opacity-0" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-xs px-3.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#111111] border border-[#111111]/10 shadow-xs">
            <Heart className="h-3.5 w-3.5 text-[#ef6f8e] fill-[#ef6f8e]" />
            <span>{photo.categoryLabel}</span>
          </span>
        </div>

        {/* Enlarge Hint on Hover */}
        <div className="absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] hover:bg-[#ef6f8e] text-white opacity-0 transition-all duration-500 group-hover:opacity-100 shadow-xs">
          <Maximize2 className="h-3.5 w-3.5" />
        </div>

        {/* Bottom meta over hover overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-white/90 backdrop-blur-xs border-t border-[#111111]/5 flex items-center justify-between text-xs sm:text-sm font-bold tracking-normal text-[#111111]">
          {photo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[#ef6f8e]" />
              <span>{photo.location}</span>
            </span>
          )}
          {photo.date && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#737373]" />
              <span>{photo.date}</span>
            </span>
          )}
        </div>
      </div>

      {/* Caption & Title */}
      <div className="flex flex-1 flex-col justify-between p-5 bg-[#fdf4f7] rounded-b-2xl">
        <div>
          <h4 className="font-serif font-bold text-lg tracking-tight text-[#111111] group-hover:text-[#ef6f8e] transition-colors duration-500">
            {photo.title}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-[#111111]/70 font-normal font-sans">
            {photo.caption}
          </p>
        </div>
      </div>
    </article>
  );
};

export default FamilyPhotoCard;
