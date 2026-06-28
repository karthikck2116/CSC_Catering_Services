"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function MobileBottomCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-gold/40 bg-maroon-deep/96 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_34px_rgba(0,0,0,0.32)] backdrop-blur md:hidden">
      <a
        href={siteConfig.phoneHref}
        className="shine flex min-h-12 items-center justify-center gap-2 rounded border border-gold/50 bg-gradient-to-br from-maroon to-maroon-glow text-sm font-black text-gold-soft"
      >
        <Phone size={18} /> Call Now
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded border border-white/20 bg-leaf text-sm font-black text-white"
      >
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
