import React from "react";
import {
  Scissors,
  Palette,
  Sparkles,
  Crown,
  Feather,
  Flower2,
  Flower,
  Droplets,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, BUSINESS } from "../../mock";

const iconMap = {
  Scissors,
  Palette,
  Sparkles,
  Crown,
  Feather,
  Flower2,
  Flower,
  Droplets,
};

export const Services = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-20 sm:py-28 bg-[#f6ece0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.28em] text-[#9a6a43]">
              — Our services
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-stone-900">
              Signature treatments,
              <br />
              <span className="italic text-[#c68e5f]">honest prices.</span>
            </h2>
          </div>
          <p className="text-stone-600 max-w-sm text-base sm:text-lg">
            From a five-minute threading touch-up to a full bridal day, every
            service is designed around you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <a
                key={service.id}
                href={`tel:${BUSINESS.phoneRaw}`}
                data-testid={`service-card-${service.id}`}
                className="group relative flex flex-col p-7 rounded-3xl bg-white border border-stone-100 shadow-[0_2px_10px_rgba(28,25,23,0.04)] hover:shadow-[0_16px_40px_rgba(28,25,23,0.08)] transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#fbeede] flex items-center justify-center text-[#c68e5f] group-hover:bg-[#c68e5f] group-hover:text-white transition-colors duration-500">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-stone-300 group-hover:text-[#c68e5f] transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="mt-6 font-serif text-2xl text-stone-900 leading-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-stone-100 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.22em] text-stone-500">
                    Starting at
                  </span>
                  <span className="font-serif text-2xl text-stone-900">
                    {service.price}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-stone-900 text-stone-50">
          <div>
            <p className="font-serif text-2xl sm:text-3xl">
              Looking for a custom package?
            </p>
            <p className="mt-1 text-sm text-stone-400">
              Bridal, party-ready, or monthly memberships — we make it fit your
              day.
            </p>
          </div>
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            data-testid="services-custom-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c68e5f] hover:bg-[#d69e6f] text-white text-sm font-medium transition-colors"
          >
            Call {BUSINESS.phone}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
