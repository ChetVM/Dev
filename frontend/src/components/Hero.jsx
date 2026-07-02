import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { STATS } from "@/data/content";

const Counter = ({ to, suffix = "+", isText = false, duration = 1600 }) => {
  const numericTo = typeof to === "number" ? to : 0;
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
            setVal(Math.floor(eased * numericTo));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [numericTo, duration, isText]);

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
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#0B1F3A]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.pexels.com/photos/20922619/pexels-photo-20922619.jpeg"
          alt="Cargo truck on Indian highway"
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0B1F3A]/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/85 via-[#0B1F3A]/55 to-transparent" />
        <div className="absolute inset-0 bg-hairline opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 pt-40 pb-16 md:pt-48 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70"
        >
          <span className="eyebrow-rule bg-[#F58220]" />
          Since 25 Years · Chandrapur, Maharashtra · Pan India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 max-w-4xl font-display text-[44px] sm:text-5xl md:text-6xl lg:text-[68px] font-bold leading-[1.05] tracking-[-0.03em] text-white"
        >
          Moving India&apos;s Paper Supply Chain{" "}
          <span className="font-serif-accent text-white/95">with Trust</span>
          <br />
          for Over 25 Years.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 max-w-2xl text-[17px] md:text-lg text-white/75 leading-relaxed"
        >
          For over 25 years, Pramanik Logistics has been supplying paper from
          Ballarpur Paper Mill to customers across India — through a trusted
          network of transport partners committed to safe, on-time delivery.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#quote"
            data-testid="hero-get-quote-button"
            className="group inline-flex items-center gap-2 rounded-md bg-[#F58220] px-7 py-3.5 text-[15px] font-semibold text-white shadow-cta transition-all duration-200 hover:bg-[#E27411] hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Free Quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="tel:+919923888616"
            data-testid="hero-call-now-button"
            className="inline-flex items-center gap-2 rounded-md border border-white/25 px-7 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-white hover:text-[#0B1F3A]"
          >
            <PhoneCall className="h-4 w-4" />
            Call +91 9923 888 616
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-16 md:mt-24 max-w-5xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-lg overflow-hidden">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                data-testid={`hero-stat-${i}`}
                className="bg-[#0B1F3A]/60 backdrop-blur-sm p-6 md:p-7"
              >
                <div className={`font-display font-bold text-white leading-none tracking-tight ${s.isText ? "text-2xl md:text-[30px]" : "text-3xl md:text-[42px]"}`}>
                  <Counter to={s.value} suffix={s.suffix} isText={s.isText} />
                </div>
                <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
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
