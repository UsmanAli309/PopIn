"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ParticleGlobe from "@/components/ParticleGlobe";

const phrases = ["convert.", "scale.", "grow."];

const tickerItems = [
  { label: "WEB DEV", value: "Next.js & React", sub: "FAST BUILDS" },
  { label: "META ADS", value: "Lead Funnels", sub: "PIXEL & CAPI" },
  { label: "CHATBOTS", value: "24/7 Replies", sub: "WHATSAPP FLOWS" },
  { label: "SPEED", value: "Mobile-First", sub: "CLEAN CODE" },
  { label: "REACH", value: "Lahore & Global", sub: "POP IN" },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % phrases.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-subtle-grid relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-zinc-200/60">
      <ParticleGlobe pulseKey={wordIndex} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pt-8 pb-8 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-wide text-zinc-400">
          — Based in Lahore, serving clients worldwide
        </p>

        <h1 className="mt-6 max-w-4xl text-5xl font-light tracking-[-0.04em] text-zinc-950 sm:text-7xl lg:text-[92px] lg:leading-[1.02]">
          Websites &amp; Meta ads
          <br />
          that{" "}
          <span className="relative inline-block pb-1.5">
            <span
              key={phrases[wordIndex]}
              className="animate-word-swap inline-block"
            >
              {phrases[wordIndex]}
            </span>
            <span className="absolute right-0 bottom-0 left-0 h-[7px] bg-zinc-200/90" />
          </span>
        </h1>

        <div className="mt-12 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-md text-base leading-relaxed text-zinc-500 sm:text-lg">
            Fast Next.js websites, targeted Meta ad funnels, and WhatsApp lead
            chatbots built to bring you paying customers.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:pr-12">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Request a Free Demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white/90 px-6 py-3 text-sm font-medium text-zinc-800 transition hover:border-zinc-300 hover:bg-white"
            >
              View Concept Work
            </Link>
          </div>
        </div>
      </div>

      {/* Seamless Bottom Ticker */}
      <div className="relative z-10 w-full overflow-hidden py-6">
        <div className="marquee-track flex flex-row flex-nowrap items-center">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 flex-row items-baseline gap-3.5 px-10 whitespace-nowrap"
            >
              <span className="text-2xl font-light tracking-tight text-zinc-950 sm:text-3xl">
                {item.value}
              </span>
              <div className="leading-tight">
                <p className="text-[11px] text-zinc-500">{item.label}</p>
                <p className="font-mono text-[10px] font-medium tracking-wider text-zinc-400 uppercase">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}