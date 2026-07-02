import React from "react";
import { motion } from "framer-motion";
import { WHY_US } from "@/data/content";

const WhyChooseUs = () => {
  return (
    <section id="why-us" data-testid="why-us-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> Why choose us
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            Built for businesses that can&apos;t afford delays.
          </h2>
          <p className="mt-5 text-slate-600 text-[17px] max-w-2xl">
            Seven reasons enterprises across India trust Pramanik for moving their most important consignments.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              data-testid={`why-card-${i}`}
              className="group relative rounded-xl border border-slate-100 bg-white p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-slate-50 text-[#0B1F3A] border border-slate-100 transition-all duration-300 group-hover:bg-[#0B1F3A] group-hover:text-white group-hover:border-[#0B1F3A]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-[#0B1F3A]">{title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed text-[15px]">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
