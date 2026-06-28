"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="pulse-whatsapp group fixed bottom-24 right-4 z-40 flex size-14 items-center justify-center rounded-full border-2 border-white/90 bg-leaf text-white shadow-xl md:bottom-6 md:right-6"
      aria-label="Chat with CSC Catering Services on WhatsApp"
      whileHover={{ scale: 1.08 }}
    >
      <MessageCircle />
      <span className="pointer-events-none absolute right-16 hidden min-w-max rounded bg-maroon-deep px-3 py-1.5 text-xs font-bold text-gold-soft opacity-0 shadow-xl transition group-hover:opacity-100 md:block">
        Chat with us
      </span>
    </motion.a>
  );
}
