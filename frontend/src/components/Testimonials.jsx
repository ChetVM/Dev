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
    <section id="testimonials" data-testid="testimonials-section" className="py-24 md:py-32 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF3E5] text-[#FF8C00] text-xs font-bold uppercase tracking-[0.18em]">
              Testimonials
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight max-w-3xl">
              Trusted by businesses <span className="gradient-text">across India.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              data-testid="testimonial-prev"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[#0052CC] hover:text-white hover:border-[#0052CC] transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              data-testid="testimonial-next"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[#0052CC] hover:text-white hover:border-[#0052CC] transition"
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
              className="relative rounded-3xl border border-slate-100 bg-white p-8 md:p-12 shadow-premium"
              data-testid="testimonial-card"
            >
              <Quote className="absolute top-8 right-8 h-16 w-16 text-[#0052CC]/10" />
              <div className="flex items-center gap-1 text-[#FF8C00]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-2xl md:text-3xl leading-snug text-slate-900 max-w-4xl">
                “{t.quote}”
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0052CC] text-white font-display font-bold text-lg">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">
                    {t.role} · {t.company}
                  </div>
                </div>
                <div className="ml-auto hidden md:inline-flex items-center px-3 py-1 rounded-full bg-[#E5F0FF] text-[#0052CC] text-xs font-bold uppercase tracking-[0.18em]">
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
                  i === idx ? "w-8 bg-[#0052CC]" : "w-3 bg-slate-300 hover:bg-slate-400"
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
