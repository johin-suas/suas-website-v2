import React from "react";
import { Newspaper, Quote, TrendingUp, Users, Award, Sparkles } from "lucide-react";
import profileImage from "@/assets/may.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ACCENT = "#feca47";

const stickyCards = [
  {
    icon: TrendingUp,
    title: "$47M+ Revenue Scaled",
    sub: "D2C + SaaS",
    bg: "bg-white/70",
    tilt: "-rotate-2",
  },
  {
    icon: Users,
    title: "85+ Brands Transformed",
    sub: "Startups → Series B",
    bg: "bg-[#bfefff]/70",
    tilt: "rotate-2",
  },
  {
    icon: Award,
    title: "Entrepreneur of the Year",
    sub: "Awarded for outcomes",
    bg: "bg-[#FD976D]",
    tilt: "-rotate-1",
  },
];

const featuredIn = [
  { name: "TIME", date: "Dec 2023" },
  { name: "Entrepreneur", date: "March 2023" },
  { name: "Business Connect", date: "2025" },
];

const Profile = () => {
  return (
    <section className="bg-[#F8F5F2] py-2 sm:py-12 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* header */}
        <div className="text-center mb-5 sm:mb-7">
          <p className="font-science text-[10px] sm:text-xs tracking-[0.25em] uppercase text-black">
            Meet the strategist behind the scale
          </p>

          <h2 className="mt-2 font-science font-black tracking-tight leading-[0.95] text-foreground text-[2.6rem] sm:text-5xl md:text-6xl">
            <span style={{ color: ACCENT }}>May Pierce</span>
          </h2>

          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            I blend performance strategy, creative systems, messaging psychology,
            funnels, and revenue optimization — so growth becomes predictable.
          </p>
        </div>

        {/* poster stage */}
        <div className="relative max-w-5xl mx-auto">
          {/* CTA pill (hero-style) */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/40 border border-border/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
              <span className="font-science text-xs sm:text-sm font-extrabold text-black">
                Performance Deep-Dive Available
              </span>
            </div>
          </div>

          {/* cards */}
          <div className="relative h-[178px] sm:h-[190px] mb-0">
            {stickyCards.map((c, idx) => {
              const pos =
                idx === 0
                  ? "left-0 top-6 sm:left-[8%] sm:top-6"
                  : idx === 1
                  ? "left-1/2 -translate-x-1/2 top-2 sm:top-2"
                  : "right-0 top-6 sm:right-[8%] sm:top-6";

              const overlap =
                idx === 0
                  ? "translate-x-2 sm:translate-x-3"
                  : idx === 2
                  ? "-translate-x-2 sm:-translate-x-3"
                  : "";

              return (
                <div
                  key={idx}
                  className={[
                    "absolute",
                    pos,
                    overlap,
                    "w-[182px] sm:w-[245px] md:w-[275px]",
                    "rounded-2xl",
                    c.bg,
                    "backdrop-blur-md",
                    "shadow-[0_18px_60px_rgba(0,0,0,0.10)]",
                    "border border-border/30",
                    "px-4 py-5 sm:px-5 sm:py-6",
                    "min-h-[98px] sm:min-h-[112px]",
                    c.tilt,
                    "transition-all duration-300",
                    "hover:scale-[1.03] hover:-translate-y-1",
                    "hover:z-30 focus-within:z-30 active:z-30",
                    "z-10",
                    "cursor-pointer select-none",
                  ].join(" ")}
                  tabIndex={0}
                  aria-label={c.title}
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-xl grid place-items-center border border-white/70 bg-white/55 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
                      <c.icon className="h-5 w-5 text-foreground/70" />
                    </div>

                    <div className="min-w-0">
                      <div className="font-science font-extrabold text-foreground/85 text-[13px] sm:text-sm md:text-base leading-tight">
                        {c.title}
                      </div>
                      <div className="mt-1 text-[11px] sm:text-xs md:text-sm text-muted-foreground">
                        {c.sub}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ✅ moved hint below cards */}
          <div className="mt-3 flex items-center justify-center gap-2 text-muted-foreground">
            <Sparkles className="h-4 w-4" style={{ color: ACCENT }} />
            <span className="text-xs sm:text-sm">Tap a card — it jumps to the front</span>
          </div>

          {/* image + quote */}
          <div className="relative max-w-4xl mx-auto -mt-2 sm:-mt-3">
            <div className="relative flex justify-center">
              <div className="relative w-[220px] sm:w-[260px] md:w-[300px]">
                <img
                  src={profileImage}
                  alt="May Pierce"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_22px_45px_rgba(0,0,0,0.16)]"
                  draggable={false}
                />
              </div>
            </div>

            <div className="relative -mt-5 sm:-mt-6">
              <div className="mx-auto max-w-3xl rounded-2xl bg-foreground text-background px-4 py-3 sm:px-6 sm:py-4 shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-background/10 border border-background/15 grid place-items-center">
                    <Quote className="h-5 w-5 text-background/90" />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base leading-relaxed text-background/95">
                      I don’t run ads for “vanity metrics”. I find what’s broken,
                      fix the system, and scale what actually works.
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-background/70">
                      Tested, performance-driven growth that turns traffic into buyers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mx-auto max-w-3xl h-5 -mt-3 rounded-b-2xl bg-foreground/70 blur-[10px] opacity-20" />
            </div>
          </div>

          {/* featured in */}
          <div className="mt-7 sm:mt-9 max-w-5xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-3">
              <Newspaper className="h-4 w-4" />
              <span className="font-science text-xs uppercase tracking-[0.22em]">
                Featured In
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {featuredIn.map((f, i) => (
                <div
                  key={f.name}
                  className="rounded-2xl bg-card/40 border border-border/40 backdrop-blur-md shadow-sm px-4 py-3 flex items-center gap-3 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor:
                        i === 0 ? ACCENT : i === 1 ? "#00C2A8" : "#FFB703",
                    }}
                  />
                  <div className="text-left">
                    <div className="font-science font-black text-foreground/85 text-sm leading-tight">
                      {f.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {f.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4" style={{ color: ACCENT }} />
              <span className="text-xs sm:text-sm">
                No fluff. No excuses. Just numbers moving.
              </span>
            </div>
          </div>

          {/* ✅ same CTA again after profile section */}
          <Button
            variant="hero"
            size="xl"
            className="
              font-cta
              group
              w-full sm:w-auto
              min-h-[52px]
              px-6 sm:px-8
              text-sm sm:text-base   /* 👈 smaller on mobile */
              font-bold
              mt-4
              bg-[#5DCDF1]
              text-black
            "
            
          >
            Request a Performance Deep-Dive
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Profile;
