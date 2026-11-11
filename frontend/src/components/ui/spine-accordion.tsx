"use client";

// A shelf of work you open one piece at a time.
//
// Closed, every project is a spine: a hairline column with its name set
// bottom-to-top along the edge, the way a title runs down the side of a book on
// a shelf. Point at one and it unfurls - the spine slides open into a framed
// picture and the art fades up inside it while everything else closes back to a
// hairline.
//
// The whole layout is one animated length: flex-basis. A closed panel asks for
// one spine's thickness, the open one asks for the entire shelf, and flex
// settles the overshoot by shrinking everybody in proportion.
import * as React from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/utils";

export interface SpineAccordionItem {
  /** Project name, set along the spine. Also names the panel for a11y. */
  title: string;
  /** Art revealed when the panel opens. Any src an <img> takes. */
  image: string;
  /** Sits at the far end of the spine, e.g. a year range. @default undefined */
  meta?: string;
  /** Optional category name (e.g. Education, Teaching Experience) */
  category?: string;
  /** Role or program subtitle */
  subtitle?: string;
  /** Pill badge text */
  badge?: string;
  /** Key achievement or classification */
  highlight?: string;
  /** Detailed description */
  description?: string;
  /** Lucide or custom icon component */
  icon?: React.ComponentType<{ className?: string }>;
  /** Theme borders and glowing neon accents */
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
  };
  /** Optional custom React node overlay */
  content?: React.ReactNode;
}

export interface SpineAccordionProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children" | "onChange"
> {
  /** Pieces, in shelf order. */
  items: SpineAccordionItem[];
  /** Open panel when controlled. Leave unset for internal state. @default undefined */
  index?: number;
  /** Open panel on mount when uncontrolled. @default 0 */
  defaultIndex?: number;
  /** Fires on every change, from pointer, tap or keyboard focus. @default undefined */
  onIndexChange?: (index: number) => void;
  /**
   * Thickness of a closed spine - its width in a row, its height in a stack.
   * Any CSS length; also sets the gutter the open panel's art is inset by.
   * @default "4.5rem"
   */
  spine?: string;
}

