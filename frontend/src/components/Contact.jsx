import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/content";

const channels = (whatsappDigits) => [
  { icon: Phone, label: "Phone", value: `${COMPANY.phone}  ·  ${COMPANY.phoneAlt}`, href: `tel:${COMPANY.phone.replace(/\s+/g, "")}`, tone: "bg-[#0B1F3A] text-white" },
  { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}`, tone: "bg-[#0B1F3A] text-white" },
  { icon: MessageCircle, label: "WhatsApp", value: COMPANY.whatsapp, href: `https://wa.me/${whatsappDigits}`, tone: "bg-emerald-700 text-white" },
  { icon: MapPin, label: "Office", value: COMPANY.hq, href: "#contact-map", tone: "bg-[#F58220] text-white" },
];

const Contact = () => {
  const whatsappDigits = COMPANY.whatsapp.replace(/\D+/g, "");
  return (
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              <span className="eyebrow-rule" /> Contact
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1] max-w-3xl">
              Let&apos;s move your shipment — together.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-lg">
            Reach us on phone, email or WhatsApp — or simply walk into our office in Chandrapur, Maharashtra.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            {channels(whatsappDigits).map(({ icon: Icon, label, value, href, tone }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label === "WhatsApp" ? "_blank" : undefined}
                rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                data-testid={`contact-${label.toLowerCase()}`}
                className="group flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-md ${tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</div>
                  <div className="mt-1 font-semibold text-[#0B1F3A] truncate">{value}</div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-[#F58220] transition" />
              </motion.a>
            ))}
          </div>

          <motion.div
            id="contact-map"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            data-testid="contact-map"
            className="lg:col-span-2 relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card min-h-[420px]"
          >
            <iframe
              title="Pramanik Logistics Office Map"
              src="https://www.google.com/maps?q=Chandrapur,Maharashtra,India&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-lg bg-white/95 backdrop-blur p-4 shadow-card border border-slate-100">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Head Office</div>
              <div className="mt-1 font-semibold text-[#0B1F3A]">{COMPANY.address}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
