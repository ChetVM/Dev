import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { TRUCK_OPTIONS, COMPANY } from "@/data/content";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const INITIAL = {
  name: "",
  company_name: "",
  mobile: "",
  email: "",
  pickup_location: "",
  delivery_location: "",
  goods_type: "",
  weight: "",
  truck_type: "",
  message: "",
};

const inputCls =
  "w-full bg-white border border-slate-200 rounded-md px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20 focus:border-[#0B1F3A] transition";

const labelCls = "block text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 mb-1.5";

const QuoteForm = () => {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.pickup_location || !form.delivery_location || !form.goods_type) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...form };
      Object.keys(payload).forEach((k) => { if (payload[k] === "") delete payload[k]; });
      const res = await axios.post(`${API}/quotes`, payload);
      toast.success("Quote request received! Our team will reach out shortly.", {
        description: `Reference ID: ${res.data.id.slice(0, 8).toUpperCase()}`,
      });
      setForm(INITIAL);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="quote" data-testid="quote-section" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-5 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span className="eyebrow-rule" /> Get a quote
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-[#0B1F3A] leading-[1.1]">
            Tell us your shipment. <br />
            We&apos;ll arrange the rest.
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
            Share a few details and our coordination desk will revert with a transparent quote and ETA — typically within a few business hours.
          </p>

          <div className="mt-8 grid sm:grid-cols-1 gap-3">
            {[
              { icon: ShieldCheck, title: "Verified Partner Network", desc: "Only experienced fleet operators" },
              { icon: Clock, title: "Quick Turnaround", desc: "Quotes within a few hours" },
              { icon: BadgeCheck, title: "Transparent Pricing", desc: "No hidden fees, market-best rates" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4 shadow-card">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#0B1F3A]">{title}</div>
                  <div className="text-[13px] text-slate-500">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-[#0B1F3A] text-white p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Direct Lines</div>
            <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="mt-2 block font-display text-2xl font-bold hover:text-[#F58220] transition">
              {COMPANY.phone}
            </a>
            <a href={`tel:${COMPANY.phoneAlt.replace(/\s+/g, "")}`} className="mt-1 block font-display text-xl font-semibold text-white/85 hover:text-[#F58220] transition">
              {COMPANY.phoneAlt}
            </a>
            <div className="text-sm text-white/70 mt-2">{COMPANY.hq}</div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          data-testid="quote-form"
          className="lg:col-span-3 rounded-xl border border-slate-100 bg-white p-6 md:p-8 shadow-card"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls} htmlFor="qf-name">Name *</label>
              <input id="qf-name" name="name" value={form.name} onChange={onChange} className={inputCls} placeholder="Your full name" data-testid="quote-name-input" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-company">Company Name</label>
              <input id="qf-company" name="company_name" value={form.company_name} onChange={onChange} className={inputCls} placeholder="Company / Business" data-testid="quote-company-input" />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-mobile">Mobile Number *</label>
              <input id="qf-mobile" name="mobile" value={form.mobile} onChange={onChange} className={inputCls} placeholder="+91 98xxxxxxxx" data-testid="quote-mobile-input" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-email">Email</label>
              <input id="qf-email" type="email" name="email" value={form.email} onChange={onChange} className={inputCls} placeholder="you@company.com" data-testid="quote-email-input" />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-pickup">Pickup Location *</label>
              <input id="qf-pickup" name="pickup_location" value={form.pickup_location} onChange={onChange} className={inputCls} placeholder="City, State" data-testid="quote-pickup-input" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-delivery">Delivery Location *</label>
              <input id="qf-delivery" name="delivery_location" value={form.delivery_location} onChange={onChange} className={inputCls} placeholder="City, State" data-testid="quote-delivery-input" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-goods">Goods Type *</label>
              <input id="qf-goods" name="goods_type" value={form.goods_type} onChange={onChange} className={inputCls} placeholder="e.g., Steel coils, Cement bags" data-testid="quote-goods-input" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="qf-weight">Approx. Weight</label>
              <input id="qf-weight" name="weight" value={form.weight} onChange={onChange} className={inputCls} placeholder="e.g., 9 tons" data-testid="quote-weight-input" />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="qf-truck">Truck Type</label>
              <select id="qf-truck" name="truck_type" value={form.truck_type} onChange={onChange} className={inputCls} data-testid="quote-truck-select">
                <option value="">Select preferred truck type</option>
                {TRUCK_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="qf-message">Message</label>
              <textarea id="qf-message" name="message" value={form.message} onChange={onChange} rows={4} className={inputCls} placeholder="Tell us more about your shipment (timeline, special handling, etc.)" data-testid="quote-message-input" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            data-testid="quote-submit-button"
            className="mt-6 inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-md bg-[#F58220] px-8 py-3.5 text-[15px] font-semibold text-white shadow-cta transition-all hover:bg-[#E27411] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Sending…" : "Request Quote"}
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-3 text-xs text-slate-500">By submitting, you agree to be contacted by our team about your shipment.</p>
        </motion.form>
      </div>
    </section>
  );
};

export default QuoteForm;
