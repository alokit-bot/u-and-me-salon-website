import React from "react";
import { Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "../../mock";

export const VisitUs = () => {
  return (
    <section
      id="contact"
      data-testid="visit-us-section"
      className="py-20 sm:py-28 bg-stone-900 text-stone-50 relative overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#c68e5f] opacity-10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#f4d9c1] opacity-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.28em] text-[#e8c9a8]">
              — Visit us
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Come say{" "}
              <span className="italic text-[#e8c9a8]">hello.</span>
            </h2>
            <p className="mt-6 text-stone-300 text-lg max-w-md">
              Located on 19th Main Rd, HSR Layout Sector 2 — right next to New
              Mangalore Store. Walk-ins welcome, appointments preferred.
            </p>

            <div className="mt-10 space-y-6">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                data-testid="visit-phone-link"
                className="group flex items-start gap-4 p-5 rounded-2xl border border-stone-700 hover:border-[#c68e5f] bg-stone-800/40 hover:bg-stone-800/80 transition-all"
              >
                <Phone
                  className="w-5 h-5 text-[#e8c9a8] mt-0.5"
                  strokeWidth={1.5}
                />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-widest text-stone-400">
                    Call us
                  </p>
                  <p className="font-serif text-2xl mt-1">{BUSINESS.phone}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-stone-500 group-hover:text-[#e8c9a8] group-hover:rotate-45 transition-all" />
              </a>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="visit-maps-link"
                className="group flex items-start gap-4 p-5 rounded-2xl border border-stone-700 hover:border-[#c68e5f] bg-stone-800/40 hover:bg-stone-800/80 transition-all"
              >
                <MapPin
                  className="w-5 h-5 text-[#e8c9a8] mt-0.5"
                  strokeWidth={1.5}
                />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-widest text-stone-400">
                    Find us
                  </p>
                  <p className="mt-1 text-stone-100 leading-relaxed">
                    {BUSINESS.address.line1}
                    <br />
                    {BUSINESS.address.line2}
                    <br />
                    {BUSINESS.address.line3},{" "}
                    {BUSINESS.address.city}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-stone-500 group-hover:text-[#e8c9a8] group-hover:rotate-45 transition-all" />
              </a>

              <div className="flex items-start gap-4 p-5 rounded-2xl border border-stone-700 bg-stone-800/40">
                <Clock
                  className="w-5 h-5 text-[#e8c9a8] mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-400">
                    Hours
                  </p>
                  <p className="font-serif text-xl mt-1">{BUSINESS.hours}</p>
                  <p className="text-sm text-stone-400 mt-1">
                    Open Monday to Sunday
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full rounded-3xl overflow-hidden border border-stone-800 min-h-[420px]">
              <iframe
                title="U and Me Women's Salon on Google Maps"
                src="https://www.google.com/maps?q=19th+Main+Rd,+HSR+Layout+Sector+2,+Bengaluru,+Karnataka+560102&output=embed"
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="google-maps-iframe"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
