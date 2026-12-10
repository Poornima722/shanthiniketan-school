import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryCategory } from "../data/content";

export interface ResolvedGalleryItem {
  file: string;
  category: GalleryCategory;
  caption: string;
  thumbSrc: string;
  thumbWidth: number;
  thumbHeight: number;
  largeSrc: string;
  largeWidth: number;
  largeHeight: number;
}

export interface CategoryOption {
  key: "all" | GalleryCategory;
  label: string;
}

export interface GalleryGridUI {
  filterAria: string;
  lightboxAria: string;
  closeAria: string;
  prevAria: string;
  nextAria: string;
  openPhotoAria: string;
  emptyMessage: string;
}

interface GalleryGridProps {
  items: ResolvedGalleryItem[];
  categories: CategoryOption[];
  ui: GalleryGridUI;
}

export default function GalleryGrid({
  items,
  categories,
  ui,
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategory>(
    "all"
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => {
      if (cat.key === "all") return items.length > 0;
      return items.some((item) => item.category === cat.key);
    });
  }, [categories, items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredItems.length <= 1) return prev;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredItems.length <= 1) return prev;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const openLightbox = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleCategoryChange = (key: "all" | GalleryCategory) => {
    setActiveIndex(null);
    setActiveCategory(key);
  };

  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] : undefined;

  return (
    <div>
      {visibleCategories.length > 0 && (
        <div
          role="group"
          aria-label={ui.filterAria}
          className="flex max-w-full gap-2 overflow-x-auto pb-2"
        >
          {visibleCategories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(cat.key)}
                className={`min-h-[44px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark sm:text-base ${
                  isActive
                    ? "border border-primary bg-primary text-white"
                    : "border border-border bg-background text-ink hover:border-primary hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <p className="mt-8 text-base text-muted">{ui.emptyMessage}</p>
      ) : (
        <div className="mt-6 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {filteredItems.map((item, index) => (
            <figure
              key={item.file}
              className="mb-3 break-inside-avoid overflow-hidden rounded-xl border border-border bg-background transition-colors duration-200 sm:mb-4 md:hover:border-primary motion-reduce:transition-none"
            >
              <button
                type="button"
                onClick={(event) => openLightbox(index, event.currentTarget)}
                aria-label={`${ui.openPhotoAria}: ${item.caption}`}
                className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-dark"
              >
                <img
                  src={item.thumbSrc}
                  alt={item.caption}
                  width={item.thumbWidth}
                  height={item.thumbHeight}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-200 md:group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </button>
              <figcaption className="border-t border-border px-3 py-2.5 text-xs font-medium leading-snug text-ink sm:text-sm">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {activeItem && activeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.lightboxAria}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          onTouchStart={(event) => {
            const touch = event.changedTouches[0];
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            if (!touchStartRef.current) return;
            const touch = event.changedTouches[0];
            const deltaX = touch.clientX - touchStartRef.current.x;
            const deltaY = touch.clientY - touchStartRef.current.y;
            touchStartRef.current = null;

            if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
              if (deltaX < 0) {
                showNext();
              } else {
                showPrev();
              }
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/90 p-3 sm:p-6"
        >
          <div className="flex w-full max-w-5xl items-center justify-between gap-4">
            <p className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold tabular-nums text-white">
              {`${activeIndex + 1} / ${filteredItems.length}`}
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label={ui.closeAria}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center gap-2 py-3 sm:gap-4"
          >
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label={ui.prevAria}
                className="hidden min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:inline-flex"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            <div className="flex max-h-full max-w-full flex-col items-center justify-center">
              <img
                src={activeItem.largeSrc}
                alt={activeItem.caption}
                width={activeItem.largeWidth}
                height={activeItem.largeHeight}
                decoding="async"
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[78vh]"
              />
            </div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label={ui.nextAria}
                className="hidden min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:inline-flex"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}
          </div>

          <div className="flex w-full max-w-3xl flex-col items-center gap-3">
            <p className="text-center text-sm font-medium leading-relaxed text-white sm:text-base">
              {activeItem.caption}
            </p>
            {filteredItems.length > 1 && (
              <div className="flex items-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={ui.prevAria}
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={ui.nextAria}
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
