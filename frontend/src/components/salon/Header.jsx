import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { NAV_ITEMS, BUSINESS } from "../../mock";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fafaf7]/80 backdrop-blur-md border-b border-stone-200/70"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
        <Logo size="md" />

        <nav className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              data-testid={`nav-${item.id}`}
              className="relative text-sm font-medium text-stone-700 hover:text-[#c68e5f] transition-colors duration-200 group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c68e5f] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            data-testid="header-call-button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c68e5f] hover:bg-[#b37c4f] text-white text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            Book Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded-full text-stone-800 hover:bg-stone-100 transition"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 bg-[#fafaf7]/95 backdrop-blur-md border-b border-stone-200">
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${item.id}`}
                className="py-3 border-b border-stone-100 text-base font-medium text-stone-800"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              data-testid="mobile-call-button"
              className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#c68e5f] text-white text-sm font-medium"
            >
              <Phone className="w-4 h-4" strokeWidth={2} /> Call{" "}
              {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
