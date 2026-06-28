"use client";

import { ReactNode, useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import type { Transition } from "framer-motion";

export const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

export const smoothTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

export function SectionTitle({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      className="section-rule mx-auto mb-7 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={reveal}
      transition={smoothTransition}
    >
      <h2 className={`font-display text-[clamp(1.15rem,1.8vw,1.55rem)] uppercase tracking-[0.18em] ${light ? "text-gold-soft" : "text-charcoal"}`}>
        {title}
      </h2>
      {subtitle ? <p className={`mx-auto mt-2 max-w-2xl text-sm ${light ? "text-white/70" : "text-muted"}`}>{subtitle}</p> : null}
    </motion.div>
  );
}

export function CtaButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "gold" | "outline" | "whatsapp";
  className?: string;
}) {
  const styles = {
    primary: "border-gold/45 bg-gradient-to-br from-maroon to-maroon-glow text-white",
    gold: "border-gold bg-gradient-to-br from-gold-soft to-gold text-maroon-deep",
    outline: "border-gold/50 bg-transparent text-gold-soft",
    whatsapp: "border-white/20 bg-leaf text-white",
  };

  return (
    <motion.a
      href={href}
      target={href.startsWith("https://wa.me") ? "_blank" : undefined}
      rel={href.startsWith("https://wa.me") ? "noopener noreferrer" : undefined}
      className={`shine inline-flex min-h-11 items-center justify-center gap-2 rounded border px-6 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 hover:shadow-xl ${styles[variant]} ${className}`}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toString());
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(count, Number(value), { duration: 1.25, ease: "easeOut" });
    return controls.stop;
  }, [count, inView, value]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}

export function CornerFrame() {
  return (
    <>
      <span className="corner corner-tl" />
      <span className="corner corner-tr" />
      <span className="corner corner-bl" />
      <span className="corner corner-br" />
    </>
  );
}
