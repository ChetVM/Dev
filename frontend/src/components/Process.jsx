import React from "react";
import { motion } from "framer-motion";
import { PROCESS } from "@/data/content";
import { ArrowRight } from "lucide-react";

const Process = () => {
  return (
    <section id="process" data-testid="process-section" className="relative py-24 md:py-32 bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_30%_30%,rgba(0,82,204,0.30),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_80%_60%,rgba(255,140,0,0.18),transparent_60%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
            How It Works
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            From inquiry to delivery <br className="hidden md:block" />
            <span className="text-[#FF8C00]">in four simple steps.</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`process-step-${i}`}
              className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-extrabold text-white/15">{p.step}</span>
                {i < PROCESS.length - 1 && (
                  <ArrowRight className="hidden lg:block h-5 w-5 text-[#FF8C00]" />
                )}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-white/70 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
