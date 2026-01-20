import React, { useMemo, useState } from "react";
import { ArrowRight, Sparkles, Info, BarChart3, TrendingUp } from "lucide-react";

/**
 * GrowthShowcase (SOLID CARD VERSION)
 * ✅ Solid color cards (no glass / no blur)
 * ✅ Tap a brand → becomes active + animates bars
 * ✅ Mobile: swipe cards + tap to activate
 * ✅ Details drawer updates based on active brand
 */

const ACCENT = "#F84994";

type Company = {
  name: string;
  logoText: string; // placeholder for now
  metricLabel: string;
  before: string;
  after: string;
  growth: string;
  barBefore: number;
  barAfter: number;
  insight: string;
  highlight: string;
};

// Solid palette for each card (loops if you add more)
const SOLID_COLORS = [
  { bg: "#FFF1F6", border: "#F84994" }, // pink
  { bg: "#E9F8FF", border: "#3AA6FF" }, // blue
  { bg: "#FFF7E0", border: "#FFB703" }, // yellow
  { bg: "#E9FFF7", border: "#00C2A8" }, // teal
];

const companies: Company[] = [
  {
    name: "Mamaearth",
    logoText: "mamaearth",
    metricLabel: "Revenue / Month",
    before: "₹2L",
    after: "₹51L",
    growth: "2400% Growth",
    barBefore: 12,
    barAfter: 86,
    insight: "Fixed funnel leaks + rebuilt creatives to match intent.",
    highlight: "Offer + landing alignment",
  },
  {
    name: "Dot & Key",
    logoText: "DOT & KEY",
    metricLabel: "Revenue / Month",
    before: "₹40L",
    after: "₹1.2Cr",
    growth: "175% Growth",
    barBefore: 38,
    barAfter: 78,
    insight: "New messaging angles + a test cadence that didn’t stop.",
    highlight: "Creative testing system",
  },
  {
    name: "Mother Sparsh",
    logoText: "MOTHER SPARSH",
    metricLabel: "ROAS",
    before: "0.9",
    after: "1.8",
    growth: "100% Growth",
    barBefore: 26,
    barAfter: 70,
    insight: "Killed weak ad sets, doubled down on winners.",
    highlight: "Spend reallocation",
  },
  {
    name: "Vahdam",
    logoText: "VAHDAM",
    metricLabel: "ROAS Domestic",
    before: "1.2",
    after: "1.7",
    growth: "41% Growth",
    barBefore: 54,
    barAfter: 72,
    insight: "Simplified the offer + tightened landing page flow.",
    highlight: "LP conversion lift",
  },
];

const GrowthShowcase = () => {
  const [active, setActive] = useState(0);
  const activeCompany = useMemo(() => companies[active], [active]);

  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-7 sm:mb-10">
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
            Proof &gt; promises
          </p>

          <h2 className="font-science mt-2 text-2xl sm:text-4xl font-bold text-foreground">
            Growth We Shipped
          </h2>

          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Tap any brand to animate the results + see what changed behind the
            scenes.
          </p>
        </div>

        {/* Container */}
        <div className="rounded-[28px] border border-border/50 bg-card/20 shadow-soft overflow-hidden">
          {/* Top meta row */}
          <div className="px-4 sm:px-6 pt-5 sm:pt-6 pb-4 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4" style={{ color: ACCENT }} />
              <span className="text-xs sm:text-sm">
                Tap to compare • Active brand animates
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span>Before vs After</span>
            </div>
          </div>

          <div className="px-4 sm:px-6 pb-6">
            {/* Desktop grid */}
            <div className="hidden md:grid grid-cols-4 gap-4">
              {companies.map((c, idx) => (
                <SolidCard
                  key={c.name}
                  company={c}
                  idx={idx}
                  active={active}
                  onSelect={() => setActive(idx)}
                />
              ))}
            </div>

            {/* Mobile swipe cards */}
            <div className="md:hidden">
              <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory">
                {companies.map((c, idx) => (
                  <div key={c.name} className="min-w-[86%] snap-center">
                    <SolidCard
                      company={c}
                      idx={idx}
                      active={active}
                      onSelect={() => setActive(idx)}
                      mobile
                    />
                  </div>
                ))}
              </div>

              
            </div>

            {/* Details drawer */}
            <div className="mt-5 sm:mt-6 rounded-2xl border border-border/50 bg-background p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: ACCENT }}
                    />
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">
                      {activeCompany.name} — what changed
                    </h3>
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {activeCompany.insight}
                  </p>
                </div>

                <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                  <Info className="h-4 w-4" />
                  <span>placeholder insight</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full bg-muted/40 border border-border/50 text-xs text-muted-foreground">
                  Focus:{" "}
                  <span className="font-semibold text-foreground">
                    {activeCompany.highlight}
                  </span>
                </span>

                <span className="px-3 py-1.5 rounded-full bg-muted/40 border border-border/50 text-xs text-muted-foreground">
                  Metric:{" "}
                  <span className="font-semibold text-foreground">
                    {activeCompany.metricLabel}
                  </span>
                </span>

                <span className="px-3 py-1.5 rounded-full bg-muted/40 border border-border/50 text-xs">
                  <span className="font-semibold" style={{ color: ACCENT }}>
                    {activeCompany.growth}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-xs text-muted-foreground">
          *random placeholder numbers for now — swap with real case studies later.
        </div>
      </div>
    </section>
  );
};

