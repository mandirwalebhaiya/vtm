"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const GALLERY_ITEMS = [
  { number: 1, extension: "png" },
  { number: 2, extension: "png" },
  { number: 3, extension: "png" },
  { number: 4, extension: "png" },
  { number: 5, extension: "png" },
  { number: 6, extension: "webp" },
  { number: 7, extension: "png" },
  { number: 8, extension: "webp" },
  { number: 9, extension: "webp" },
  { number: 10, extension: "webp" },
  { number: 11, extension: "webp" },
  { number: 12, extension: "webp" },
  { number: 13, extension: "webp" },
  { number: 14, extension: "webp" },
  { number: 15, extension: "webp" },
  { number: 16, extension: "webp" },
  { number: 17, extension: "webp" },
  { number: 18, extension: "webp" },
  // { number: 19, extension: "webp" },
  { number: 20, extension: "webp" },
  { number: 21, extension: "png" },
  { number: 22, extension: "jpg" },
  { number: "1", extension: "png", home: true },
  { number: "2", extension: "webp", home: true },
  { number: "3", extension: "png", home: true },
  { number: "4", extension: "png", home: true },
  { number: "5", extension: "png", home: true },
  { number: "6", extension: "png", home: true },
];

function getGalleryImage(item: (typeof GALLERY_ITEMS)[number]) {
  return item.home
    ? `/gallery/HOME_${item.number}.${item.extension}`
    : `/gallery/Gallery_${item.number}.${item.extension}`;
}

function getGalleryImageAlt(item: (typeof GALLERY_ITEMS)[number]) {
  return item.home
    ? `Vaishno Temple custom Corian mandir home design ${item.number}`
    : `Vaishno Temple handmade mandir gallery design ${item.number}`;
}

export default function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = () => setActiveIndex(null);
  const showPrevious = () =>
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  const showNext = () =>
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % GALLERY_ITEMS.length,
    );

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const activeItem =
    activeIndex === null ? null : GALLERY_ITEMS[activeIndex];

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {GALLERY_ITEMS.map((item, index) => {
          const src = getGalleryImage(item);
          const alt = getGalleryImageAlt(item);

          return (
            <button
              key={item.number}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group cursor-zoom-in overflow-hidden rounded-2xl border border-stone-200/70 bg-white text-left shadow-[0_12px_36px_rgba(26,14,0,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97d08] focus-visible:ring-offset-2"
              aria-label={`Open ${alt} in full screen`}
            >
              <span className="relative block aspect-[4/5] overflow-hidden bg-[#eee7dc]">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  priority={typeof item.number === "number" && item.number <= 3}
                />
                <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/[0.05]" />
              </span>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image ${activeItem.number}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close full screen image"
          >
            ×
          </button>

          <button
            type="button"
            onClick={showPrevious}
            className="absolute left-3 z-20 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-6"
            aria-label="Previous image"
          >
            ←
          </button>

          <div className="relative h-[calc(100%-2rem)] w-full md:h-[calc(100%-3rem)] md:max-w-[1100px]">
            <Image
              key={activeItem.number}
              src={getGalleryImage(activeItem)}
              alt={getGalleryImageAlt(activeItem)}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={showNext}
            className="absolute right-3 z-20 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-6"
            aria-label="Next image"
          >
            →
          </button>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm md:bottom-6">
            {activeIndex !== null ? activeIndex + 1 : 1} / {GALLERY_ITEMS.length}
          </p>
        </div>
      )}
    </>
  );
}
