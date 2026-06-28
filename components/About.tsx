"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { CornerFrame, CountUp, CtaButton, reveal } from "./ui";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[radial-gradient(circle_at_72%_50%,rgba(215,168,74,0.08),transparent_28%),linear-gradient(120deg,#230409,#4a0a13_48%,#170407)] px-5 py-14 text-white md:px-10 xl:py-20">
      <div className="mandala-right opacity-35" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
          <div className="relative rounded-xl border border-gold/70 p-1 shadow-2xl">
            <CornerFrame />
            <Image src={siteConfig.heroImage} alt="Luxury Indian buffet setup by CSC Catering Services" width={900} height={560} className="aspect-[1.58/1] rounded-lg object-cover" />
            <div className="absolute -bottom-3 -left-3 rounded-br-2xl rounded-tl border border-gold bg-maroon px-5 py-3 text-center font-display text-white shadow-xl">
              <span className="block text-xs">Since</span>
              <strong className="text-2xl leading-none">2019</strong>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 rounded-lg border border-gold/30 bg-black/20 md:grid-cols-4">
            {siteConfig.aboutChips.map(({ title, icon: Icon }) => (
              <div key={title} className="flex items-center gap-2 border-b border-r border-gold/20 p-3 text-xs font-bold text-white/82 last:border-r-0 md:border-b-0">
                <Icon size={18} className="text-gold" />
                {title}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="relative z-10" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-gold">About CSC Catering Services</p>
          <h2 className="max-w-2xl font-display text-[clamp(2.05rem,3.7vw,3.2rem)] leading-tight text-white">
            We Serve Taste, Quality &amp; Memorable Experiences
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/76">
            CSC Catering Services provides professional catering solutions for weddings, corporate events, social gatherings, and private parties. From traditional Indian meals to multi-cuisine delicacies, we ensure every dish is crafted with perfection and served with warmth. Let us make your next event a celebration to remember.
          </p>
          <div className="my-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {siteConfig.aboutStats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex gap-2 border-gold/25 md:border-r md:last:border-r-0">
                <Icon size={20} className="mt-1 shrink-0 text-gold" />
                <div>
                  <strong className="block font-display text-2xl text-gold-soft"><CountUp value={value} />+</strong>
                  <span className="text-[0.7rem] text-white/68">{label}</span>
                </div>
              </div>
            ))}
          </div>
          <CtaButton href="#contact">
            Know More About Us <ArrowRight size={17} />
          </CtaButton>
        </motion.div>
      </div>
    </section>
  );
}
