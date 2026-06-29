import React from "react";
import { motion } from "framer-motion";
import { Truck } from "lucide-react";
import { TRUCKS } from "@/data/content";

const Fleet = () => {
  return (
    <section id="fleet" data-testid="fleet-section" className="relative py-24 md:py-32 bg-white overflow-hidden">
      {/* subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_30%,#000,transparent_80%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5F0FF] text-[#0052CC] text-xs font-bold uppercase tracking-[0.18em]">
              Fleet Options
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight max-w-3xl">
              The right truck for <span className="gradient-text">every load.</span>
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
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-hover hover:border-[#0052CC]/20"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors group-hover:bg-[#0052CC]">
                  <Truck className="h-6 w-6" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  {t.length}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{t.capacity}</p>
              <div className="mt-5 h-px w-full bg-slate-100" />
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0052CC]">Available PAN India</span>
                <span className="text-slate-400">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
