import React from "react";
import { Heart } from "lucide-react";

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-20 sm:py-28 bg-[#fafaf7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/13068357/pexels-photo-13068357.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=500"
              alt="Salon interior"
              className="w-full aspect-[3/4] object-cover rounded-2xl shadow-sm"
            />
            <img
              src="https://images.pexels.com/photos/30809944/pexels-photo-30809944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=500"
              alt="Client enjoying a facial"
              className="w-full aspect-[3/4] object-cover rounded-2xl shadow-sm mt-10"
            />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f4d9c1]/60 border border-[#e8c9a8]/60">
            <Heart
              className="w-3.5 h-3.5 text-[#c68e5f]"
              strokeWidth={2}
              fill="currentColor"
            />
            <span className="text-xs uppercase tracking-[0.22em] text-[#9a6a43]">
              About U &amp; Me
            </span>
          </div>

          <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-stone-900">
            Beauty is better,
            <br />
            <span className="italic text-[#c68e5f]">together.</span>
          </h2>

          <div className="mt-8 space-y-5 text-stone-600 text-lg leading-relaxed max-w-xl">
            <p>
              U &amp; Me Women's Salon has been HSR Layout's trusted beauty
              destination — rated{" "}
              <span className="text-stone-900 font-medium">4.8★ by 510+</span>{" "}
              happy clients. Located on 19th Main Road, right next to New
              Mangalore Store.
            </p>
            <p>
              We believe beauty is a personal experience — warm, attentive, and
              tailored to you. Whether it's a quick blowdry or a complete
              bridal transformation, every visit feels like coming to a friend
              who happens to be amazing at what she does.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <p className="font-serif text-4xl text-stone-900">510+</p>
              <p className="text-xs uppercase tracking-widest text-stone-500 mt-1">
                Clients loved
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl text-stone-900">4.8★</p>
              <p className="text-xs uppercase tracking-widest text-stone-500 mt-1">
                Google rating
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl text-stone-900">8+</p>
              <p className="text-xs uppercase tracking-widest text-stone-500 mt-1">
                Signature services
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
