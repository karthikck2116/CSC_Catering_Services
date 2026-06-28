"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { CtaButton, reveal, SectionTitle } from "./ui";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mandala-edges px-5 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Frequently Asked Questions" />
        <div className="grid gap-6 lg:grid-cols-[1fr_0.42fr]">
          <div className="grid gap-3 md:grid-cols-2">
            {siteConfig.faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.article
                  key={faq.question}
                  className="rounded-lg border border-gold/30 bg-white/75 shadow-sm"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={reveal}
                  transition={{ delay: index * 0.04 }}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-black text-maroon"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-sm leading-6 text-muted">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
          <motion.aside
            className="rounded-lg border border-gold/40 bg-[#fff7e8] p-7 text-center shadow-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
          >
            <h3 className="font-display text-2xl text-maroon-deep">Still have questions?</h3>
            <p className="my-4 text-sm text-muted">Chat with us on WhatsApp or request a catering quote.</p>
            <CtaButton href="#quote" variant="gold" className="text-maroon-deep">
              Get Catering Quote <ArrowRight size={16} />
            </CtaButton>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
