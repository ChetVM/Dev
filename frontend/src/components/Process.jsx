import React from "react";
import { motion } from "framer-motion";
import { PROCESS } from "@/data/content";

const Process = () => {
  return (
    <section id="process" data-testid="process-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> How it works
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            From inquiry to delivery — in four transparent steps.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* connecting line (desktop) */}
          <div className="hidden lg:block absolute top-9 left-[10%] right-[10%] h-px bg-slate-200" />

          {PROCESS.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              data-testid={`process-step-${i}`}
              className="relative"
            >
              <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-slate-200 shadow-card">
                <span className="font-display text-sm font-bold text-[#0B1F3A]">{p.step}</span>
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold text-[#0B1F3A]">{p.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed text-[15px]">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
