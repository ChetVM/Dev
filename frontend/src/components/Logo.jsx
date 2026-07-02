import React from "react";

// Premium PL monogram — geometric, with a subtle road/highway integrated inside the "L".
export const LogoMark = ({ className = "h-10 w-10" }) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Navy tile */}
    <rect x="0.5" y="0.5" width="55" height="55" rx="10" fill="#0B1F3A" />
    <rect x="0.5" y="0.5" width="55" height="55" rx="10" stroke="#0B1F3A" />

    {/* Letter P */}
    <path
      d="M12 12h11.5c4.14 0 7.5 3.36 7.5 7.5s-3.36 7.5-7.5 7.5H17V40h-5V12z M17 17v5.5h6.5a2.5 2.5 0 1 0 0-5H17z"
      fill="#FFFFFF"
    />

    {/* Letter L with a subtle highway inside */}
    <path d="M34 12h5v23h11v5H34V12z" fill="#FFFFFF" />
    {/* Highway dashed lane inside the L base */}
    <path
      d="M36 38.5h12"
      stroke="#F58220"
      strokeWidth="1.6"
      strokeDasharray="2 2"
      strokeLinecap="round"
    />
  </svg>
);

const Logo = ({ variant = "dark", className = "" }) => {
  const nameColor = variant === "light" ? "text-white" : "text-[#0B1F3A]";
  const subColor = variant === "light" ? "text-white/60" : "text-slate-500";
  return (
    <a
      href="#home"
      data-testid="brand-logo"
      className={`group flex items-center gap-3 ${className}`}
    >
      <LogoMark className="h-11 w-11 transition-transform duration-300 group-hover:scale-[1.03]" />
      <div className="leading-tight">
        <div className={`font-display text-[17px] font-bold tracking-[0.02em] ${nameColor}`}>
          Pramanik <span className="font-semibold">Logistics</span>
        </div>
        <div className={`text-[10px] uppercase tracking-[0.22em] font-medium ${subColor}`}>
          Delivering Trust Across India
        </div>
      </div>
    </a>
  );
};

export default Logo;
