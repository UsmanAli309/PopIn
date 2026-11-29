import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ThreeStepsSection from "@/components/ThreeStepsSection";
import PricingAndContact from "@/components/PricingAndContact";

const capabilities = [
  {
    number: "01",
    title: "High-Speed Web Development",
    description:
      "Mobile-first Next.js websites and landing pages engineered for instant loading, clean SEO structure, and high conversion rates.",
    graphic: "bars",
  },
  {
    number: "02",
    title: "Meta Ad Funnels",
    description:
      "Targeted Facebook and Instagram campaigns paired with dedicated landing pages and Pixel/CAPI tracking to turn ad spend into qualified leads.",
    graphic: "nodes",
  },
  {
    number: "03",
    title: "Automated Lead Chatbots",
    description:
      "Smart WhatsApp and website chat flows that greet visitors instantly, qualify project budgets, and route hot inquiries directly to you.",
    graphic: "flow",
  },
  {
    number: "04",
    title: "Speed & Ongoing Optimization",
    description:
      "Continuous performance tuning, conversion improvements, and reliable support so your digital presence keeps compounding.",
    graphic: "shield",
  },
];

const conceptProjects = [
  {
    tag: "Concept project",
    title: "Modern Storefront & Checkout",
    summary:
      "Sub-second storefront architecture with streamlined product pages, instant cart drawer, and mobile-first checkout.",
    stack: "Next.js • Tailwind • Conversion UX",
    result: "Built for fast mobile checkout",
  },
  {
    tag: "Concept project",
    title: "Real Estate & Service Funnel",
    summary:
      "High-intent landing page wired with Meta Pixel events, instant WhatsApp routing, and spam-protected lead capture.",
    stack: "Landing Page • Meta Ads • Pixel CAPI",
    result: "Structured for lower cost-per-lead",
  },
  {
    tag: "Concept project",
    title: "24/7 Inquiry & Booking Chatbot",
    summary:
      "Automated conversation flow that answers FAQs, collects client requirements, and schedules discovery calls automatically.",
    stack: "WhatsApp Flow • Lead Qualification",
    result: "Zero missed after-hours inquiries",
  },
];

function CapabilityGraphic({ type }: { type: string }) {
  if (type === "bars") {
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 text-zinc-900">
        <rect
          x="8"
          y="8"
          width="64"
          height="48"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-zinc-300"
        />
        <rect x="16" y="18" width="44" height="4" rx="1" fill="currentColor" />
        <rect
          x="16"
          y="27"
          width="34"
          height="4"
          rx="1"
          fill="currentColor"
          opacity="0.7"
        />
        <rect
          x="16"
          y="36"
          width="26"
          height="4"
          rx="1"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          x="16"
          y="45"
          width="16"
          height="4"
          rx="1"
          fill="currentColor"
          opacity="0.25"
        />
      </svg>
    );
  }
  if (type === "nodes") {
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 text-zinc-900">
        {[
          [40, 12],
          [64, 24],
          [64, 44],
          [40, 54],
          [16, 44],
          [16, 24],
        ].map(([x, y], i) => (
          <g key={i}>
            <line
              x1="40"
              y1="32"
              x2={x}
              y2={y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-zinc-300"
            />
            <circle
              cx={x}
              cy={y}
              r="3.2"
              fill="#ffffff"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </g>
        ))}
        <circle cx="40" cy="32" r="7" fill="currentColor" />
      </svg>
    );
  }
  if (type === "flow") {
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 text-zinc-900">
        <rect
          x="8"
          y="20"
          width="24"
          height="24"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="48"
          y="20"
          width="24"
          height="24"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M32 32 H48"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <circle cx="20" cy="32" r="3" fill="currentColor" />
        <circle cx="60" cy="32" r="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 64" className="h-16 w-20 text-zinc-900">
      <path
        d="M40 8 L62 16 V32 C62 45 52 53 40 58 C28 53 18 45 18 32 V16 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M31 32 L37 38 L49 26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="bg-white text-zinc-950">
      {/* 1. HERO */}
      <Hero />

      {/* 2. CAPABILITIES */}
      <section id="services" className="scroll-mt-24 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-wide text-zinc-400">
              — Capabilities
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-[-0.03em] text-zinc-950 sm:text-6xl sm:leading-[1.06]">
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </h2>
          </Reveal>

          <div className="mt-16 divide-y divide-zinc-200/90 border-t border-b border-zinc-200/90">
            {capabilities.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 70}>
                <div className="grid items-center gap-6 py-12 transition-colors hover:bg-zinc-50/50 sm:grid-cols-12">
                  <div className="sm:col-span-1">
                    <span className="font-mono text-xs text-zinc-400">
                      {item.number}
                    </span>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="text-2xl font-normal tracking-tight text-zinc-950 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex sm:col-span-3 sm:justify-end">
                    <CapabilityGraphic type={item.graphic} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THREE STEPS */}
      <ThreeStepsSection />

      {/* 4. CONCEPT WORK */}
      <section
        id="work"
        className="scroll-mt-24 border-t border-zinc-200/80 bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-wide text-zinc-400">
              — Concept Work
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-[-0.03em] text-zinc-950 sm:text-5xl">
              Built to convert from day one.
            </h2>
            <p className="mt-3 max-w-xl text-zinc-500">
              Sample architectures showing how Pop In structures fast websites,
              Meta ad funnels, and automated lead flows.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {conceptProjects.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 80}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-400">
                  <div>
                    <span className="inline-block rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-medium text-zinc-600 uppercase">
                      {project.tag}
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight text-zinc-950">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-100 pt-4">
                    <p className="text-xs font-medium text-zinc-900">
                      {project.result}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-400">
                      {project.stack}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-zinc-200/80 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-2xl border border-zinc-200 bg-zinc-50/40 p-8 sm:p-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono text-xs tracking-wide text-zinc-400">
                  — Behind Pop In
                </p>
                <h2 className="mt-3 text-2xl font-light tracking-tight text-zinc-950 sm:text-3xl">
                  Direct work, no agency bloat.
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                  I&apos;m Usman Ali, founder of Pop In in Lahore. When you work
                  with us, you talk directly to the person building your
                  website, setting up your Meta ad tracking, and tuning your
                  lead flows—focused on clean code, fast load times, and clear
                  communication.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PRICING & CONTACT */}
      <PricingAndContact />
    </div>
  );
}