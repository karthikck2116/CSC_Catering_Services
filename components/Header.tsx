"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { CtaButton } from "./ui";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const sections = [...document.querySelectorAll<HTMLElement>("section[id], footer[id]")];
      const current = sections.filter((section) => section.getBoundingClientRect().top < 150).pop();
      setActive(current?.id ?? "home");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-[var(--header-height)] items-center justify-between gap-6 border-b border-gold/35 px-4 text-white transition md:px-10 xl:px-16 ${
        scrolled
          ? "bg-maroon-deep/88 shadow-2xl shadow-black/30 backdrop-blur-xl"
          : "bg-gradient-to-r from-maroon-deep via-[#2c070c]/95 to-[#160506]/90"
      }`}
    >
      <a href="#home" className="flex min-w-max items-center gap-3" aria-label={`${siteConfig.brandName} home`}>
        <span className="relative flex size-14 items-center justify-center rounded-full border border-gold/55 bg-ivory shadow-[0_0_22px_rgba(215,168,74,0.24)] md:size-16">
          <Image
            src="/assets/csc-logo.png"
            alt="CSC Catering Services logo"
            fill
            priority
            sizes="64px"
            className="rounded-full object-contain p-0.5"
          />
        </span>
        <span className="hidden sm:block">
          <strong className="block font-display text-2xl leading-none text-gold-soft md:text-3xl">{siteConfig.shortName}</strong>
          <small className="block text-[0.56rem] font-black uppercase tracking-[0.18em] text-gold md:text-[0.58rem]">Catering Services</small>
        </span>
      </a>

      <motion.nav
        className={`fixed right-0 top-0 z-40 flex h-svh w-[min(82vw,360px)] flex-col gap-6 border-l border-gold/40 bg-gradient-to-br from-maroon-deep to-black px-7 pt-28 shadow-2xl lg:static lg:h-auto lg:w-auto lg:translate-x-0 lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-none lg:bg-transparent lg:p-0 lg:shadow-none ${
          menuOpen ? "translate-x-0" : "translate-x-[105%]"
        }`}
        initial={false}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
      >
        {siteConfig.navItems.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setMenuOpen(false)}
            className={`nav-link relative text-sm font-extrabold text-white/90 transition lg:text-xs ${
              active === id ? "active text-gold-soft" : "hover:text-gold-soft"
            }`}
          >
            {label}
          </a>
        ))}
        <div className="mt-4 grid gap-3 lg:hidden">
          <CtaButton href="#quote" variant="gold" className="w-full text-maroon-deep" >
            Get Quote
          </CtaButton>
          <CtaButton href={whatsappUrl} variant="whatsapp" className="w-full">
            <MessageCircle size={17} /> WhatsApp
          </CtaButton>
        </div>
      </motion.nav>

      <div className="hidden items-center gap-4 xl:flex">
        <a href={siteConfig.phoneHref} className="flex items-center gap-2 text-sm font-extrabold">
          <span className="flex size-8 items-center justify-center rounded-full border border-gold text-gold">
            <Phone size={15} />
          </span>
          {siteConfig.phoneNumber}
        </a>
        <CtaButton href="#quote" variant="gold" className="min-h-10 px-7 text-maroon-deep">
          Get Quote
        </CtaButton>
      </div>

      <button
        type="button"
        className="relative z-50 flex size-11 items-center justify-center text-gold-soft lg:hidden"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
