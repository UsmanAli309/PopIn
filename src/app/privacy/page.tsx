import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy | Pop In",
  description: "How Pop In collects, uses, and protects your contact information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-20 text-zinc-950 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-wide text-zinc-400">
          — Legal
        </p>
        <h1 className="mt-3 text-4xl font-light tracking-tight text-zinc-950">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-zinc-500">
          Last updated: November 29, 2026
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-zinc-600">
          <section>
            <h2 className="text-base font-medium text-zinc-950">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a quote request on Pop In or message us via
              WhatsApp, we collect the information you voluntarily provide—such
              as your name, email address, phone/WhatsApp number, and project
              details.
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-zinc-950">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your details solely to respond to your inquiry, prepare
              project quotes, and communicate about our web development, Meta
              ads, and chatbot services. We do not sell or rent your personal
              data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-zinc-950">
              3. Third-Party Services
            </h2>
            <p className="mt-2">
              Form submissions are processed securely through Formspree, and
              site hosting is provided by Vercel. If you interact with our Meta
              ads or WhatsApp links, Meta&apos;s own privacy policies apply.
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-zinc-950">
              4. Contact &amp; Data Deletion
            </h2>
            <p className="mt-2">
              To request access to or deletion of your contact information,
              email us at{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-medium text-zinc-950 underline underline-offset-4"
              >
                {EMAIL}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-6">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}