"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import type { GalleryImage } from "@/config/siteConfig";
import { CtaButton, reveal, SectionTitle } from "./ui";

const filters = ["All", "Events", "Corporate", "Food", "Desserts", "Beverages"] as const;

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleImages = useMemo(
    () => siteConfig.galleryImages.filter((image) => activeFilter === "All" || image.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex((current) => (current === null ? current : (current + 1) % visibleImages.length));
      if (event.key === "ArrowLeft") setLightboxIndex((current) => (current === null ? current : (current - 1 + visibleImages.length) % visibleImages.length));
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [lightboxIndex, visibleImages.length]);

  const lightbox = lightboxIndex === null ? null : visibleImages[lightboxIndex];

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-14 md:px-10">
      <SectionTitle title="Moments We've Catered" subtitle="A glimpse of our food, presentation, and event catering experiences." />
      <div className="mb-5 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-5 py-1.5 text-xs font-black transition ${
              activeFilter === filter ? "border-gold bg-gold text-maroon-deep" : "border-gold/30 bg-white/60 text-maroon hover:border-gold"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visibleImages.map((image, index) => (
            <motion.button
              layout
              key={image.title}
              type="button"
              className="group relative min-h-36 overflow-hidden rounded-lg border border-transparent shadow-sm transition hover:border-gold"
              onClick={() => setLightboxIndex(index)}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.96 }}
              variants={reveal}
              transition={{ delay: index * 0.04 }}
            >
              <Image src={image.image} alt={image.title} fill sizes="(max-width: 768px) 50vw, 17vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-b from-transparent to-maroon-deep/80 opacity-0 transition group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-3 translate-y-4 text-center font-display text-sm font-black text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                {image.title}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-7 flex justify-center">
        <CtaButton href="#contact" variant="gold" className="text-maroon-deep">
          View More Photos <ArrowRight size={16} />
        </CtaButton>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-gold text-maroon-deep"
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxIndex(null)}
            >
              <X />
            </button>
            <button
              className="absolute left-4 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/80 text-gold"
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((current) => (current === null ? current : (current - 1 + visibleImages.length) % visibleImages.length));
              }}
            >
              <ChevronLeft />
            </button>
            <button
              className="absolute right-4 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/80 text-gold"
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex((current) => (current === null ? current : (current + 1) % visibleImages.length));
              }}
            >
              <ChevronRight />
            </button>
            <motion.div
              className="relative h-[80vh] w-[min(1100px,92vw)] overflow-hidden rounded-lg border border-gold"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={lightbox.image} alt={lightbox.title} fill sizes="92vw" className="object-contain" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
