"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { CtaButton, reveal, SectionTitle } from "./ui";

export function MenuShowcase() {
  return (
    <section id="menus" className="ornament-dark relative overflow-hidden border-y border-gold/30 bg-[radial-gradient(circle_at_50%_0%,rgba(215,168,74,0.1),transparent_35%),linear-gradient(120deg,#160307,#3a0710_45%,#110305)] px-5 py-12 text-center md:px-10">
      <SectionTitle light title="Exquisite Menus. Authentic Flavors." subtitle="Menus customized for your event type, guest count, taste preference, and budget." />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {siteConfig.menuCategories.map(({ title, image, tags }, index) => (
          <motion.article
            key={title}
            className="group relative min-h-44 overflow-hidden rounded-lg border border-gold/70 shadow-lg transition hover:border-gold hover:shadow-[0_0_28px_rgba(215,168,74,0.24)]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={{ delay: index * 0.05 }}
          >
            <Image src={image} alt={`${title} catering menu`} fill sizes="(max-width: 768px) 50vw, 17vw" className="object-cover transition duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/20 to-black/92" />
            <div className="absolute inset-x-0 bottom-0 z-10 translate-y-2 p-3 transition group-hover:translate-y-0">
              <h3 className="font-display text-base font-black text-white">{title}</h3>
              <div className="mt-2 flex justify-center gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded border border-gold/50 bg-black/35 px-2 py-0.5 text-[0.62rem] text-gold-soft">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-6">
        <CtaButton href="#quote">
          Explore Full Menu <ArrowRight size={17} />
        </CtaButton>
      </div>
    </section>
  );
}
