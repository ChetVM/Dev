import React from "react";
import { motion } from "framer-motion";
import { Truck } from "lucide-react";
import { TRUCKS } from "@/data/content";

const Fleet = () => {
  return (
    <section id="fleet" data-testid="fleet-section" className="relative py-24 md:py-32 bg-[#F8FAFC] overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              <span className="eyebrow-rule" /> Fleet Options
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1] max-w-3xl">
              The right truck for every load.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-lg">
            From small pickups to heavy trailers and containers — we arrange the most cost-effective vehicle for your tonnage, route and timeline.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {TRUCKS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 5) * 0.05 }}
              data-testid={`truck-card-${i}`}
              className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-slate-50 text-[#0B1F3A] border border-slate-100 transition-colors group-hover:bg-[#0B1F3A] group-hover:text-white group-hover:border-[#0B1F3A]">
                  <Truck className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {t.length}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[17px] font-semibold text-[#0B1F3A]">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{t.capacity}</p>
              <div className="mt-5 h-px w-full bg-slate-100" />
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">Available PAN India</span>
                <span className="text-[#F58220]">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
