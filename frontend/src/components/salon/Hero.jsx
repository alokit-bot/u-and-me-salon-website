import React from "react";
import { Star, Phone, ArrowRight, MapPin } from "lucide-react";
import { BUSINESS } from "../../mock";

export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Soft decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f9ece0] via-[#fdf6ee] to-[#fafaf7]" />
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#f4d9c1] blur-3xl opacity-60" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#f6e2d0] blur-3xl opacity-70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left - copy */}
        <div className="lg:col-span-7 fade-up">
          <div
            data-testid="hero-rating-badge"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-stone-200 shadow-sm"
          >
            <Star
              className="w-4 h-4 fill-[#c68e5f] text-[#c68e5f] soft-pulse"
              strokeWidth={1.5}
            />
            <span className="text-sm text-stone-800">
              <span className="font-semibold">{BUSINESS.rating}</span>
              <span className="text-stone-500">
                {" "}
                · {BUSINESS.reviewCount} Google reviews
              </span>
            </span>
          </div>

          <h1 className="mt-7 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-stone-900">
            Because you{" "}
            <span className="italic text-[#c68e5f]">deserve</span>
            <br className="hidden sm:block" /> to{" "}
            <span className="ampersand" style={{ fontSize: "1.05em" }}>
              glow
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-lg text-stone-600 leading-relaxed">
            HSR Layout's neighbourhood salon where hair, skin, and bridal beauty
            feel personal again. Walk in a friend — walk out feeling like the
            best version of yourself.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              data-testid="hero-book-now"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium tracking-wide transition-all duration-300 shadow-[0_8px_24px_rgba(28,25,23,0.18)] hover:shadow-[0_12px_28px_rgba(28,25,23,0.25)]"
            >
              <Phone className="w-4 h-4" strokeWidth={2} />
              Book Now
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              data-testid="hero-services-cta"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-stone-50 border border-stone-300 hover:border-stone-900 text-stone-900 text-sm font-medium tracking-wide transition-all duration-300"
            >
              Our Services
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-stone-500">
            <MapPin className="w-4 h-4" strokeWidth={1.5} />
            <span>
              19th Main Rd, HSR Sector 2 · {BUSINESS.hours}
            </span>
          </div>
        </div>

        {/* Right - image stack */}
        <div className="lg:col-span-5 relative fade-up" style={{ animationDelay: "120ms" }}>
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(28,25,23,0.18)]">
            <img
              src="https://images.pexels.com/photos/3993297/pexels-photo-3993297.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900"
              alt="Professional stylist at U & Me Women's Salon"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-stone-900/40 to-transparent" />
          </div>

          {/* Floating card */}
          <div
            data-testid="hero-floating-card"
            className="hidden sm:flex absolute -left-6 -bottom-8 lg:-left-14 items-center gap-3 px-5 py-4 rounded-2xl bg-white shadow-[0_12px_40px_rgba(28,25,23,0.12)] border border-stone-100"
          >
            <div className="w-10 h-10 rounded-full bg-[#f4d9c1] flex items-center justify-center">
              <span className="font-serif text-xl text-[#c68e5f]">&amp;</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500">
                Trusted since
              </p>
              <p className="font-serif text-lg text-stone-900 leading-none mt-0.5">
                510+ happy smiles
              </p>
            </div>
          </div>

          {/* Kannada tagline */}
          <div className="hidden lg:block absolute -top-4 -right-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-stone-200 shadow-sm">
            <span className="text-xs text-stone-600">{BUSINESS.kannada}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
