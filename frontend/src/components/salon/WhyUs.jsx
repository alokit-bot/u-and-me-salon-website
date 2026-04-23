import React from "react";
import { Heart, UserRound, Gem, MapPin } from "lucide-react";
import { WHY_US } from "../../mock";

const iconMap = { Heart, UserRound, Gem, MapPin };

export const WhyUs = () => {
  return (
    <section
      data-testid="why-us-section"
      className="py-20 sm:py-28 bg-[#fafaf7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.28em] text-[#9a6a43]">
            — Why U &amp; Me
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-stone-900">
            The little things{" "}
            <span className="italic text-[#c68e5f]">we love</span>{" "}
            about what we do.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((item, idx) => {
            const Icon = iconMap[item.icon] || Heart;
            return (
              <div
                key={item.id}
                data-testid={`why-us-card-${item.id}`}
                className={`group p-8 rounded-3xl border border-stone-100 hover:border-[#e8c9a8] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(28,25,23,0.06)] ${
                  idx % 2 === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-[#fbeede] flex items-center justify-center">
                  <Icon
                    className="w-6 h-6 text-[#c68e5f]"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-stone-900 leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
