import Link from "next/link";
import { EMAIL, WHATSAPP_URL } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-14 text-sm text-zinc-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="text-lg font-medium tracking-tight text-zinc-950"
            >
              Pop In.
            </Link>
            <p className="mt-3 max-w-sm leading-relaxed text-zinc-500">
              High-converting websites, Meta ad funnels, and automated lead
              chatbots built for speed and measurable growth.
            </p>
            <p className="mt-3 text-xs font-medium text-zinc-700">
              Based in Lahore, serving clients worldwide.
            </p>
          </div>

          <div>
            <p className="font-semibold text-zinc-950">Navigation</p>
            <ul className="mt-3 space-y-2.5 text-zinc-500">
              <li>
                <Link href="/#services" className="hover:text-zinc-950">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-zinc-950">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-zinc-950">
                  Concept Work
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-zinc-950">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-zinc-950">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-zinc-950">Get in Touch</p>
            <ul className="mt-3 space-y-2.5 text-zinc-500">
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-zinc-950">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-950"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-zinc-950">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>© 2026 Pop In. All rights reserved.</p>
          <p>Web Development • Meta Ads • Chatbots</p>
        </div>
      </div>
    </footer>
  );
}