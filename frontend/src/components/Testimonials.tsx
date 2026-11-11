import React from 'react';
import { Award } from 'lucide-react';
import { TestimonialItem } from '../types';
import { TESTIMONIALS_ROW_1, TESTIMONIALS_ROW_2 } from '../data/portfolioData';
import { TestimonialCard } from './TestimonialCard';

export interface TestimonialsProps {
  title?: string;
  subtitle?: string;
  row1?: TestimonialItem[];
  row2?: TestimonialItem[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  title = 'What My Students Say',
  subtitle = 'Real experiences and heartfelt feedback from my English and Vietnamese learners of all ages.',
  row1 = TESTIMONIALS_ROW_1,
  row2 = TESTIMONIALS_ROW_2,
}) => {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-16 py-20 lg:py-28 bg-[#fcf4f6] border-y border-[#111111]/10"
    >
      <style>{`
        @keyframes scroll-vertical {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -50%, 0); }
        }
        .marquee-track-vertical-1 {
          animation: scroll-vertical 32s linear infinite;
        }
        .marquee-track-vertical-2 {
          animation: scroll-vertical 38s linear infinite;
        }
        .marquee-container-vertical:hover .marquee-track-vertical-1,
        .marquee-container-vertical:hover .marquee-track-vertical-2 {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-vertical-wrapper {
            display: none !important;
          }
          .reduced-motion-vertical-grid {
            display: grid !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading and Description (Sticky on Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="utility-label text-[#ef6f8e]">Student Reflections</span>
            </div>

            <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-[#111111]">
              {title}
            </h2>

            <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed font-normal">
              {subtitle}
            </p>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-[#111111]/10 flex items-center gap-8">
              <div>
                <div className="flex items-center gap-1.5 text-3xl font-bold font-serif text-[#111111]">
                  <span>5.0</span>
                  <span className="text-[#ef6f8e]">★</span>
                </div>
                <p className="utility-label text-[#737373] mt-1">Average Rating</p>
              </div>

              <div className="h-8 w-px bg-[#111111]/15" aria-hidden="true" />

              <div>
                <div className="flex items-center gap-1.5 text-3xl font-bold font-serif text-[#111111]">
                  <Award className="h-5 w-5 text-[#ef6f8e]" />
                  <span>100%</span>
                </div>
                <p className="utility-label text-[#737373] mt-1">Dedicated Support</p>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Testimonials Feed */}
          <div className="lg:col-span-7">
            {/* Animated Vertical Stream */}
            <div className="marquee-vertical-wrapper relative h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]">
              <div className="marquee-container-vertical grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Column 1: Testimonials list */}
                <div className="flex flex-col gap-4 marquee-track-vertical-1 [will-change:transform]">
                  {row1.map((item) => (
                    <TestimonialCard key={`c1-${item.id}`} item={item} />
                  ))}
                  {/* Duplicate set for seamless continuous loop */}
                  {row1.map((item) => (
                    <div key={`c1-dup-${item.id}`} aria-hidden="true">
                      <TestimonialCard item={item} />
                    </div>
                  ))}
                </div>

                {/* Column 2: Testimonials list */}
                <div className="hidden sm:flex flex-col gap-4 marquee-track-vertical-2 [will-change:transform]">
                  {row2.map((item) => (
                    <TestimonialCard key={`c2-${item.id}`} item={item} />
                  ))}
                  {/* Duplicate set for seamless continuous loop */}
                  {row2.map((item) => (
                    <div key={`c2-dup-${item.id}`} aria-hidden="true">
                      <TestimonialCard item={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Accessible Fallback for prefers-reduced-motion */}
            <div className="reduced-motion-vertical-grid hidden grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-1">
              {[...row1, ...row2].map((item) => (
                <TestimonialCard key={`static-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
