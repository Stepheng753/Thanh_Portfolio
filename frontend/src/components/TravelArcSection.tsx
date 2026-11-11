import React, { useState } from 'react';
import { TRAVEL_DESTINATIONS } from '../data/portfolioData';
import type { MasonryItem } from '../types';
import { GlobePolaroids } from './GlobePolaroids';
import { MasonryGallery } from './MasonryGallery';
import { PhotoZoomModal } from './PhotoZoomModal';

export const TravelArcSection: React.FC = () => {
  const [activeCountryId, setActiveCountryId] = useState<string>('vietnam');
  const [selectedPhoto, setSelectedPhoto] = useState<MasonryItem | null>(null);

  const activeDestination =
    TRAVEL_DESTINATIONS.find((d) => d.id === activeCountryId) || TRAVEL_DESTINATIONS[0];

  return (
    <div className="relative w-full bg-[#fdf9fa] rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#111111]/10 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#111111]/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
      {/* Section Subheading Banner */}
      <div className="pb-6 mb-8 border-b border-[#111111]/10">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="utility-label text-[#111111]/75">Interactive Globe &amp; Gallery</span>
        </div>
        <h3 className="editorial-heading text-2xl sm:text-3xl text-[#111111]">
          5 Countries &amp; Cherished Memories
        </h3>
      </div>

      {/* 2-Column Exploratory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Globe with On-Earth Country Names (5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center h-full">
          <GlobePolaroids
            activeCountryId={activeCountryId}
            onSelectCountry={(id) => setActiveCountryId(id)}
            className="w-full"
          />

          {/* Quick country jump chips below globe */}
          <div className="mt-6 flex flex-wrap justify-center items-center gap-2 max-w-sm">
            {TRAVEL_DESTINATIONS.map((d) => {
              const isActive = d.id === activeCountryId;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveCountryId(d.id)}
                  onMouseEnter={() => setActiveCountryId(d.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold tracking-normal transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#F7F7F4] border border-[#111111] shadow-xs'
                      : 'bg-white text-[#111111] hover:border-[#ef6f8e] hover:text-[#ef6f8e] border border-[#111111]/10 shadow-xs'
                  }`}
                >
                  {d.country}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: GSAP Masonry Photo Showcase (7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Active Destination Header Card */}
          <div className="bg-white rounded-2xl p-6 border border-[#111111]/10 shadow-xs mb-5 transition-all duration-500">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div>
                <h4 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight text-[#111111]">
                  {activeDestination.country}
                </h4>
                <p className="utility-label text-[#ef6f8e] mt-1">
                  {activeDestination.highlight}
                </p>
              </div>
              <span className="utility-label text-[#111111] bg-[#fcf4f6] px-3 py-1 rounded-full border border-[#111111]/10">
                {activeDestination.photos.length} Photos
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#111111]/70 leading-relaxed mb-4 font-normal">
              {activeDestination.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {activeDestination.cities.map((city) => (
                <span
                  key={city}
                  className="px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium tracking-[0.2em] text-[#111111] bg-white border border-[#111111]/10"
                >
                  📍 {city}
                </span>
              ))}
            </div>
          </div>

          {/* GSAP-Powered Masonry Photo Gallery */}
          <div className="relative min-h-[380px]">
            <MasonryGallery
              key={activeCountryId}
              items={activeDestination.photos}
              animateFrom="bottom"
              blurToFocus={true}
              stagger={0.06}
              scaleOnHover={true}
              hoverScale={0.96}
              colorShiftOnHover={true}
              onItemClick={(item) => setSelectedPhoto(item)}
            />
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      <PhotoZoomModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default TravelArcSection;
