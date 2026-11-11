import React from 'react';
import { Calendar, Baby, GraduationCap, Heart, Plane, Milestone } from 'lucide-react';
import { TimelineMilestone } from '../types';

export interface TimelineProps {
  milestones: TimelineMilestone[];
}

export const Timeline: React.FC<TimelineProps> = ({ milestones }) => {
  const getIcon = (type: TimelineMilestone['icon']) => {
    switch (type) {
      case 'birth':
        return <Baby className="h-4 w-4" />;
      case 'education':
        return <GraduationCap className="h-4 w-4" />;
      case 'marriage':
        return <Heart className="h-4 w-4" />;
      case 'journey':
        return <Plane className="h-4 w-4" />;
      default:
        return <Milestone className="h-4 w-4" />;
    }
  };

  return (
    <section id="timeline" className="relative scroll-mt-20 bg-[#F3D6DC] py-20 lg:py-28 border-y border-[#111111]/10">
      <div className="mx-auto max-w-4xl px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="utility-label text-[#ef6f8e]">
              02 &bull; Life Chapters
            </span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-[#111111] mt-2">
            My Life Timeline
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#111111]/75 font-normal leading-relaxed">
            From growing up in Vietnam to graduating from HUFLIT, celebrating marriage, and setting off on our next chapter.
          </p>
        </div>

        {/* Timeline Track */}
        <div className="relative mt-16 sm:mt-20">
          {/* Vertical progress rail in dusty pink */}
          <div className="absolute top-0 bottom-0 left-6 w-[2px] bg-[#ef6f8e]/40 md:left-1/2 md:-ml-[1px]" />

          {/* Milestone Items */}
          <div className="space-y-12">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Circle Node in dusty pink */}
                  <div className="absolute left-6 -ml-2.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#ef6f8e] shadow-md md:left-1/2 md:-ml-2.5 z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-125">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#F3D6DC]" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-14 md:ml-0 md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="group rounded-2xl border border-[#111111]/10 bg-[#fcf4f6] p-6 sm:p-7 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl">
                      {/* Top Header: Badge & Year */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] uppercase bg-white border border-[#111111]/10 text-[#111111]">
                          <span className="text-[#ef6f8e]">{getIcon(item.icon)}</span>
                          <span>{item.badge}</span>
                        </span>

                        <span className="utility-label text-[#737373]">
                          {item.year}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="mt-3.5 text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#111111] group-hover:text-[#ef6f8e] transition-colors duration-500">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="mt-1 font-serif italic text-sm text-[#ef6f8e]/90">
                          {item.subtitle}
                        </p>
                      )}

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-[#111111]/75 font-normal font-sans">
                        {item.description}
                      </p>

                      {/* Date details */}
                      <div className="mt-4 flex items-center gap-2 pt-3 border-t border-[#111111]/10 utility-label text-[#ef6f8e]">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
