"use client";

import * as React from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/utils";

export interface CardItem {
  id: string | number;
  number?: string;
  title: string;
  description: string;
  imgSrc: string;
  icon: React.ReactNode;
  linkHref?: string;
  category?: string;
  subtitle?: string;
  badge?: string;
  highlight?: string;
  period?: string;
  theme?: {
    bg?: string;
    border?: string;
    borderActive?: string;
    glow?: string;
    badgeBg?: string;
    badgeText?: string;
    iconBg?: string;
    iconText?: string;
    accent?: string;
    numberColor?: string;
  };
}

export interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
}

export const ExpandingCards = React.forwardRef<
  HTMLUListElement,
  ExpandingCardsProps
>(({ className, items, defaultActiveIndex = 0, ...props }, ref) => {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(
    defaultActiveIndex,
  );

  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};

    if (isDesktop) {
      // 4fr for active card provides great reading space without being overly tall or wide
      const columns = items
        .map((_, index) => (index === activeIndex ? "4fr" : "1fr"))
        .join(" ");
      return { gridTemplateColumns: columns };
    } else {
      const rows = items
        .map((_, index) => (index === activeIndex ? "4.5fr" : "1fr"))
        .join(" ");
      return { gridTemplateRows: rows };
    }
  }, [activeIndex, items.length, isDesktop]);

  const handleInteraction = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <ul
      className={cn(
        "grid w-full max-w-5xl gap-2.5",
        // Kept compact so the cards aren't overly large
        "h-[520px] md:h-[400px]",
        "transition-[grid-template-columns,grid-template-rows] duration-500 ease-out select-none",
        className,
      )}
      style={{
        ...gridStyle,
        ...(isDesktop
          ? { gridTemplateRows: "1fr" }
          : { gridTemplateColumns: "1fr" }),
      }}
      ref={ref}
      {...props}
    >
      {items.map((item, index) => {
        const isActive = activeIndex === index;

        const borderClass = isActive
          ? "border-[#111111] ring-2 ring-[#ef6f8e]/40 shadow-xl"
          : "border-[#111111]/10 hover:border-[#ef6f8e]/60 shadow-xs";

        const itemNumber = item.number ?? String(index + 1);

        return (
          <li
            key={item.id}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-2xl border text-card-foreground transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "md:min-w-[70px] min-h-0 min-w-0 outline-none",
              isActive
                ? "bg-[#111111] text-[#F7F7F4]"
                : "bg-[#fcf4f6] text-[#111111] hover:bg-white",
              borderClass,
              "focus-visible:outline-1 focus-visible:outline-[#111111]",
            )}
            onMouseEnter={() => handleInteraction(index)}
            onFocus={() => handleInteraction(index)}
            onClick={() => handleInteraction(index)}
            tabIndex={0}
            data-active={isActive}
          >
            {/* Background Image with grayscale to color transition */}
            <img
              src={item.imgSrc}
              alt={item.title}
              draggable={false}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isActive
                  ? "scale-100 opacity-25 grayscale-0 brightness-75"
                  : "scale-105 opacity-15 grayscale group-hover:scale-108 group-hover:grayscale-0 group-hover:opacity-30",
              )}
            />

            {/* Giant Sticky Number (1, 2, etc.) */}
            <div
              className={cn(
                "pointer-events-none absolute select-none font-bold tracking-tighter transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] font-serif",
                "left-2 sm:left-3 md:left-4 -bottom-3 z-10",
                "text-[150px] sm:text-[190px] md:text-[230px] leading-[0.72] tabular-nums",
                isActive
                  ? "text-[#ef6f8e]/35 opacity-40 scale-100"
                  : "text-[#111111]/10 group-hover:text-[#111111]/20 scale-100",
              )}
              aria-hidden="true"
            >
              {itemNumber}
            </div>

            {/* Inactive Vertical Title & Icon on Desktop */}
            <div
              className={cn(
                "hidden md:flex absolute inset-0 flex-col items-center justify-between pt-6 pb-28 px-2 pointer-events-none transition-opacity duration-300 z-20",
                isActive ? "opacity-0" : "opacity-100",
              )}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/10 bg-white/80 text-[#111111]">
                {item.icon}
              </div>

              <div className="flex-1 flex items-center justify-center my-auto">
                <h3 className="origin-center -rotate-90 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#111111] whitespace-nowrap">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Inactive Header Row on Mobile */}
            <div
              className={cn(
                "flex md:hidden absolute inset-0 items-center justify-between px-4 py-2 pointer-events-none transition-opacity duration-300 z-20",
                isActive ? "opacity-0" : "opacity-100",
              )}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#111111]/10 bg-white/80 text-[#111111]">
                  {item.icon}
                </div>
                <span className="font-serif text-sm font-bold text-[#111111] truncate max-w-[200px]">
                  {item.title}
                </span>
              </div>
              {item.period && (
                <span className="utility-label text-[#737373]">
                  {item.period}
                </span>
              )}
            </div>

            {/* Active Card Body Content */}
            <article
              className={cn(
                "absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-7 transition-all duration-300",
                isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
              )}
            >
              {/* Top Header: Category, Subtitle & Badge */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                      {item.icon}
                    </div>
                    <div>
                      {item.category && (
                        <span className="utility-label text-[#ef6f8e]">
                          {item.category}
                        </span>
                      )}
                      {item.subtitle && (
                        <div className="font-serif italic text-xs text-white/90 mt-0.5">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                  </div>

                  {item.badge && (
                    <span className="rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-[0.3em] uppercase border border-white/20 bg-white/10 text-white">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Title & Highlight */}
                <div className="mt-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#F7F7F4]">
                    {item.title}
                  </h3>

                  {item.highlight && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#ef6f8e]/40 bg-[#ef6f8e]/15 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.25em] text-[#ef6f8e]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#ef6f8e]" />
                      <span>{item.highlight}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/85 line-clamp-4 md:line-clamp-none font-normal font-sans">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Footer: Date / Period */}
              {item.period && (
                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 utility-label text-white/70">
                  <Calendar className="h-3 w-3 text-[#ef6f8e]" />
                  <span>{item.period}</span>
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
});

ExpandingCards.displayName = "ExpandingCards";

export default ExpandingCards;
