"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

const chartData = [
  { month: "Month 1", leads: 28, speed: 94 },
  { month: "Month 2", leads: 46, speed: 96 },
  { month: "Month 3", leads: 64, speed: 97 },
  { month: "Month 4", leads: 89, speed: 98 },
  { month: "Month 5", leads: 118, speed: 99 },
  { month: "Month 6", leads: 152, speed: 99 },
];

const regions = [
  { city: "Lahore", region: "HQ • Pakistan", metric: "14 launches" },
  { city: "Dubai", region: "UAE", metric: "9 launches" },
  { city: "London", region: "United Kingdom", metric: "7 launches" },
  { city: "New York", region: "United States", metric: "5 launches" },
  { city: "Toronto", region: "Canada", metric: "3 launches" },
];

function useCountUp(target: number, start: boolean, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId = 0;
    const startTime = performance.now();

    function step(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, duration]);

  return value;
}

export default function LiveMetricsGraph() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [activePoint, setActivePoint] = useState(chartData.length - 1);
  const [activeRegion, setActiveRegion] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRegion((prev) => (prev + 1) % regions.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const websitesCount = useCountUp(38, inView);
  const clientsCount = useCountUp(26, inView);
  const satisfactionCount = useCountUp(98, inView);

  // Build SVG polyline coordinates for the conversion graph
  const svgWidth = 420;
  const svgHeight = 140;
  const padX = 20;
  const padY = 18;
  const maxLeads = 165;

  const coords = chartData.map((d, i) => {
    const x = padX + (i / (chartData.length - 1)) * (svgWidth - padX * 2);
    const y = svgHeight - padY - (d.leads / maxLeads) * (svgHeight - padY * 2);
    return { ...d, x, y };
  });

  const linePath = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const areaPath = `${padX},${svgHeight - padY} ${linePath} ${
    svgWidth - padX
  },${svgHeight - padY}`;

  return (
    <section
      ref={sectionRef}
      className="border-t border-zinc-200/80 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Headline + Animated Live Metrics */}
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs tracking-wide text-zinc-400">
              — Live Metrics &amp; Reach
            </p>
            <h2 className="mt-4 text-4xl font-light tracking-[-0.03em] text-zinc-950 sm:text-6xl sm:leading-[1.06]">
              Global by
              <br />
              default.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-500">
              Built in Lahore, engineered for speed worldwide. Every website and
              Meta ad funnel is tracked for real lead volume and sub-second load
              times.
            </p>

            {/* 3 Live Counting Metrics */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-zinc-200 pt-8">
              <div>
                <p className="text-3xl font-light tracking-tight text-zinc-950 sm:text-5xl">
                  {websitesCount}+
                </p>
                <p className="mt-2 text-xs text-zinc-500">Websites Built</p>
              </div>
              <div>
                <p className="text-3xl font-light tracking-tight text-zinc-950 sm:text-5xl">
                  {clientsCount}+
                </p>
                <p className="mt-2 text-xs text-zinc-500">Successful Clients</p>
              </div>
              <div>
                <p className="text-3xl font-light tracking-tight text-zinc-950 sm:text-5xl">
                  {satisfactionCount}%
                </p>
                <p className="mt-2 text-xs text-zinc-500">On-Time Delivery</p>
              </div>
            </div>

            {/* Interactive Conversion Lift Graph */}
            <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-zinc-950">
                    Typical Funnel Lead Growth
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Hover or tap points to inspect monthly leads
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-zinc-950">
                    {coords[activePoint].leads} leads/mo
                  </p>
                  <p className="font-mono text-[10px] text-emerald-600">
                    {coords[activePoint].month} • {coords[activePoint].speed}{" "}
                    Speed Score
                  </p>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="mt-4 h-36 w-full overflow-visible"
                role="img"
                aria-label="Conversion growth graph over 6 months"
              >
                <defs>
                  <linearGradient id="leadFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#18181b" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#18181b" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal grid lines */}
                {[0.25, 0.5, 0.75].map((ratio) => (
                  <line
                    key={ratio}
                    x1={padX}
                    x2={svgWidth - padX}
                    y1={padY + ratio * (svgHeight - padY * 2)}
                    y2={padY + ratio * (svgHeight - padY * 2)}
                    stroke="#e4e4e7"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Area & Line */}
                <polygon points={areaPath} fill="url(#leadFill)" />
                <polyline
                  fill="none"
                  stroke="#09090b"
                  strokeWidth="2"
                  points={linePath}
                />

                {/* Interactive Data Points */}
                {coords.map((pt, idx) => {
                  const isSelected = idx === activePoint;
                  return (
                    <g
                      key={pt.month}
                      onMouseEnter={() => setActivePoint(idx)}
                      onClick={() => setActivePoint(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected ? 5 : 3.5}
                        fill={isSelected ? "#09090b" : "#ffffff"}
                        stroke="#09090b"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="mt-1 flex justify-between px-2 font-mono text-[10px] text-zinc-400">
                {chartData.map((d) => (
                  <span key={d.month}>{d.month.replace("Month ", "M")}</span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Live Client Delivery Card (Matches Video Edge Network Card) */}
          <Reveal delay={140} className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-white">
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
                <span className="text-xs font-medium text-zinc-600">
                  Client Delivery Network
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Accepting new projects
                </span>
              </div>

              <div className="divide-y divide-zinc-100">
                {regions.map((item, idx) => {
                  const isActive = idx === activeRegion;
                  return (
                    <button
                      key={item.city}
                      type="button"
                      onClick={() => setActiveRegion(idx)}
                      className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors ${
                        isActive ? "bg-zinc-50/90" : "hover:bg-zinc-50/50"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive ? "bg-zinc-950" : "bg-zinc-300"
                          }`}
                        />
                        <div>
                          <p className="text-sm font-medium text-zinc-950">
                            {item.city}
                          </p>
                          <p className="text-xs text-zinc-400">{item.region}</p>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-zinc-500">
                        {item.metric}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}