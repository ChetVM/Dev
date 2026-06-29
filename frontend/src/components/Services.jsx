import React from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

const Services = () => {
  return (
    <section id="services" data-testid="services-section" className="py-24 md:py-32 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF3E5] text-[#FF8C00] text-xs font-bold uppercase tracking-[0.18em]">
              Services
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight max-w-3xl">
              End-to-end transportation, <span className="gradient-text">tailored to your business.</span>
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-lg">
            Whether you need a single truck or a dedicated fleet, we arrange the right vehicle for every consignment — from express deliveries to industrial movement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              data-testid={`service-card-${i}`}
              className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-hover hover:border-[#0052CC]/20"
            >
              <div className="absolute top-6 right-6 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                <ArrowUpRight className="h-5 w-5 text-[#0052CC]" />
              </div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F0FF] text-[#0052CC] transition-all duration-300 group-hover:bg-[#0052CC] group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{desc}</p>
              <div className="mt-6 h-[2px] w-12 bg-gradient-to-r from-[#0052CC] to-[#FF8C00] transition-all duration-300 group-hover:w-24" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
