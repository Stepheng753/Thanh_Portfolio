import React from 'react';
import { MapPin, Compass } from 'lucide-react';
import { TravelDestination } from '../types';

export interface TravelDestinationCardProps {
  destination: TravelDestination;
}

export const TravelDestinationCard: React.FC<TravelDestinationCardProps> = ({ destination }) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-xl">
      {/* Visual Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={destination.image}
          alt={`Travel in ${destination.country}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-stone-900/10 to-transparent" />

        {/* Flag & Country Badge */}
        <div className="absolute bottom-3.5 left-4 flex items-center gap-2">
          <span className="flex h-8 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-stone-900 shadow-sm backdrop-blur-sm">
            <span className="text-base" role="img" aria-label={destination.country}>
              {destination.flag}
            </span>
            <span>{destination.country}</span>
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
            <Compass className="h-3.5 w-3.5" />
            <span>{destination.highlight}</span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
            {destination.description}
          </p>
        </div>

        {/* Cities / Landmarks Tags */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-3 border-t border-stone-100">
          <MapPin className="h-3.5 w-3.5 text-stone-400 shrink-0" />
          {destination.cities.map((city) => (
            <span
              key={city}
              className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
