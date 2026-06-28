"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaButton, reveal } from "./ui";

const points = ["Authentic Indian Taste", "Multi-Cuisine Options", "Professional Service Team"];

export function IndianTasteBanner() {
  return (
    <section className="relative grid overflow-hidden bg-maroon-banner px-5 py-9 text-white md:grid-cols-[1fr_1.1fr] md:px-16 lg:px-28">
      <div className="mandala-left opacity-45" />
      <motion.div className="relative z-10 max-w-xl" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={reveal}>
        <h2 className="font-display text-[clamp(2rem,3.2vw,3rem)] leading-none text-gold-soft">
          Indian Taste.
          <br />
          Professional Service.
        </h2>
        <p className="mt-4 text-sm leading-6 text-white/82">
          We bring the rich heritage of Indian cuisine together with world-class service, hygiene, and presentation to elevate your celebrations.
        </p>
        <div className="my-5 grid gap-3 text-xs font-bold text-white/82 sm:grid-cols-3">
          {points.map((point) => (
            <span key={point} className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-gold" />
              {point}
            </span>
          ))}
        </div>
        <CtaButton href="#quote" variant="gold" className="text-maroon-deep">
          Plan Your Event Menu <ArrowRight size={17} />
        </CtaButton>
      </motion.div>
      <div className="relative mt-7 min-h-56 md:mt-0">
        <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />
        <Image
          src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1100&q=80"
          alt="Premium Indian thali and serving dishes"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-full border border-gold/40 object-cover shadow-2xl"
        />
      </div>
    </section>
  );
}
