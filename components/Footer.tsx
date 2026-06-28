"use client";

import Image from "next/image";
import { ArrowRight, Facebook, Instagram, MessageCircle, Youtube } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { CtaButton } from "./ui";

export function Footer() {
  const ContactIcon = siteConfig.contactIcons;

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-gold/40 bg-[radial-gradient(circle_at_78%_48%,rgba(215,168,74,0.08),transparent_25%),linear-gradient(120deg,#120305,#090909)] px-5 py-10 text-white/75 md:px-12">
      <div className="mandala-right opacity-20" />
      <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-2 xl:grid-cols-[1.4fr_0.75fr_1fr_1.2fr_1.15fr]">
        <div>
          <a href="#home" className="mb-5 flex items-center gap-3">
            <span className="relative flex size-14 items-center justify-center rounded-full border border-gold/55 bg-ivory shadow-[0_0_22px_rgba(215,168,74,0.2)]">
              <Image src="/assets/csc-logo.png" alt="CSC Catering Services logo" fill sizes="56px" className="rounded-full object-contain p-0.5" />
            </span>
            <span>
              <strong className="block font-display text-3xl leading-none text-gold-soft">{siteConfig.shortName}</strong>
              <small className="text-xs uppercase tracking-[0.18em] text-gold">Catering Services</small>
            </span>
          </a>
          <p className="text-sm leading-6">
            Premium catering services for events, corporate gatherings, family functions, weddings, and bulk food orders.
          </p>
          <div className="mt-5 flex gap-3">
            <SocialIcon href={siteConfig.socialLinks.facebook} label="Facebook"><Facebook size={16} /></SocialIcon>
            <SocialIcon href={siteConfig.socialLinks.instagram} label="Instagram"><Instagram size={16} /></SocialIcon>
            <SocialIcon href={siteConfig.socialLinks.youtube} label="YouTube"><Youtube size={16} /></SocialIcon>
            <SocialIcon href={whatsappUrl} label="WhatsApp"><MessageCircle size={16} /></SocialIcon>
          </div>
        </div>
        <FooterLinks title="Quick Links" links={siteConfig.navItems.map(([label, id]) => [label, `#${id}`])} />
        <FooterLinks title="Our Services" links={siteConfig.services.map((service) => [service.title, "#services"])} />
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.15em] text-gold">Contact Us</h3>
          <p className="mb-2 flex gap-2 text-sm"><ContactIcon.phone size={16} className="text-gold" /> Phone: +91 XXXXX XXXXX</p>
          <p className="mb-2 flex gap-2 text-sm"><ContactIcon.whatsapp size={16} className="text-gold" /> WhatsApp: +91 XXXXX XXXXX</p>
          <p className="mb-2 flex gap-2 text-sm"><ContactIcon.email size={16} className="text-gold" /> {siteConfig.email}</p>
          <p className="mb-2 flex gap-2 text-sm"><ContactIcon.location size={16} className="text-gold" /> {siteConfig.location}</p>
          <p className="flex gap-2 text-sm"><ContactIcon.hours size={16} className="text-gold" /> {siteConfig.businessHours}</p>
        </div>
        <div className="border-gold/30 xl:border-l xl:pl-8">
          <h2 className="font-display text-3xl text-gold-soft">Let&apos;s make your next event extraordinary.</h2>
          <div className="mt-5">
            <CtaButton href="#quote" variant="gold" className="text-maroon-deep">
              Get Quote <ArrowRight size={16} />
            </CtaButton>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-9 max-w-7xl border-t border-white/10 pt-4 text-center text-sm text-white/55">
        © 2026 CSC Catering Services. All Rights Reserved.
      </p>
    </footer>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_0_18px_rgba(215,168,74,0.32)]"
    >
      {children}
    </a>
  );
}

function FooterLinks({ title, links }: { title: string; links: Array<readonly [string, string]> }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-black uppercase tracking-[0.15em] text-gold">{title}</h3>
      {links.map(([label, href]) => (
        <a key={`${title}-${label}`} href={href} className="footer-link mb-2 block text-sm text-white/75 transition hover:text-gold-soft">
          {label}
        </a>
      ))}
    </div>
  );
}
