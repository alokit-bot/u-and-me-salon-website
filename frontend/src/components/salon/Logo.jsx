import React from "react";

export const Logo = ({ className = "", size = "md" }) => {
  const sizes = {
    sm: { brand: "text-2xl", sub: "text-[10px]" },
    md: { brand: "text-3xl", sub: "text-[11px]" },
    lg: { brand: "text-5xl", sub: "text-sm" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <a
      href="#home"
      data-testid="logo-link"
      className={`inline-flex flex-col leading-none ${className}`}
      aria-label="U and Me Women's Salon - home"
    >
      <span className={`font-serif ${s.brand} text-stone-900 tracking-tight`}>
        U <span className="ampersand">&amp;</span> Me
      </span>
      <span
        className={`mt-1 ${s.sub} uppercase tracking-[0.28em] text-stone-500 font-sans`}
      >
        Women's Salon
      </span>
    </a>
  );
};

export default Logo;
