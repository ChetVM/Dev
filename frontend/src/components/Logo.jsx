import React from "react";

// Premium SVG mark for Pramanik Logistics — a "P" integrated with a highway/truck arrow.
export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="pl-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0052CC" />
        <stop offset="100%" stopColor="#0040A8" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="48" height="48" rx="12" fill="url(#pl-grad)" />
    {/* Stylized P */}
    <path
      d="M14 12h12c4.97 0 9 4.03 9 9s-4.03 9-9 9h-6v6h-6V12z M20 18v6h6a3 3 0 1 0 0-6h-6z"
      fill="#FFFFFF"
    />
    {/* Highway arrow */}
    <path d="M10 38h22l-4-4h6l6 6-6 6h-6l4-4H10z" fill="#FF8C00" />
  </svg>
);

const Logo = ({ variant = "dark", className = "" }) => {
  const textColor = variant === "light" ? "text-white" : "text-slate-900";
  const subColor = variant === "light" ? "text-white/70" : "text-slate-500";
  return (
    <a
      href="#home"
      data-testid="brand-logo"
      className={`group flex items-center gap-3 ${className}`}
    >
      <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
      <div className="leading-tight">
        <div className={`font-display text-[18px] font-extrabold tracking-tight ${textColor}`}>
          PRAMANIK <span className="text-[#FF8C00]">LOGISTICS</span>
        </div>
        <div className={`text-[10px] uppercase tracking-[0.18em] font-semibold ${subColor}`}>
          Delivering Trust Across India
        </div>
      </div>
    </a>
  );
};

export default Logo;
