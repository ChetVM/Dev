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
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> Who we are
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            A trusted logistics aggregator, <br className="hidden md:block" />
            built on relationships — not assets.
          </h2>
          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            Pramanik Logistics is one of the leading transport aggregators based in Chandrapur, Maharashtra. For more than <strong className="text-[#0B1F3A]">25 years</strong>, we have been supplying paper from <strong className="text-[#0B1F3A]">Ballarpur Paper Mill</strong> to customers across India through our trusted network of transport partners.
          </p>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed">
            Our biggest strength lies in long-standing market relationships, transparent communication, and dependable logistics solutions. Led by <strong className="text-[#0B1F3A]">Vikas Mohitkar</strong> and <strong className="text-[#0B1F3A]">Subhash Paunkar</strong>, we arrange the right truck at the right price — coordinated end-to-end by our experienced team.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {points.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4 shadow-card">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-50 text-[#0B1F3A] border border-slate-100">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-[#0B1F3A]">{label}</span>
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
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-card">
            <img
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80"
              alt="Warehouse and logistics infrastructure"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/25 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-4 md:-left-10 w-[260px] rounded-lg bg-white p-5 shadow-card-hover border border-slate-100">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Since</div>
            <div className="mt-1 font-display text-3xl font-bold text-[#0B1F3A]">25+ Years</div>
            <div className="text-sm text-slate-500 mt-1">Moving paper from Ballarpur across India</div>
          </div>
          <div className="absolute -top-6 -right-4 md:-right-10 w-[220px] rounded-lg bg-[#0B1F3A] p-5 shadow-card-hover text-white">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Network</div>
            <div className="mt-1 font-display text-3xl font-bold">100+</div>
            <div className="text-sm text-white/70 mt-1">Trusted transport partners</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
