"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Phone, Quote, Send, Star } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { CtaButton, reveal } from "./ui";

type FormErrors = Partial<Record<"fullName" | "phone" | "eventType" | "guests", string>>;

function isValidIndianPhone(value: string) {
  const normalized = value.replace(/[\s()-]/g, "");
  return /^(\+91|91)?[6-9]\d{9}$/.test(normalized);
}

export function TestimonialsEnquiry() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const testimonial = siteConfig.testimonials[testimonialIndex];

  function changeTestimonial(direction: number) {
    setTestimonialIndex((current) => (current + direction + siteConfig.testimonials.length) % siteConfig.testimonials.length);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const nextErrors: FormErrors = {};

    if (!data.fullName?.trim()) nextErrors.fullName = "Full name is required.";
    if (!data.phone?.trim()) nextErrors.phone = "Phone number is required.";
    else if (!isValidIndianPhone(data.phone)) nextErrors.phone = "Enter a valid Indian phone number.";
    if (!data.eventType?.trim()) nextErrors.eventType = "Please select an event type.";
    if (!data.guests?.trim()) nextErrors.guests = "Number of guests is required.";

    setErrors(nextErrors);
    setSuccess(false);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    // TODO: Connect this form to Google Sheets using Next.js API route later.
    window.setTimeout(() => {
      console.info("CSC Catering Services enquiry ready for future Google Sheets API route:", data);
      setSubmitting(false);
      setSuccess(true);
      form.reset();
    }, 650);
  }

  return (
    <section id="quote" className="bg-maroon px-3 py-0 md:px-6">
      <div className="mx-auto grid max-w-[1320px] gap-0 rounded-lg border border-gold/55 bg-ivory p-2 shadow-2xl xl:grid-cols-[0.9fr_1.55fr_0.9fr]">
        <motion.article
          id="testimonials"
          className="order-2 relative overflow-hidden rounded-lg border border-gold/30 bg-[#fff8ea] p-7 xl:order-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <p className="mb-4 text-center text-xs font-black uppercase tracking-[0.16em] text-maroon">What Our Clients Say</p>
          <div className="ornament-divider mx-auto mb-6" />
          <Quote className="mb-3 text-gold" size={38} />
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28 }}
            >
              <p className="min-h-24 text-sm leading-6 text-muted">{testimonial.quote}</p>
              <div className="mt-4 flex text-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={15} fill="currentColor" />
                ))}
              </div>
              <strong className="mt-3 block text-maroon-deep">{testimonial.name}</strong>
              <span className="text-sm text-muted">{testimonial.role}</span>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center justify-between">
            <button className="flex size-9 items-center justify-center rounded-full bg-gold text-maroon-deep" type="button" aria-label="Previous testimonial" onClick={() => changeTestimonial(-1)}>
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {siteConfig.testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  onClick={() => setTestimonialIndex(index)}
                  className={`size-2.5 rounded-full ${index === testimonialIndex ? "bg-maroon" : "bg-gold/45"}`}
                />
              ))}
            </div>
            <button className="flex size-9 items-center justify-center rounded-full bg-gold text-maroon-deep" type="button" aria-label="Next testimonial" onClick={() => changeTestimonial(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.article>

        <motion.form
          onSubmit={handleSubmit}
          className="order-1 grid gap-3 rounded-lg border border-gold/35 bg-white/80 p-6 text-center md:p-8 xl:order-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          noValidate
        >
          <h2 className="font-display text-2xl uppercase tracking-[0.16em] text-maroon-deep">Get a Catering Quote</h2>
          <p className="text-sm text-muted">Tell us your event details and we&apos;ll get back with the best catering options.</p>
          <div className="grid gap-3 md:grid-cols-2">
            <FieldError error={errors.fullName}><input name="fullName" type="text" autoComplete="name" placeholder="Full Name *" /></FieldError>
            <FieldError error={errors.phone}><input name="phone" type="tel" autoComplete="tel" placeholder="Phone Number *" /></FieldError>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input name="email" type="email" autoComplete="email" placeholder="Email Address" />
            <FieldError error={errors.eventType}>
              <select name="eventType" defaultValue="">
                <option value="">Event Type *</option>
                <option>Corporate Event</option>
                <option>Office Lunch</option>
                <option>Wedding</option>
                <option>Birthday Party</option>
                <option>Housewarming / Pooja</option>
                <option>Family Function</option>
                <option>Bulk Food Order</option>
                <option>Other</option>
              </select>
            </FieldError>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input name="eventDate" type="date" />
            <input name="location" type="text" placeholder="Event Location" />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <FieldError error={errors.guests}><input name="guests" type="number" min="1" inputMode="numeric" placeholder="Number of Guests *" /></FieldError>
            <select name="foodPreference" defaultValue="">
              <option value="">Food Preference</option>
              <option>Veg</option>
              <option>Non-Veg</option>
              <option>Both</option>
              <option>Custom</option>
            </select>
          </div>
          <textarea name="message" rows={4} placeholder="Message / Menu Requirement" />
          {success ? (
            <p className="rounded border border-leaf/30 bg-leaf/10 p-2 text-sm font-bold text-leaf">
              Thank you! Your enquiry has been received. CSC Catering Services will contact you shortly.
            </p>
          ) : null}
          <button
            className="shine mx-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-gold/45 bg-gradient-to-br from-maroon to-maroon-glow px-7 py-3 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Enquiry"} <Send size={16} />
          </button>
        </motion.form>

        <motion.article
          className="order-3 m-4 flex min-h-64 flex-col items-center justify-center rounded-lg border border-gold/35 bg-[radial-gradient(circle_at_50%_0%,rgba(215,168,74,0.18),transparent_45%),linear-gradient(145deg,#5a1018,#310b11)] p-7 text-center text-white shadow-xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <span className="mb-4 flex size-20 items-center justify-center rounded-full border-4 border-gold/40 bg-leaf text-white shadow-[0_0_30px_rgba(21,148,71,0.35)]">
            <MessageCircle size={38} />
          </span>
          <h2 className="font-display text-2xl">
            Quick &amp; Easy
            <br />
            Connect on WhatsApp
          </h2>
          <p className="mt-3 text-sm text-white/75">Chat directly with our team for instant assistance.</p>
          <div className="mt-5">
            <CtaButton href={whatsappUrl} variant="whatsapp">
              <MessageCircle size={17} /> Chat on WhatsApp
            </CtaButton>
          </div>
          <p className="mt-4 text-xs text-white/62">Fastest response on WhatsApp</p>
        </motion.article>
      </div>
    </section>
  );
}

function FieldError({ children, error }: { children: React.ReactNode; error?: string }) {
  return (
    <label className="block text-left">
      {children}
      {error ? <span className="mt-1 block text-xs font-bold text-red-700">{error}</span> : null}
    </label>
  );
}
