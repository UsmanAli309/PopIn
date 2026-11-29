"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Check, Plus, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  EMAIL,
  FORMSPREE_ENDPOINT,
  WHATSAPP_NUMBER,
} from "@/lib/config";

const pricingTiers = [
  {
    name: "Starter Website",
    price: "Starting at $299",
    subtitle:
      "Ideal for startups and businesses needing a fast, credible web presence.",
    features: [
      "Custom responsive landing page or single-page site",
      "Mobile-first speed & clean modern UI",
      "Working contact form + WhatsApp integration",
      "On-page SEO & analytics setup",
    ],
    featured: false,
  },
  {
    name: "Business Website",
    price: "Starting at $599",
    subtitle:
      "Built for brands needing a complete multi-page website that converts visitors into clients.",
    features: [
      "Multi-page custom Next.js design & build",
      "Smooth animations & high performance scores",
      "Lead capture forms, CMS & instant WhatsApp routing",
      "Technical SEO, Speed Insights & post-launch support",
    ],
    featured: true,
  },
  {
    name: "Custom Web App",
    price: "Custom Quote",
    subtitle:
      "Tailored full-stack web applications, dashboards, and interactive platforms.",
    features: [
      "Custom architecture, authentication & database setup",
      "API integrations, booking flows, or client portals",
      "Scalable frontend & backend engineering",
      "Direct collaboration from Lahore worldwide",
    ],
    featured: false,
  },
];

const optionalAddOns = [
  {
    name: "Meta Ad Funnels",
    description:
      "Ad campaign setup, Pixel/CAPI tracking & conversion optimization.",
  },
  {
    name: "WhatsApp / Web Chatbot",
    description:
      "Automated 24/7 lead qualification and instant reply flows.",
  },
];

export default function PricingAndContact() {
  const [selectedService, setSelectedService] = useState("Business Website");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [companyTrap, setCompanyTrap] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  function handleSelectTier(tierName: string) {
    setSelectedService(tierName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  function toggleAddOn(addOnName: string) {
    setSelectedAddOns((prev) =>
      prev.includes(addOnName)
        ? prev.filter((item) => item !== addOnName)
        : [...prev, addOnName]
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (companyTrap.trim() !== "") {
      setStatus("success");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          contact,
          selectedService,
          addOns:
            selectedAddOns.length > 0 ? selectedAddOns.join(", ") : "None",
          message,
          agency: "Pop In",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setContact("");
        setMessage("");
        setSelectedAddOns([]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* PRICING */}
      <section
        id="pricing"
        className="scroll-mt-24 border-t border-zinc-200/80 bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-wide text-zinc-400">
              — Transparent Packages
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-[-0.03em] text-zinc-950 sm:text-5xl">
              Clear starting points.
            </h2>
            <p className="mt-3 max-w-xl text-zinc-500">
              Pick a web development tier to pre-fill your quote request—we
              tailor the final scope to your exact goals and market.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pricingTiers.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 80}>
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border p-7 transition ${
                    tier.featured
                      ? "border-zinc-950 bg-white ring-1 ring-zinc-950"
                      : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-medium text-zinc-950">
                        {tier.name}
                      </h3>
                      {tier.featured && (
                        <span className="rounded-full bg-zinc-950 px-2.5 py-0.5 text-[11px] font-medium text-white">
                          Recommended
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-3xl font-light tracking-tight text-zinc-950">
                      {tier.price}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      {tier.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectTier(tier.name)}
                    className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-4 py-3 text-sm font-medium transition ${
                      tier.featured
                        ? "bg-zinc-950 text-white hover:bg-zinc-800"
                        : "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50"
                    }`}
                  >
                    Select {tier.name}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* OPTIONAL ADD-ONS */}
          <Reveal delay={240}>
            <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Optional Add-Ons
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Need traffic or automation alongside your site? Bolt these
                    onto any package.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {optionalAddOns.map((addOn) => {
                    const isSelected = selectedAddOns.includes(addOn.name);
                    return (
                      <button
                        key={addOn.name}
                        type="button"
                        onClick={() => toggleAddOn(addOn.name)}
                        title={addOn.description}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                          isSelected
                            ? "border-zinc-950 bg-zinc-950 text-white"
                            : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400"
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                        {addOn.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-zinc-200/80 bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <p className="font-mono text-xs tracking-wide text-zinc-400">
                — Contact Pop In
              </p>
              <h2 className="mt-4 text-3xl font-light tracking-[-0.03em] text-zinc-950 sm:text-4xl">
                Ready to build something fast and profitable?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                Share your goals and we will reply with a clear roadmap,
                timeline, and quote within 24 hours. Based in Lahore, serving
                clients worldwide.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-5">
                <p className="text-xs font-medium text-zinc-900">
                  Prefer an instant reply?
                </p>
                <p className="text-xs text-zinc-500">
                  Message Pop In directly on WhatsApp or send an email.
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={`https://wa.me/971504812100?text=${encodeURIComponent(
                      `Hi Pop In, I'm interested in the ${selectedService} package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
                  >
                    Chat on WhatsApp (+971 50 481 2100)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hi Pop In, I'm interested in the ${selectedService} package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
                  >
                    Chat on WhatsApp (+92 306 3006111)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-950"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100} className="md:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyTrap}
                    onChange={(e) => setCompanyTrap(e.target.value)}
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-zinc-700">
                    Interested Package
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Starter Website",
                      "Business Website",
                      "Custom Web App",
                    ].map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setSelectedService(pkg)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                          selectedService === pkg
                            ? "bg-zinc-950 text-white"
                            : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                        }`}
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-zinc-700">
                    Optional Add-Ons{" "}
                    <span className="font-normal text-zinc-400">(optional)</span>
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {optionalAddOns.map((addOn) => {
                      const isSelected = selectedAddOns.includes(addOn.name);
                      return (
                        <button
                          key={addOn.name}
                          type="button"
                          onClick={() => toggleAddOn(addOn.name)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            isSelected
                              ? "bg-zinc-950 text-white"
                              : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                          }`}
                        >
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                          {addOn.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactInfo"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="contactInfo"
                      name="contact"
                      type="text"
                      required
                      placeholder="you@example.com or +971 50 481 2100"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your business, website goals, or features you need..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {status === "submitting" ? "Sending..." : "Get a Free Demo"}
                </button>

                {status === "success" && (
                  <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                    Thanks! Your inquiry for {selectedService} has been
                    received. We will reply shortly.
                  </p>
                )}

                {status === "error" && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    Something went wrong. Please message us on WhatsApp instead.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}