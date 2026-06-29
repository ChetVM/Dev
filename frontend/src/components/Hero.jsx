import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, MapPin } from "lucide-react";
import { STATS } from "@/data/content";

const Counter = ({ to, suffix = "+", isText = false, duration = 1800 }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (isText) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration, isText]);

  return (
    <span ref={ref} className="tabular-nums">
      {isText ? to : val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-slate-950"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.pexels.com/photos/20922619/pexels-photo-20922619.jpeg"
          alt="Indian highway with cargo truck at twilight"
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/70 to-[#0052CC]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(255,140,0,0.18),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 pt-36 pb-16 md:pt-44 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur"
        >
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF8C00] pulse-dot" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
            PAN India · Transport Aggregator · Since Chandrapur
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 max-w-4xl font-display text-5xl md:text-6xl lg:text-[72px] font-extrabold leading-[1.05] tracking-tight text-white"
        >
          Reliable Logistics
          <br />
          <span className="text-white/90">Solutions Across </span>
          <span className="text-[#FF8C00]">India</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
        >
          From Chandrapur to every corner of India, we provide safe, fast and reliable transportation through our trusted network of verified transport partners.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#quote"
            data-testid="hero-get-quote-button"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF8C00] px-7 py-4 text-base font-semibold text-white shadow-[0_12px_30px_rgba(255,140,0,0.45)] transition-all hover:bg-white hover:text-[#0052CC] active:scale-[0.98]"
          >
            Get Free Quote
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="tel:+919876543210"
            data-testid="hero-call-now-button"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white hover:text-[#0052CC]"
          >
            <PhoneCall className="h-5 w-5" />
            Call Now
          </a>
          <div className="ml-2 hidden md:flex items-center gap-2 text-white/80 text-sm">
            <MapPin className="h-4 w-4" /> HQ: Chandrapur, Maharashtra
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-14 md:mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                data-testid={`hero-stat-${i}`}
                className={`p-6 md:p-8 ${
                  i !== STATS.length - 1 ? "md:border-r border-white/10" : ""
                } ${i < 2 ? "border-b md:border-b-0 border-white/10" : ""}`}
              >
                <div className="font-display text-3xl md:text-5xl font-extrabold text-white">
                  <Counter to={s.value} suffix={s.suffix} isText={s.isText} />
                </div>
                <div className="mt-2 text-xs md:text-sm font-semibold uppercase tracking-[0.12em] text-white/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
