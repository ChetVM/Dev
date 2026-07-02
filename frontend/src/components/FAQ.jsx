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
        <div className="max-w-3xl">
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> Frequently asked questions
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            Everything you wanted to know — answered clearly.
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
                className="rounded-lg border border-slate-200 bg-white px-5 shadow-card overflow-hidden data-[state=open]:border-[#0B1F3A]/25 data-[state=open]:bg-[#F8FAFC]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-[17px] font-semibold text-[#0B1F3A] hover:no-underline hover:text-[#F58220]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-slate-600 text-[15px] leading-relaxed">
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