export function SpineAccordion({
  items,
  index,
  defaultIndex = 0,
  onIndexChange,
  spine = "4.5rem",
  className,
  ...props
}: SpineAccordionProps) {
  const [internal, setInternal] = React.useState(defaultIndex);
  const open = index ?? internal;

  const select = React.useCallback(
    (next: number) => {
      if (index === undefined) setInternal(next);
      onIndexChange?.(next);
    },
    [index, onIndexChange],
  );

  return (
    <section
      className={cn(
        "@container relative w-full select-none",
        className,
      )}
      style={{ "--spine": spine } as React.CSSProperties}
      {...props}
    >
      <div className="flex w-full flex-col gap-3.5 @3xl:flex-row @3xl:gap-3.5 @3xl:min-h-[520px] items-stretch">
        {items.map((item, i) => {
          const isOpen = i === open;
          const Icon = item.icon;
          const theme = item.theme;

          const borderClass = isOpen
            ? (theme?.borderActive ?? "border-rose-500/60 ring-2 ring-rose-500/15")
            : (theme?.border ?? "border-stone-200/80 hover:border-stone-300");

          const glowColor = theme?.glow ?? "via-rose-500";

          return (
            <button
              key={item.title}
              type="button"
              aria-expanded={isOpen}
              onClick={() => select(i)}
              onFocus={() => select(i)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") select(i);
              }}
              style={{ flexBasis: isOpen ? "100%" : "var(--spine)" }}
              className={cn(
                "group relative min-w-[var(--spine)] shrink cursor-pointer overflow-hidden rounded-3xl border text-left outline-none backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen
                  ? "min-h-[460px] @3xl:min-h-0 bg-stone-900 shadow-xl"
                  : "min-h-[var(--spine)] bg-white/75 hover:bg-white/90 shadow-sm",
                borderClass,
                "focus-visible:outline-rose-600 focus-visible:-outline-offset-2 focus-visible:outline-2",
                "motion-reduce:transition-none",
              )}
            >
              {/* Top neon glow gradient line */}
              <span
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 h-px w-3/4 mx-auto bg-gradient-to-r from-transparent to-transparent transition-opacity duration-500 ease-in-out z-20",
                  glowColor,
                  isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                )}
              />
              {/* Bottom neon glow gradient line */}
              <span
                className={cn(
                  "pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent to-transparent transition-opacity duration-500 ease-in-out z-20",
                  glowColor,
                  isOpen ? "opacity-90" : "opacity-25 group-hover:opacity-75",
                )}
              />

              {/* Background Art Revealed on Open */}
              <div
                className={cn(
                  "absolute inset-0 block overflow-hidden transition-opacity duration-700 motion-reduce:transition-none",
                  isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
                )}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="size-full object-cover brightness-[0.85] contrast-[1.05] transition-transform duration-1000 group-hover:scale-105"
                />
                {/* Deep gradient vignette for contrast and legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/65 to-stone-950/40" />
              </div>

              {/* Collapsed Spine Tab (Visible when panel is closed) */}
              <div
                className={cn(
                  "absolute inset-0 flex transition-opacity duration-500",
                  isOpen ? "opacity-0 pointer-events-none" : "opacity-100",
                )}
              >
                {/* Mobile closed row layout */}
                <div className="flex h-full w-full items-center justify-between px-5 py-3.5 @3xl:hidden">
                  <div className="flex items-center gap-3">
                    {Icon && (
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                          theme?.iconBg ?? "bg-rose-500/10",
                          theme?.iconText ?? "text-rose-600",
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      {item.category && (
                        <span className="block text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
                          {item.category}
                        </span>
                      )}
                      <span className="truncate text-sm font-bold text-stone-800">
                        {item.title}
                      </span>
                    </div>
                  </div>
                  {item.meta && (
                    <span className="shrink-0 text-xs font-medium text-stone-500 tabular-nums">
                      {item.meta}
                    </span>
                  )}
                </div>

                {/* Desktop closed vertical spine layout */}
                <div className="hidden @3xl:flex h-full w-full flex-col items-center justify-between py-6 px-2 select-none">
                  {Icon && (
                    <div
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110",
                        theme?.iconBg ?? "bg-rose-500/10",
                        theme?.iconText ?? "text-rose-600",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  )}

                  <div className="my-auto flex flex-col items-center gap-2 [writing-mode:vertical-rl] rotate-180">
                    {item.category && (
                      <span className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                        {item.category}
                      </span>
                    )}
                    <span className="font-display text-sm font-bold tracking-tight text-stone-800 transition-colors group-hover:text-rose-600">
                      {item.title}
                    </span>
                  </div>

                  {item.meta ? (
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-stone-400 [writing-mode:vertical-rl] rotate-180">
                      {item.meta}
                    </span>
                  ) : (
                    <div className="h-2 w-2 rounded-full bg-stone-300 group-hover:bg-rose-400 transition-colors" />
                  )}
                </div>
              </div>

              {/* Expanded Card Content (Visible when panel is open) */}
              <div
                className={cn(
                  "relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 @3xl:p-9 text-white transition-opacity duration-500",
                  isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
                )}
              >
                {item.content ? (
                  item.content
                ) : (
                  <>
                    {/* Header: Icon, Category & Badge */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                        <div className="flex items-center gap-3">
                          {Icon && (
                            <div
                              className={cn(
                                "flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-md border border-white/20 shadow-inner",
                                theme?.iconBg ?? "bg-white/15",
                                "text-white",
                              )}
                            >
                              <Icon className="h-6 w-6" />
                            </div>
                          )}
                          <div>
                            {item.category && (
                              <span className="text-xs font-semibold tracking-wider text-stone-300 uppercase">
                                {item.category}
                              </span>
                            )}
                            {item.subtitle && (
                              <div className="text-sm font-medium text-stone-200">
                                {item.subtitle}
                              </div>
                            )}
                          </div>
                        </div>

                        {item.badge && (
                          <span
                            className={cn(
                              "rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md shadow-sm border",
                              theme?.badgeBg ?? "bg-white/20 border-white/30 text-white",
                              theme?.badgeText ?? "text-white",
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Main Title, Highlight and Description */}
                      <div className="mt-6">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
                          {item.title}
                        </h3>

                        {item.highlight && (
                          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200 border border-emerald-400/30 backdrop-blur-md">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                            <span>{item.highlight}</span>
                          </div>
                        )}

                        {item.description && (
                          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-200 drop-shadow-xs">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Footer: Timeline & Meta */}
                    {item.meta && (
                      <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-medium text-stone-300">
                        <Calendar className="h-3.5 w-3.5 text-stone-400" />
                        <span>{item.meta}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default SpineAccordion;
