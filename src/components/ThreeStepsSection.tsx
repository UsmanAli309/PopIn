"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const stepItems = [
  {
    roman: "I",
    title: "Audit & Conversion Blueprint",
    description:
      "We map your offer, audience, and competitors into a clear wireframe and Meta ad angle—no guesswork, no wasted ad spend.",
    timeline: "Days 1–2",
    deliverables: [
      "Page wireframe & clear copy structure",
      "Competitor & offer positioning notes",
      "Meta ad angle & audience targeting plan",
      "Fixed timeline and milestone checklist",
    ],
  },
  {
    roman: "II",
    title: "Build Site, Funnel & Chatbot",
    description:
      "We engineer your fast Next.js site, install Meta Pixel and CAPI tracking, and connect automated WhatsApp lead capture.",
    timeline: "Days 3–7",
    deliverables: [
      "Mobile-first Next.js & Tailwind website",
      "Meta Pixel + Conversions API setup",
      "Working quote form & WhatsApp lead routing",
      "Automated FAQ / lead-qualification chatbot",
    ],
  },
  {
    roman: "III",
    title: "Launch, Track & Scale",
    description:
      "Your site and ads go live cleanly. We monitor real conversion data, cut weak creatives, and scale what brings paying clients.",
    timeline: "Day 8+",
    deliverables: [
      "End-to-end mobile speed & form testing",
      "Live deployment on Vercel with SSL",
      "Real-time lead & ad performance tracking",
      "Post-launch tweaks based on user behavior",
    ],
  },
];

export default function ThreeStepsSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [userClicked, setUserClicked] = useState(false);

  useEffect(() => {
    if (userClicked) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stepItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [userClicked]);

  const current = stepItems[activeStep];

  return (
    <section
      id="process"
      className="scroll-mt-24 relative bg-[#0a0a0a] py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-wide text-zinc-500">
            — How Pop In Works
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl font-light tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.06]">
            Three steps.
            <br />
            Clear deliverables.
          </h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            {stepItems.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={step.roman}
                  type="button"
                  onClick={() => {
                    setActiveStep(index);
                    setUserClicked(true);
                  }}
                  className={`group relative flex w-full cursor-pointer items-start gap-6 border-l-2 py-6 pl-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-white opacity-100"
                      : "border-zinc-800 opacity-45 hover:border-zinc-600 hover:opacity-80"
                  }`}
                >
                  <span className="mt-1 w-6 shrink-0 font-mono text-xs text-zinc-400">
                    {step.roman}
                  </span>
                  <div>
                    <h3 className="text-xl font-normal tracking-tight text-white sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="pt-6 pl-6">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
              >
                Start Step I Today
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#111111] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <span className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  Step {current.roman} • What You Get
                </span>
                <span className="rounded-full border border-zinc-700 px-3 py-1 font-mono text-xs text-zinc-300">
                  {current.timeline}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-zinc-200 sm:text-base"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}