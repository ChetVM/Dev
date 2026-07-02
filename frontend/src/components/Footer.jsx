import React from "react";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import { COMPANY, NAV, SERVICES } from "@/data/content";

const socials = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
];

const Footer = () => {
  return (
    <footer data-testid="site-footer" className="relative bg-[#0B1F3A] text-slate-300 pt-20 pb-8 overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-5 text-slate-400 leading-relaxed max-w-md">
              Pramanik Logistics is a trusted transport aggregator based in Chandrapur, Maharashtra,
              specialising in paper transportation from Ballarpur Paper Mill and industrial logistics
              across India for over 25 years.
            </p>
            <div className="mt-6 text-[12px] font-semibold uppercase tracking-[0.22em] text-white/50">
              Founders
            </div>
            <div className="mt-2 text-slate-300 font-medium">
              Vikas Mohitkar &nbsp;·&nbsp; Subhash Paunkar
            </div>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white hover:bg-[#F58220] hover:border-[#F58220] transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-slate-400 hover:text-white transition">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-slate-400 hover:text-white transition">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="h-4 w-4 mt-0.5 text-[#F58220] shrink-0" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-4 w-4 text-[#F58220]" />
                <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-white">{COMPANY.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-4 w-4 text-[#F58220]" />
                <a href={`tel:${COMPANY.phoneAlt.replace(/\s+/g, "")}`} className="hover:text-white">{COMPANY.phoneAlt}</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="h-4 w-4 text-[#F58220]" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
              </li>
              <li className="pt-3 mt-2 border-t border-white/10">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">Business Hours</div>
                <div className="mt-1.5 text-slate-300">Mon – Sat &nbsp;·&nbsp; 9:00 AM – 8:00 PM</div>
                <div className="text-slate-500 text-sm">Sunday: On call</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <div>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#contact" className="hover:text-white">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
