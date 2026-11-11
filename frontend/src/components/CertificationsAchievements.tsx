import React from 'react';
import { Award } from 'lucide-react';
import { OrbitSpotlightGallery, OrbitSpotlightItem } from './ui/orbit-spotlight-gallery';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const CertificationsAchievements: React.FC = () => {
  const items: OrbitSpotlightItem[] = ACHIEVEMENTS_DATA.map((item) => ({
    src: item.src,
    title: item.title,
    meta: item.meta,
    description: item.description,
  }));

  return (
    <section id="certifications" className="relative scroll-mt-20 bg-[#F3D6DC] py-20 lg:py-28 border-y border-[#111111]/10">
      <div className="mx-auto max-w-5xl px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Award className="h-4 w-4 text-[#ef6f8e]" />
            <span className="utility-label text-[#ef6f8e]">
              02 &bull; Credentials &amp; Honors
            </span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-[#111111] mt-2">
            Certifications &amp; Achievements
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#111111]/75 font-normal leading-relaxed">
            Professional qualifications, language proficiency milestones, and teaching excellence awards.
          </p>
        </div>

        {/* Orbit Spotlight Gallery */}
        <div className="shadow-lg rounded-3xl overflow-hidden border border-[#111111]/10">
          <OrbitSpotlightGallery
            items={items}
            title="Certifications & Achievements"
            autoplay={true}
            orbitSeconds={32}
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default CertificationsAchievements;

