"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type Screen = {
  number: string;
  title: string;
  description: string;
  image: string;
  path: string;
  alt: string;
};

/** Native size of the screenshots (1600 × 1000 CSS px, captured at 2×) */
const SCREEN_WIDTH = 3200;
const SCREEN_HEIGHT = 2000;

const screens: Screen[] = [
  {
    number: "01",
    title: "Dashboard",
    description: "Visitors, pageviews, bounce rate and duration at a glance, compared with the previous period.",
    image: "/images/product/dashboard.webp",
    path: "app.trackspire.eu/dashboard/sites/1",
    alt: "Trackspire dashboard with visitor chart, top sources, top pages and live visitors",
  },
  {
    number: "02",
    title: "Sessions",
    description: "Every visit with entry page, location, browser and device. No names, no profiles.",
    image: "/images/product/sessions.webp",
    path: "app.trackspire.eu/dashboard/sites/1/sessions",
    alt: "Session list with entry page, city, browser, operating system and device",
  },
  {
    number: "03",
    title: "Journey",
    description: "See how visitors move through your site, step by step, from landing page to checkout.",
    image: "/images/product/journey.webp",
    path: "app.trackspire.eu/dashboard/sites/1/journey",
    alt: "Sankey diagram of navigation paths between pages",
  },
  {
    number: "04",
    title: "Funnels",
    description: "Put goals in order and find the step where visitors drop off.",
    image: "/images/product/funnels.webp",
    path: "app.trackspire.eu/dashboard/sites/1/funnels",
    alt: "Checkout funnel from product view to purchase with drop-off per step",
  },
  {
    number: "05",
    title: "Web Vitals",
    description: "LCP, INP, CLS, FCP and TTFB as p75 over time, broken down by page, browser and country.",
    image: "/images/product/web-vitals.webp",
    path: "app.trackspire.eu/dashboard/sites/1/web-vitals",
    alt: "Core Web Vitals overview with LCP chart and per-page table",
  },
  {
    number: "06",
    title: "World map",
    description: "Countries, regions, cities and languages on an interactive globe.",
    image: "/images/product/world-map.webp",
    path: "app.trackspire.eu/dashboard/sites/1/geo",
    alt: "Interactive globe with top countries, languages, regions and cities",
  },
];

export function ProductShowcaseSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const active = screens[activeIndex];

  return (
    <section id="product" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-12 h-px bg-foreground/30" />
              The product
            </span>
            <h2
              className={`text-6xl md:text-7xl lg:text-[88px] xl:text-[104px] font-display tracking-tight leading-[0.9] transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block lg:whitespace-nowrap">One dashboard.</span>
              <span className="block lg:whitespace-nowrap text-muted-foreground">Every answer.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-4">
            <p
              className={`text-xl text-muted-foreground leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Traffic, conversions and performance in one place. Clear enough for a quick look, deep enough for
              the questions that come after.
            </p>
          </div>
        </div>

        {/* Browser frame */}
        <div
          className={`relative border border-foreground/10 bg-black transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex items-center gap-4 px-4 py-3 border-b border-foreground/10">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
            </div>
            <span className="flex-1 min-w-0 truncate text-center font-mono text-xs text-muted-foreground">
              {active.path}
            </span>
            <span className="hidden sm:block w-[42px]" aria-hidden="true" />
          </div>

          {/* Click opens the screenshot in full size, mostly useful on small screens */}
          <a
            href={active.image}
            target="_blank"
            rel="noopener"
            aria-label={`Open ${active.title} screenshot in full size`}
            className="block relative aspect-[16/10] overflow-hidden"
          >
            {screens.map((screen, i) => (
              <img
                key={screen.number}
                src={screen.image}
                alt={screen.alt}
                width={SCREEN_WIDTH}
                height={SCREEN_HEIGHT}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                aria-hidden={i !== activeIndex}
                className={`absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-500 ${
                  i === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </a>
        </div>

        {/* Screen picker */}
        <div
          role="tablist"
          aria-label="Product screens"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-foreground/10 border-x border-b border-foreground/10"
        >
          {screens.map((screen, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={screen.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(i)}
                className={`relative flex flex-col items-start justify-start text-left p-5 lg:p-6 transition-colors ${
                  isActive ? "bg-secondary" : "bg-background hover:bg-card"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 h-px bg-foreground transition-all duration-500 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
                <span className="font-mono text-xs text-muted-foreground">{screen.number}</span>
                <span className={`block text-lg font-display mt-2 ${isActive ? "text-foreground" : "text-foreground/70"}`}>
                  {screen.title}
                </span>
                <span className="hidden lg:block text-sm text-muted-foreground leading-relaxed mt-2">
                  {screen.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Description on small screens + note */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="lg:hidden text-base text-muted-foreground leading-relaxed max-w-xl">{active.description}</p>
          <span className="font-mono text-xs text-muted-foreground">Real product, demo data.</span>
          <a
            href="https://app.trackspire.eu/register"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-foreground/70 transition-colors group"
          >
            Try it with your site
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
