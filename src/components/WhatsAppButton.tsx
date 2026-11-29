import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/config";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-emerald-500"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}