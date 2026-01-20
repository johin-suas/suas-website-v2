import React from "react";

// ✅ Your local logo imports
import mamaearth from "@/assets/logo/mamaearth.webp";
import dotkey from "@/assets/logo/dotandkey.webp";
import ugaoo from "@/assets/logo/Ugaoo.webp";
import devgadhvi from "@/assets/logo/devgadhvi.webp";
import khadi from "@/assets/logo/khadi.webp";

const brands = [
  { name: "Mamaearth", src: mamaearth },
  { name: "Dot & Key", src: dotkey },
  { name: "Ugaoo", src: ugaoo },
  { name: "Dev Gadhvi", src: devgadhvi },
  { name: "Khadi", src: khadi },
];

// Duplicate for seamless infinite scroll
const track = [...brands, ...brands, ...brands];

const Brands = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#FFF]">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section title */}
       <h2 className="
  font-science
  text-xs sm:text-sm
  font-semibold
  text-black
  uppercase
  tracking-[0.25em]
  text-center
  mb-8 sm:mb-10
">
  Brands We&apos;ve Worked With
</h2>


        {/* Marquee */}
        <div className="relative">
          {/* Edge fade masks */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="overflow-hidden">
            <div className="marquee flex w-max items-center gap-5 sm:gap-7">
              {track.map((brand, i) => (
                <div
                  key={`${brand.name}-${i}`}
                  className="
                    flex items-center justify-center
                    rounded-xl
                    border border-border/40
                    bg-card/30
                    px-4 py-3 sm:px-6 sm:py-4
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:bg-card/50
                    hover:border-border
                    hover:shadow-soft
                  "
                >
                  <img
                    src={brand.src}
                    alt={brand.name}
                    className="
                      h-8 sm:h-9 md:h-10   /* 👈 bigger logos */
                      w-auto
                      opacity-80
                      transition-all duration-300
                      hover:opacity-100
                    "
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider (tighter spacing) */}
        <div className="mt-10 sm:mt-14">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Brands;
