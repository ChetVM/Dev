import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Users, Globe2 } from "lucide-react";

const points = [
  { icon: ShieldCheck, label: "Verified Network" },
  { icon: Award, label: "Premium Standards" },
  { icon: Users, label: "Dedicated Coordinators" },
  { icon: Globe2, label: "PAN India Reach" },
];

const About = () => {
  return (
    <section id="about" data-testid="about-section" className="relative py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5F0FF] text-[#0052CC] text-xs font-bold uppercase tracking-[0.18em]">
            Who We Are
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            A trusted logistics aggregator <br className="hidden md:block" />
            <span className="gradient-text">built on relationships, not assets.</span>
          </h2>
          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            Pramanik Logistics is headquartered in Chandrapur, Maharashtra, and provides safe,
            reliable transportation services across India through a curated network of verified
            transport partners. We don’t own trucks — we own outcomes. Every shipment is matched
            with the right vehicle at the right price, coordinated end-to-end by our team.
          </p>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed">
            From steel coils and cement to agricultural produce, machinery and retail consignments,
            our model gives you the flexibility of asset-light logistics with the reliability of an
            enterprise-grade operation.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {points.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-premium">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F0FF] text-[#0052CC]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-slate-800">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-premium">
            <img
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80"
              alt="Warehouse and logistics infrastructure"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-4 md:-left-10 w-[260px] rounded-2xl bg-white p-5 shadow-[0_20px_40px_rgba(0,0,0,0.10)] border border-slate-100">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0052CC]">On-Time</div>
            <div className="mt-1 font-display text-3xl font-extrabold text-slate-900">98.6%</div>
            <div className="text-sm text-slate-500">SLA adherence across PAN India routes</div>
          </div>
          <div className="absolute -top-6 -right-4 md:-right-10 w-[220px] rounded-2xl bg-[#0F172A] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.15)] text-white">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C00]">Network</div>
            <div className="mt-1 font-display text-3xl font-extrabold">100+</div>
            <div className="text-sm text-white/70">Verified transport partners</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
