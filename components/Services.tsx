"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { CornerFrame, reveal, SectionTitle } from "./ui";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-14 md:px-10">
      <SectionTitle title="Our Catering Services" subtitle="Complete catering solutions for corporate events, family celebrations, weddings, poojas, bulk orders, and custom menus." />
      <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-6">
        {siteConfig.services.map(({ title, description, icon: Icon }, index) => (
          <motion.article
            key={title}
            className="group relative rounded-lg border border-gold/45 bg-[#fffaf0]/85 p-5 text-center shadow-sm transition hover:-translate-y-2 hover:border-gold hover:shadow-glow"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={{ delay: index * 0.05 }}
          >
            <CornerFrame />
            <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-gold/55 bg-maroon text-gold-soft transition group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(215,168,74,0.3)]">
              <Icon size={27} strokeWidth={1.55} />
            </span>
            <h3 className="font-display text-lg leading-tight text-maroon-deep">{title}</h3>
            <p className="mt-3 min-h-20 text-[0.78rem] leading-5 text-muted">{description}</p>
            <a className="mt-5 inline-flex items-center gap-1 text-xs font-black text-maroon" href="#quote">
              Explore Now <ArrowRight size={14} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
