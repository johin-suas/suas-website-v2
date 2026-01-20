import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  Rocket,
  MousePointerClick,
  Zap,
  Palette,
  Megaphone,
  Clapperboard,
  Target,
} from "lucide-react";

const ACCENT = "#F84994";

const pills = [
  {
    Icon: MousePointerClick,
    text: "Funnel Fixes",
    pos: "top-12 left-3 sm:top-24 sm:left-10",
    bubble: "bg-[#F84994]",
    border: "border-[#F84994]/30",
  },
  {
    Icon: Zap,
    text: "Fast Iteration",
    pos: "top-10 right-3 sm:top-44 sm:right-12",
    bubble: "bg-[#FFB703]",
    border: "border-[#FFB703]/35",
  },
  {
    Icon: Clapperboard,
    text: "Crazy Production",
    pos: "top-36 left-1/2 -translate-x-1/2 sm:top-36 sm:left-[52%]",
    bubble: "bg-[#7C3AED]",
    border: "border-[#7C3AED]/30",
  },
  {
    Icon: Target,
    text: "Low CPA",
    pos: "top-36 left-[14%] -translate-x-1/2 hidden sm:inline-flex",
    bubble: "bg-[#3AA6FF]",
    border: "border-[#3AA6FF]/30",
  },
  {
    Icon: Rocket,
    text: "Scale Mode",
    pos: "bottom-28 right-3 sm:bottom-28 sm:right-16",
    bubble: "bg-[#00C2A8]",
    border: "border-[#00C2A8]/30",
  },
  {
    Icon: Megaphone,
    text: "Highly Converting LPs",
    pos: "bottom-12 right-3 sm:bottom-52 sm:right-10",
    bubble: "bg-[#FF6B35]",
    border: "border-[#FF6B35]/30",
  },
  {
    Icon: Palette,
    text: "Better Creatives",
    pos: "bottom-24 left-3 sm:bottom-60 sm:left-12",
    bubble: "bg-[#94A378]",
    border: "border-black/20",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[100svh] md:min-h-screen">
      {/* ✅ SOLID background */}
      <div className="absolute inset-0 -z-50 bg-[#F9F6F3]" />

      {/* Orbs (kept subtle, still works on dark bg) */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div className="absolute right-[-140px] top-[90px] sm:top-[120px] w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] rounded-full bg-white/10" />
        <div className="absolute right-[-105px] top-[125px] sm:top-[155px] w-[240px] h-[240px] sm:w-[350px] sm:h-[350px] rounded-full bg-[#F84994]/14" />
        <div className="absolute left-[-120px] bottom-[-160px] w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-white/8 blur-xl" />
      </div>

      {/* Floating pills */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {pills.map(({ Icon, text, pos, bubble, border }, i) => (
          <div
            key={i}
            className={[
              "absolute",
              pos,
              "inline-flex items-center gap-2 rounded-full",
              "px-3 py-2 sm:px-4 sm:py-2.5",
              "bg-white/70 backdrop-blur-md shadow-sm border",
              border,
              "animate-floaty",
            ].join(" ")}
          >
            <span
              className={[
                "h-8 w-8 rounded-full grid place-items-center",
                bubble,
                "border border-white/60",
              ].join(" ")}
            >
              <Icon className="h-4 w-4 text-black/75" />
            </span>

            <span className="text-sm sm:text-[15px] font-extrabold text-black/75">
              {text}
            </span>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-12 pb-16 sm:py-12 min-h-[100svh] md:min-h-screen flex flex-col items-center justify-center">
        <div className="rounded-3xl w-full max-w-3xl text-center px-5 py-7 sm:px-8 sm:py-10 md:p-16 bg-white/18 backdrop-blur-2xl border border-white/30 shadow-[0_20px_80px_rgba(0,0,0,0.25)] bg-white">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[]">
            SHUT-UP <span className="text-white/80">&</span> SCALE
          </p>

          <h1 className="mt-3 leading-[1.02] mb-4">
            <span className="block font-science font-extrabold tracking-tight text-[#FDD46A] text-[2.25rem] sm:text-5xl md:text-6xl">
              Growth Stuck?
            </span>
            <span className="block mt-2 font-science font-extrabold tracking-tight text-black text-[2.25rem] sm:text-5xl md:text-6xl">
              I&apos;m Who They Call !
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-black/75 max-w-lg mx-auto mb-7 sm:mb-10 leading-relaxed">
            Performance, creatives, funnels, CAC, CRO — I find the{" "}
            <span className="text-white font-semibold">real problem</span>, not
            the comfortable one.
          </p>

          <Button
            variant="hero"
            size="xl"
            className="group w-full sm:w-auto min-h-[52px] px-6 sm:px-8 text-sm sm:text-base font-bold bg-[#5DCDF1] text-black"
            
          >
            Request a Performance Deep-Dive
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
          </Button>

          <p className="mt-3 text-xs sm:text-sm text-black/60">
            Takes 30 seconds. We’ll reply if it’s a strong fit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
