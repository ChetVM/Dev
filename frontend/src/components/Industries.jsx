import React from "react";
import { motion } from "framer-motion";
import { INDUSTRIES } from "@/data/content";

const Industries = () => {
  return (
    <section id="industries" data-testid="industries-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5F0FF] text-[#0052CC] text-xs font-bold uppercase tracking-[0.18em]">
              Industries We Serve
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight max-w-3xl">
              Trusted across India’s most <span className="gradient-text">demanding industries.</span>
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-lg">
            From heavy industrial movement to time-sensitive retail and pharma loads — our aggregator network adapts to every sector’s requirements.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <motion.a
              key={ind.name}
              href="#quote"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              data-testid={`industry-card-${i}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-100 shadow-premium"
            >
              <img
                src={ind.img}
                alt={ind.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl font-bold text-white">{ind.name}</h3>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8C00]">
                  Get a Quote →
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
