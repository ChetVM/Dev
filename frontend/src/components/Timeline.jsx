import React from "react";
import { motion } from "framer-motion";
import { TIMELINE } from "@/data/content";

const Timeline = () => {
  return (
    <section id="journey" data-testid="timeline-section" className="py-24 md:py-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> Our Journey
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            25+ years of moving India&apos;s paper supply chain.
          </h2>
          <p className="mt-5 text-slate-600 text-[17px] max-w-2xl">
            A quiet, dependable story of trust — built one dispatch at a time.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* vertical line for mobile / horizontal line for desktop */}
          <div className="hidden lg:block absolute top-[42px] left-[6%] right-[6%] h-px bg-slate-200" />
          <div className="lg:hidden absolute top-0 bottom-0 left-[22px] w-px bg-slate-200" />

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-6">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-testid={`timeline-item-${i}`}
                className="relative pl-14 lg:pl-0"
              >
                {/* dot */}
                <span className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-1 lg:top-9 inline-flex h-[14px] w-[14px] items-center justify-center rounded-full bg-white ring-4 ring-[#F58220]/15 border border-[#F58220]" />

                {/* year (desktop centered above line) */}
                <div className="hidden lg:flex items-center justify-center h-[42px] mb-6">
                  <span className="font-display text-lg font-bold text-[#0B1F3A]">{t.year}</span>
                </div>

                <div className="lg:text-center">
                  <span className="inline-block lg:hidden font-display text-lg font-bold text-[#0B1F3A]">{t.year}</span>
                  <h3 className="mt-1 lg:mt-2 font-display text-[17px] font-semibold text-[#0B1F3A]">{t.title}</h3>
                  <p className="mt-2 text-slate-600 text-[14.5px] leading-relaxed lg:px-2">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
