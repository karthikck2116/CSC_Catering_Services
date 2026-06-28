"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { CountUp, CtaButton, reveal } from "./ui";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[760px] flex-col justify-center overflow-hidden px-5 pb-9 pt-28 text-white md:min-h-[720px] md:px-12 lg:block lg:min-h-[620px] lg:pt-36 xl:px-20">
      <div className="hero-bg absolute inset-0">
        <Image src={siteConfig.heroImage} alt="Premium Indian catering buffet setup" fill priority sizes="100vw" className="object-cover object-center" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(215,168,74,0.16),transparent_24%),linear-gradient(90deg,rgba(18,4,7,0.96)_0%,rgba(46,10,12,0.82)_43%,rgba(7,5,4,0.18)_100%),linear-gradient(180deg,rgba(0,0,0,0.16),rgba(0,0,0,0.72))]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/50" />

      <motion.div className="relative z-10 w-full max-w-3xl lg:pt-0" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.11 } } }}>
        <motion.p variants={reveal} className="mb-4 flex items-center gap-3 text-xs font-black uppercase tracking-[0.14em] text-gold before:h-0.5 before:w-8 before:bg-gold after:h-0.5 after:w-8 after:bg-gold">
          Celebrate Every Moment
        </motion.p>
        <motion.h1 variants={reveal} className="font-display text-[clamp(2.35rem,10.5vw,5.75rem)] leading-[0.98] md:text-[clamp(3rem,5.8vw,5.75rem)]">
          Premium Catering for Unforgettable <span className="text-gold-soft">Events &amp; Corporate</span> Needs
        </motion.h1>
        <motion.p variants={reveal} className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
          Fresh ingredients, authentic flavors, and impeccable service to make your occasion truly extraordinary.
        </motion.p>
        <motion.div variants={reveal} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <CtaButton href="#quote">
            Get Catering Quote <ArrowRight size={17} />
          </CtaButton>
          <CtaButton href={whatsappUrl} variant="outline">
            <MessageCircle size={17} /> Chat on WhatsApp
          </CtaButton>
        </motion.div>
        <motion.div variants={reveal} className="mt-6 flex flex-wrap gap-3 text-[0.72rem] font-bold text-white/80">
          {siteConfig.heroBadges.map((badge) => (
            <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-black/25 px-3 py-1.5 backdrop-blur">
              <CheckCircle2 size={14} className="text-gold" />
              {badge}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 mt-8 grid w-full grid-cols-2 gap-0 overflow-hidden rounded border border-gold/45 bg-maroon-deep/78 shadow-2xl backdrop-blur md:w-[min(92vw,560px)] lg:absolute lg:bottom-6 lg:right-12 lg:mt-0 lg:grid-cols-4 xl:right-20"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {siteConfig.heroStats.map(({ value, label, icon: Icon }) => (
          <div key={label} className="grid grid-cols-[auto_1fr] items-center gap-x-3 border-b border-r border-gold/20 p-3 last:border-r-0 lg:border-b-0">
            <span className="row-span-2 flex size-9 items-center justify-center rounded-full text-gold">
              <Icon size={20} />
            </span>
            <strong className="font-display text-xl leading-none text-gold-soft">
              <CountUp value={value} />+
            </strong>
            <span className="text-[0.65rem] text-white/72">{label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
