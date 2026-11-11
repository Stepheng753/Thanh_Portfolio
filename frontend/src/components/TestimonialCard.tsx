import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialItem } from '../types';

export interface TestimonialCardProps {
  item: TestimonialItem;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ item }) => {
  return (
    <article className="flex w-full flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#fdfaf8] p-5 sm:p-6 text-[#111111] shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl">
      <div>
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111111]/10 bg-white font-mono text-xs font-bold text-[#111111]"
              aria-hidden="true"
            >
              {item.avatarInitials}
            </div>
            <div className="min-w-0">
              <h4 className="truncate font-serif text-base font-bold tracking-tight text-[#111111]">
                {item.name}
              </h4>
              <p className="truncate text-xs text-[#111111]/60 font-normal">{item.role}</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-[#111111]/10 bg-white px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#111111]">
            {item.tag}
          </span>
        </div>

        <p className="font-sans italic text-sm sm:text-base leading-relaxed text-[#111111]/90 font-normal">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#111111]/10">
        <div className="flex items-center gap-1 text-[#ef6f8e]" aria-label={`${item.rating ?? 5} out of 5 stars`}>
          {Array.from({ length: item.rating ?? 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current text-[#ef6f8e]" />
          ))}
        </div>
        <span className="utility-label text-[#111111]/50">Verified Learner</span>
      </div>
    </article>
  );
};

export default TestimonialCard;
