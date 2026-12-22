"use client";

import { business } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hello Ananthagirihills Amazing Camping! I would like to enquire about camping. Please share availability, package inclusions and booking details."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-[#25D366] px-4 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20BD5A] sm:bottom-7 sm:right-7 sm:min-h-12"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.02 3C8.86 3 3.04 8.81 3.04 15.96c0 2.28.6 4.5 1.73 6.47L3 29l6.73-1.76a12.94 12.94 0 0 0 6.28 1.62h.01c7.15 0 12.97-5.81 12.98-12.96A12.9 12.9 0 0 0 16.02 3Zm0 23.68h-.01c-1.94 0-3.84-.52-5.5-1.5l-.4-.23-4 .1 1.07-3.9-.26-.41a10.73 10.73 0 0 1-1.65-5.77c0-5.94 4.84-10.77 10.78-10.77 2.88 0 5.59 1.12 7.63 3.16a10.7 10.7 0 0 1 3.15 7.63c0 5.94-4.84 10.77-10.81 10.77Zm5.91-8.06c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.53-.53-.72-.54h-.61c-.21 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.48 4.84.76.33 1.35.53 1.81.68.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span>Chat with us</span>
    </a>
  );
}