function SolidCard({
  company,
  idx,
  active,
  onSelect,
  mobile,
}: {
  company: Company;
  idx: number;
  active: number;
  onSelect: () => void;
  mobile?: boolean;
}) {
  const colors = SOLID_COLORS[idx % SOLID_COLORS.length];
  const isActive = idx === active;

  return (
    <button
      onClick={onSelect}
      className={[
        "w-full text-left rounded-2xl transition-all duration-300",
        "p-5",
        "cursor-pointer select-none",
        "hover:-translate-y-1",
        isActive ? "ring-0" : "",
      ].join(" ")}
      style={{
        backgroundColor: colors.bg,
        border: `2px solid ${isActive ? colors.border : "transparent"}`,
        boxShadow: isActive
          ? "0 18px 45px rgba(0,0,0,0.15)"
          : "0 8px 24px rgba(0,0,0,0.08)",
      }}
      aria-label={company.name}
    >
      <div className="flex items-center justify-between gap-2">
        <LogoBadge text={company.logoText} active={isActive} accent={colors.border} />

        {mobile ? (
          <span
            className="text-xs font-semibold"
            style={{ color: isActive ? ACCENT : "rgba(0,0,0,0.55)" }}
          >
            Tap
          </span>
        ) : (
          <ArrowRight
            className={[
              "h-4 w-4 transition-all",
              isActive ? "opacity-100" : "opacity-40",
            ].join(" ")}
            style={isActive ? { color: ACCENT } : undefined}
          />
        )}
      </div>

      <div className="mt-5">
        <BarsSolid
          before={company.barBefore}
          after={company.barAfter}
          active={isActive}
          accent={colors.border}
        />
        <Values before={company.before} after={company.after} />
      </div>

      <div className="mt-3">
        <div className="text-sm font-semibold text-foreground">
          {company.metricLabel}
        </div>
        <div className="text-xs text-foreground/70">{company.growth}</div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-foreground/60">
        <TrendingUp className="h-4 w-4" style={{ color: colors.border }} />
        <span>placeholder result snapshot</span>
      </div>
    </button>
  );
}

function LogoBadge({
  text,
  active,
  accent,
}: {
  text: string;
  active?: boolean;
  accent: string;
}) {
  return (
    <div
      className="w-fit rounded-full px-4 py-2"
      style={{
        backgroundColor: active ? accent : "rgba(17,24,39,0.86)",
        boxShadow: active ? "0 12px 30px rgba(0,0,0,0.12)" : "none",
      }}
    >
      <span className="text-sm font-semibold text-white">{text}</span>
    </div>
  );
}

function BarsSolid({
  before,
  after,
  active,
  accent,
}: {
  before: number;
  after: number;
  active?: boolean;
  accent: string;
}) {
  return (
    <div className="flex items-end justify-center gap-3 h-24">
      <div className="w-20 flex flex-col items-center">
        <div
          className="w-full rounded-md transition-all duration-700"
          style={{
            height: `${active ? before : Math.max(10, before - 12)}%`,
            backgroundColor: "rgba(0,0,0,0.20)",
          }}
        />
      </div>

      <div className="w-20 flex flex-col items-center">
        <div
          className="w-full rounded-md transition-all duration-700"
          style={{
            height: `${active ? after : Math.max(16, after - 18)}%`,
            backgroundColor: active ? accent : "rgba(0,0,0,0.65)",
          }}
        />
      </div>
    </div>
  );
}

function Values({ before, after }: { before: string; after: string }) {
  return (
    <div className="mt-3 flex items-center justify-center gap-6">
      <div className="text-center">
        <div className="text-[11px] text-foreground/55 uppercase tracking-[0.14em]">
          Before
        </div>
        <div className="text-sm font-semibold text-foreground/85">{before}</div>
      </div>

      <div className="text-center">
        <div className="text-[11px] text-foreground/55 uppercase tracking-[0.14em]">
          After
        </div>
        <div className="text-sm font-semibold text-foreground">{after}</div>
      </div>
    </div>
  );
}

export default GrowthShowcase;
