import React from "react";
import { GALLERY_IMAGES } from "../../mock";

export const Gallery = () => {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="py-20 sm:py-28 bg-[#f6ece0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#9a6a43]">
              — Our space
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-stone-900">
              Step inside{" "}
              <span className="italic text-[#c68e5f]">our little world.</span>
            </h2>
          </div>
          <p className="text-stone-600 max-w-sm">
            Softly lit, calm, and full of quiet care — our HSR studio was
            designed to feel like a friend's living room.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 auto-rows-[220px] sm:auto-rows-[260px]">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              data-testid={`gallery-image-${img.id}`}
              className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-stone-200 ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover gallery-img"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/25 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
