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
            <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              <span className="eyebrow-rule" /> Services
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1] max-w-3xl">
              End-to-end transportation, tailored to your business.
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
              className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="absolute top-6 right-6 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                <ArrowUpRight className="h-5 w-5 text-[#F58220]" />
              </div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-slate-50 text-[#0B1F3A] border border-slate-100 transition-all duration-300 group-hover:bg-[#0B1F3A] group-hover:text-white group-hover:border-[#0B1F3A]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-display text-[19px] font-semibold text-[#0B1F3A]">{title}</h3>
              <p className="mt-2.5 text-slate-600 leading-relaxed text-[15px]">{desc}</p>
              <div className="mt-6 h-px w-10 bg-[#F58220] transition-all duration-300 group-hover:w-16" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
