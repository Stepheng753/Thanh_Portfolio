import React, { useState } from 'react';
import { Compass, Heart, Globe, Users } from 'lucide-react';
import {
  TravelDestination,
  FamilyPhotoItem,
  PhotoItem,
} from '../types';
import {
  FAMILY_PHOTOS,
} from '../data/portfolioData';
import { TravelArcSection } from './TravelArcSection';
import { FamilyPhotoCard } from './FamilyPhotoCard';
import { PhotoModal } from './PhotoModal';

export interface LifeOutsideProps {
  destinations?: TravelDestination[];
  familyPhotos?: FamilyPhotoItem[];
}

export const LifeOutside: React.FC<LifeOutsideProps> = ({
  familyPhotos = FAMILY_PHOTOS,
}) => {
  const [familyFilter, setFamilyFilter] = useState<'all' | 'husband' | 'big_family'>('all');
  const [selectedFamilyPhoto, setSelectedFamilyPhoto] = useState<FamilyPhotoItem | null>(null);

  const filteredFamilyPhotos =
    familyFilter === 'all'
      ? familyPhotos
      : familyPhotos.filter((p) => p.category === familyFilter);

  const modalPhoto: PhotoItem | null = selectedFamilyPhoto
    ? {
      id: selectedFamilyPhoto.id,
      title: selectedFamilyPhoto.title,
      caption: selectedFamilyPhoto.caption,
      group: 'family',
      groupLabel: selectedFamilyPhoto.categoryLabel,
      imageUrl: selectedFamilyPhoto.imageUrl,
      location: selectedFamilyPhoto.location,
    }
    : null;

  return (
    <section id="life-outside" className="relative scroll-mt-20 py-20 lg:py-28 bg-[#fcf4f6] border-y border-[#111111]/10">
      <div className="mx-auto max-w-6xl px-6 space-y-24">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="utility-label text-[#ef6f8e]">
              03 &bull; Personal Journey
            </span>
          </div>

          <h2 className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-[#111111] mt-2">
            My Life Outside the Classroom
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#111111]/75 font-normal leading-relaxed">
            Beyond teaching English and Vietnamese, here are the adventures, loved ones, and creative stories that fill my heart.
          </p>

          {/* Quick jump navigation chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#places-visited"
              className="inline-flex items-center gap-2 rounded-full border border-[#111111]/10 bg-white px-4 py-2 utility-label text-[#111111] transition-all duration-500 hover:border-[#ef6f8e] hover:text-[#ef6f8e] shadow-xs"
            >
              <Globe className="h-3.5 w-3.5 text-[#ef6f8e]" />
              <span>1. Where Have I Visited?</span>
            </a>

            <a
              href="#my-family"
              className="inline-flex items-center gap-2 rounded-full border border-[#111111]/10 bg-white px-4 py-2 utility-label text-[#111111] transition-all duration-500 hover:border-[#ef6f8e] hover:text-[#ef6f8e] shadow-xs"
            >
              <Users className="h-3.5 w-3.5 text-[#ef6f8e]" />
              <span>2. Family and Friends</span>
            </a>
          </div>
        </div>

        {/* 1. Part 1: Where Have I Visited? */}
        <div id="places-visited" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111111]/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <Compass className="h-3.5 w-3.5 text-[#ef6f8e]" />
                <span className="utility-label text-[#111111]/75">Part 1 &bull; Travel Highlights</span>
              </div>
              <h3 className="editorial-heading text-3xl sm:text-4xl text-[#111111]">
                Where Have I Visited?
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#111111]/75 max-w-md font-normal leading-relaxed">
              Treasured memories and cultural discoveries across South Korea, Singapore, Thailand, Cambodia, and my homeland Vietnam.
            </p>
          </div>

          <TravelArcSection />
        </div>

        {/* 2. Part 2: Family and Friends */}
        <div id="my-family" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111111]/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <Heart className="h-3.5 w-3.5 fill-[#ef6f8e] text-[#ef6f8e]" />
                <span className="utility-label text-[#111111]/75">Part 2 &bull; Memories</span>
              </div>
              <h3 className="editorial-heading text-3xl sm:text-4xl text-[#111111]">
                Family and Friends
              </h3>
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFamilyFilter('all')}
                className={`rounded-full px-4 py-1.5 utility-label transition-all duration-500 cursor-pointer ${familyFilter === 'all'
                    ? 'bg-[#111111] text-[#F7F7F4] border border-[#111111] shadow-xs'
                    : 'bg-white text-[#111111] border border-[#111111]/10 hover:border-[#ef6f8e] hover:text-[#ef6f8e]'
                  }`}
              >
                All Photos
              </button>

              <button
                type="button"
                onClick={() => setFamilyFilter('husband')}
                className={`rounded-full px-4 py-1.5 utility-label transition-all duration-500 cursor-pointer ${familyFilter === 'husband'
                    ? 'bg-[#111111] text-[#F7F7F4] border border-[#111111] shadow-xs'
                    : 'bg-white text-[#111111] border border-[#111111]/10 hover:border-[#ef6f8e] hover:text-[#ef6f8e]'
                  }`}
              >
                Me &amp; Husband
              </button>

              <button
                type="button"
                onClick={() => setFamilyFilter('big_family')}
                className={`rounded-full px-4 py-1.5 utility-label transition-all duration-500 cursor-pointer ${familyFilter === 'big_family'
                    ? 'bg-[#111111] text-[#F7F7F4] border border-[#111111] shadow-xs'
                    : 'bg-white text-[#111111] border border-[#111111]/10 hover:border-[#ef6f8e] hover:text-[#ef6f8e]'
                  }`}
              >
                Family &amp; Friends
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFamilyPhotos.map((photo) => (
              <FamilyPhotoCard
                key={photo.id}
                photo={photo}
                onSelect={(p) => setSelectedFamilyPhoto(p)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Family Photos */}
      <PhotoModal photo={modalPhoto} onClose={() => setSelectedFamilyPhoto(null)} />
    </section>
  );
};

export default LifeOutside;
