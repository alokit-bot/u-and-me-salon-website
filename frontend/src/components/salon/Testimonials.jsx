import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../mock";

export const Testimonials = () => {
  return (
    <section
      data-testid="testimonials-section"
      className="py-20 sm:py-28 bg-[#fafaf7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.28em] text-[#9a6a43]">
              — Loved by HSR
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-stone-900">
              Words from our
              <br />
              <span className="italic text-[#c68e5f]">favourite people.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-10 flex items-end">
            <div className="flex items-center gap-6">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-6xl text-stone-900">4.8</span>
                <Star
                  className="w-6 h-6 fill-[#c68e5f] text-[#c68e5f]"
                  strokeWidth={1}
                />
              </div>
              <div className="h-10 w-px bg-stone-300" />
              <div>
                <p className="text-stone-900 font-medium">510+ reviews</p>
                <p className="text-sm text-stone-500">on Google Maps</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.id}
              data-testid={`testimonial-${t.id}`}
              className={`relative p-8 sm:p-10 rounded-3xl border border-stone-100 bg-white shadow-[0_2px_10px_rgba(28,25,23,0.03)] ${
                idx % 2 === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <Quote
                className="absolute top-6 right-6 w-8 h-8 text-[#f4d9c1]"
                strokeWidth={1}
                fill="currentColor"
              />
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#c68e5f] text-[#c68e5f]"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-xl sm:text-2xl text-stone-800 leading-snug">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f4d9c1] flex items-center justify-center text-[#9a6a43] font-serif text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-stone-900 font-medium">{t.name}</p>
                  <p className="text-xs uppercase tracking-widest text-stone-500">
                    {t.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
