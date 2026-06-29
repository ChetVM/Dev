import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/content";

const FAQ = () => {
  return (
    <section id="faq" data-testid="faq-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5F0FF] text-[#0052CC] text-xs font-bold uppercase tracking-[0.18em]">
            FAQ
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Everything you wanted to know, <br className="hidden md:block" />
            <span className="gradient-text">answered clearly.</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                data-testid={`faq-item-${i}`}
                className="rounded-2xl border border-slate-200 bg-white px-5 shadow-premium overflow-hidden data-[state=open]:border-[#0052CC]/30 data-[state=open]:bg-[#F8FAFC]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-lg font-semibold text-slate-900 hover:no-underline hover:text-[#0052CC]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-slate-600 text-base leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
