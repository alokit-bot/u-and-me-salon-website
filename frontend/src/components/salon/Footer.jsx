import React from "react";
import { Instagram, Facebook, Phone, MapPin } from "lucide-react";
import { NAV_ITEMS, BUSINESS } from "../../mock";

export const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#1c1917] text-stone-300 pt-16 pb-10 border-t border-stone-800"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-stone-800">
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-3xl text-stone-50">
                U <span className="ampersand">&amp;</span> Me
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Women's Salon
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm text-stone-400 leading-relaxed">
              Because beauty is better, <em>together</em>. Serving HSR Layout
              with warmth, care, and skilled hands since day one.
            </p>
            <p className="mt-5 text-xs text-stone-500">{BUSINESS.kannada}</p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-stone-500 mb-5">
              Explore
            </p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    data-testid={`footer-nav-${item.id}`}
                    className="text-sm text-stone-300 hover:text-[#e8c9a8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-stone-500 mb-5">
              Get in touch
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-[#e8c9a8]" strokeWidth={1.5} />
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  data-testid="footer-phone-link"
                  className="hover:text-[#e8c9a8] transition-colors"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-stone-400">
                <MapPin
                  className="w-4 h-4 mt-1 text-[#e8c9a8]"
                  strokeWidth={1.5}
                />
                <span>
                  {BUSINESS.address.line1}, {BUSINESS.address.line3}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                data-testid="social-instagram"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-stone-700 hover:border-[#c68e5f] hover:bg-stone-800 flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                data-testid="social-facebook"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-stone-700 hover:border-[#c68e5f] hover:bg-stone-800 flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} U &amp; Me Women's Salon. All rights
            reserved.
          </p>
          <p className="italic text-stone-400">
            U &amp; Me — <span className="text-[#e8c9a8]">because beauty is
            better together</span> ™
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
