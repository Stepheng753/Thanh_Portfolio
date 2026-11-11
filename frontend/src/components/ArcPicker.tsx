import React from 'react';
import { motion } from 'motion/react';

export interface ArcPickerOption {
  id: string;
  country: string;
  cities: string[];
}

interface ArcPickerProps {
  options: ArcPickerOption[];
  activeId: string;
  onSelect: (id: string) => void;
  onHover?: (id: string) => void;
  className?: string;
}

export const ArcPicker: React.FC<ArcPickerProps> = ({
  options,
  activeId,
  onSelect,
  onHover,
  className = '',
}) => {
  return (
    <div className={`relative flex flex-col justify-center items-center select-none py-4 ${className}`}>
      {/* Decorative subtle arc line */}
      <div className="absolute left-6 top-6 bottom-6 w-24 border-r-2 border-dashed border-indigo-200/50 rounded-r-full pointer-events-none hidden sm:block" />

      {/* Country List in a curved rhythm */}
      <div className="flex flex-col gap-2.5 sm:gap-3 w-full max-w-[280px] z-10">
        {options.map((option, index) => {
          const isActive = option.id === activeId;
          // Organic curved offset
          const midIndex = (options.length - 1) / 2;
          const curveOffset = Math.cos(((index - midIndex) / midIndex) * (Math.PI / 3)) * 16;

          return (
            <motion.button
              key={option.id}
              onClick={() => onSelect(option.id)}
              onMouseEnter={() => onHover?.(option.id)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              style={{
                transform: `translateX(${curveOffset}px)`,
              }}
              className={`group relative text-left px-5 py-3 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                isActive
                  ? 'bg-white shadow-xl shadow-indigo-500/10 border-indigo-300 ring-2 ring-indigo-400/30'
                  : 'bg-white/70 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
              }`}
            >
              {/* Country Name & City Highlights */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  {isActive ? (
                    <span className="font-bold text-base sm:text-lg text-indigo-900 tracking-tight flex items-center gap-1">
                      <span className="text-indigo-500 text-sm font-mono font-semibold">[</span>
                      {option.country}
                      <span className="text-indigo-500 text-sm font-mono font-semibold">]</span>
                    </span>
                  ) : (
                    <span className="font-medium text-base text-slate-700 group-hover:text-slate-900">
                      {option.country}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 font-normal truncate max-w-[170px] mt-0.5">
                  {option.cities.slice(0, 2).join(' • ')}
                </p>
              </div>

              {/* Status pulse indicator */}
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-indigo-600 ring-4 ring-indigo-100 scale-125'
                    : 'bg-slate-300 group-hover:bg-slate-400'
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-500 font-medium tracking-wide mt-4 text-center">
        Hover or tap to spin globe
      </p>
    </div>
  );
};

export default ArcPicker;
