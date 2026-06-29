import React from "react";
import { motion } from "framer-motion";
import { WHY_US } from "@/data/content";

const WhyChooseUs = () => {
  return (
    <section id="why-us" data-testid="why-us-section" className="py-24 md:py-32 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF3E5] text-[#FF8C00] text-xs font-bold uppercase tracking-[0.18em]">
            Why Choose Us
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Built for businesses that <span className="gradient-text">can’t afford delays.</span>
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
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
              className="group relative rounded-3xl border border-slate-100 bg-white p-8 shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052CC] to-[#003c99] text-white shadow-[0_8px_20px_rgba(0,82,204,0.25)] transition-all duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{desc}</p>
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
