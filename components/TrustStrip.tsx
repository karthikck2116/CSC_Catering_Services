"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { reveal } from "./ui";

export function TrustStrip() {
  return (
    <section className="mandala-edges border-b border-gold/20 bg-gradient-to-b from-white to-cream px-5 py-7 text-center shadow-sm">
      <h2 className="mb-2 font-display text-[clamp(1rem,1.8vw,1.45rem)] uppercase tracking-[0.2em] text-maroon-deep">
        Trusted by Families &amp; Businesses Across Bengaluru
      </h2>
      <div className="ornament-divider mx-auto mb-7" />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 md:grid-cols-5">
        {siteConfig.trustItems.map(({ title, icon: Icon }, index) => (
          <motion.article
            key={title}
            className="group border-gold/30 px-3 md:border-r md:last:border-r-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={reveal}
            transition={{ delay: index * 0.06 }}
          >
            <span className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full border border-gold/55 text-gold transition group-hover:-translate-y-1 group-hover:shadow-[0_0_22px_rgba(215,168,74,0.34)]">
              <Icon size={25} strokeWidth={1.45} />
            </span>
            <p className="font-display text-sm leading-tight">{title}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
