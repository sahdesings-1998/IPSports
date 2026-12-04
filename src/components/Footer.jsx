"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/ipsports";
import { CheckCircle2 } from "lucide-react";
import GradientText from "@/components/GradientText";

const NAV_COL_1 = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bespoke Design", href: "/services/bespoke-design" },
  { label: "Production", href: "/services/production" },
  { label: "Innovation", href: "/services/innovation" },
];

const NAV_COL_2 = [
  { label: "Fabrics", href: "/fabrics" },
  { label: "Catalog", href: "/catalog" },
  { label: "Shop", href: "/shop" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Experience", href: "/experience" },
  { label: "Enquire", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

function SocialIcon({ name }) {
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [watermarkActive, setWatermarkActive] = useState(false);
  const [watermarkHovered, setWatermarkHovered] = useState(false);
  const [activeNav, setActiveNav] = useState(null);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#1B0D0B] text-[#F7F3EF] pt-12 md:pt-16 border-t border-[#B77A53]/20 overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto px-6 md:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Brand Gradient Card */}
          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#2A1512] via-[#54271D] to-[#D98252]/75 p-5 sm:p-8 flex flex-col justify-between min-h-[280px] sm:min-h-[300px] lg:min-h-[340px] text-[#F7F3EF] border border-[#B77A53]/30 shadow-lg">
            <div>
              <Link href="/" className="inline-flex items-center group">
                <img
                  src="/images/ip-logo-white.png"
                  alt="IPSPORTS"
                  className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
            </div>

            <div className="space-y-6 pt-10">
              <div className="space-y-1.5">
                <div className="text-base sm:text-lg font-semibold leading-snug">
                  <GradientText
                    colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                    animationSpeed={7}
                    variant="linear"
                    followPointer
                  >
                    {SITE_INFO.tagline}
                  </GradientText>
                </div>
                <p className="text-sm text-[#F7F3EF]/80 hover:text-[#F7F3EF] transition-colors duration-300 font-light">
                  Bespoke technical teamwear, made in our own factory.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs italic text-[#F7F3EF]/80 hover:text-[#F4A477] transition-colors duration-200 font-light cursor-default">
                  Stay in touch!
                </span>

                <div className="flex items-center gap-2">
                  {SITE_INFO.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      title={s.name}
                      className="w-9 h-9 rounded-lg bg-[#1B0D0B] text-[#F7F3EF] flex items-center justify-center border border-[#B77A53]/35 hover:bg-[#D98252] hover:text-[#1B0D0B] active:scale-95 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <SocialIcon name={s.name} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Dark Chocolate Card */}
          <div className="lg:col-span-8 relative rounded-2xl bg-gradient-to-br from-[#2A1512] via-[#2A1512] to-[#1B0D0B] border border-[#B77A53]/25 p-5 sm:p-9 lg:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[300px] lg:min-h-[340px]">
            {/* Floating Tilted Brand Icon Badge (Top Right) */}
            <div className="hidden sm:flex flex-col items-center absolute -top-4 right-8 md:right-12 pointer-events-none select-none">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-[#D98252] to-[#54271D] shadow-lg border-2 border-[#F4A477]/50 rotate-12 flex items-center justify-center p-3">
                <img
                  src="/images/ip-icon.png"
                  alt=""
                  className="w-full h-full object-contain -rotate-6"
                />
              </div>
              <span className="mt-1.5 text-[11px] italic text-[#B77A53]">
                Built for clubs.
              </span>
            </div>

            {/* Top Navigation Columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pr-0 sm:pr-24">
              <div className="space-y-3">
                <p className="text-xs italic text-[#B77A53] font-medium">
                  Navigation
                </p>
                <ul className="space-y-2">
                  {NAV_COL_1.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setActiveNav(item.href)}
                        className={`group relative inline-flex items-center text-sm font-medium transition-all duration-200 hover:translate-x-1 active:scale-95 ${
                          activeNav === item.href
                            ? "text-[#F4A477]"
                            : "text-[#F7F3EF]/85 hover:text-[#F4A477]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#D98252] transition-all duration-300 group-hover:w-full" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-xs italic text-[#B77A53] font-medium">
                  Company
                </p>
                <ul className="space-y-2">
                  {NAV_COL_2.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setActiveNav(item.href)}
                        className={`group relative inline-flex items-center text-sm font-medium transition-all duration-200 hover:translate-x-1 active:scale-95 ${
                          activeNav === item.href
                            ? "text-[#F4A477]"
                            : "text-[#F7F3EF]/85 hover:text-[#F4A477]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#D98252] transition-all duration-300 group-hover:w-full" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-3">
                <p className="text-xs italic text-[#B77A53] font-medium">
                  Contact
                </p>
                <div className="space-y-2 text-sm font-medium text-[#F7F3EF]">
                  <a
                    href={`mailto:${SITE_INFO.email}?subject=Enquiry`}
                    className="group relative inline-block hover:text-[#F4A477] hover:translate-x-1 active:scale-95 transition-all duration-200 break-all"
                  >
                    {SITE_INFO.email}
                    <span className="block h-[1.5px] w-0 bg-[#D98252] transition-all duration-300 group-hover:w-full" />
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="group relative inline-block hover:text-[#F4A477] hover:translate-x-1 active:scale-95 transition-all duration-200"
                  >
                    {SITE_INFO.phone}
                    <span className="block h-[1.5px] w-0 bg-[#D98252] transition-all duration-300 group-hover:w-full" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row: Copyright Left + Newsletter Right */}
            <div className="mt-10 pt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <p className="text-xs text-[#B77A53] hover:text-[#F7F3EF]/80 transition-colors duration-200 order-2 md:order-1">
                © 2026 IPSPORTS. Manchester, UK. All rights reserved.
              </p>

              <div className="w-full md:max-w-md space-y-2.5 order-1 md:order-2">
                <div>
                  <p className="text-sm text-[#B77A53] font-normal">
                    {SITE_INFO.tagline}
                  </p>
                  <div className="text-sm sm:text-base font-bold">
                    <GradientText
                      colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                      animationSpeed={8}
                      variant="linear"
                      followPointer
                    >
                      Subscribe to our newsletter to receive news and updates.
                    </GradientText>
                  </div>
                </div>

                {subscribed ? (
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#1B0D0B] border border-[#D98252]/50 text-sm text-[#F7F3EF]">
                    <CheckCircle2 className="w-4 h-4 text-[#F4A477] shrink-0" />
                    <span>Thank you for subscribing to IPSPORTS updates.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleNewsletter}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#1B0D0B] rounded-xl p-1.5 border border-[#B77A53]/25 shadow-sm focus-within:border-[#D98252] transition-colors"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      className="w-full min-w-0 flex-1 px-3.5 py-2.5 bg-transparent text-[#F7F3EF] placeholder:text-[#B77A53]/70 text-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.15em] font-bold transition-all duration-200 hover:bg-[#F4A477] active:scale-95 cursor-pointer shrink-0"
                    >
                      SIGN UP
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Interactive Bottom Watermark Wordmark */}
      <div
        onClick={() => setWatermarkActive((prev) => !prev)}
        onMouseEnter={() => setWatermarkHovered(true)}
        onMouseLeave={() => setWatermarkHovered(false)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setWatermarkActive((prev) => !prev);
          }
        }}
        aria-label="Toggle IPSPORTS gradient watermark"
        className="w-full overflow-hidden pt-6 pb-0 select-none cursor-pointer flex justify-center"
      >
        <GradientText
          colors={
            watermarkActive
              ? ["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]
              : watermarkHovered
              ? ["#F4A477", "#D98252", "#54271D", "#F4A477"]
              : ["#2A1512", "#54271D", "#B77A53", "#54271D"]
          }
          animationSpeed={watermarkActive ? 5 : 7}
          variant="flow"
          glow={watermarkActive ? 0.3 : watermarkHovered ? 0.2 : 0.1}
          followPointer
          className="w-full font-black uppercase tracking-[-0.04em] leading-[0.78] text-[17.5vw] transition-transform duration-500 hover:scale-[1.01]"
        >
          IPSPORTS
        </GradientText>
      </div>
    </footer>
  );
}
