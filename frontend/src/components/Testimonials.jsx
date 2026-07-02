import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  const t = TESTIMONIALS[idx];

  return (
    <section id="testimonials" data-testid="testimonials-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              <span className="eyebrow-rule" /> Testimonials
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1] max-w-3xl">
              Trusted by businesses across India.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              data-testid="testimonial-prev"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-[#0B1F3A] hover:text-white hover:border-[#0B1F3A] transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              data-testid="testimonial-next"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-[#0B1F3A] hover:text-white hover:border-[#0B1F3A] transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-xl border border-slate-100 bg-white p-8 md:p-12 shadow-card"
              data-testid="testimonial-card"
            >
              <Quote className="absolute top-8 right-8 h-14 w-14 text-[#0B1F3A]/8" />
              <div className="flex items-center gap-1 text-[#F58220]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-2xl md:text-[28px] leading-[1.35] text-[#0B1F3A] max-w-4xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A] text-white font-display font-bold text-sm">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="font-semibold text-[#0B1F3A]">{t.name}</div>
                  <div className="text-sm text-slate-500">
                    {t.role} · {t.company}
                  </div>
                </div>
                <div className="ml-auto hidden md:inline-flex items-center px-3 py-1 rounded-md bg-slate-50 border border-slate-100 text-slate-600 text-[11px] font-semibold uppercase tracking-[0.18em]">
                  {t.industry}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Show testimonial ${i + 1}`}
                data-testid={`testimonial-dot-${i}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === idx ? "w-8 bg-[#0B1F3A]" : "w-3 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
