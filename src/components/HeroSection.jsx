"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, ArrowUpRight } from "lucide-react";
import { HERO_DATA, SITE_INFO } from "@/data/ipsports";
import GradientText from "@/components/GradientText";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const curtainOverlayRef = useRef(null);
  const leftWordRef = useRef(null);
  const rightWordRef = useRef(null);
  const heroQuoteRef = useRef(null);
  const heroBottomRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      // Two solid panels open from centre outwards
      tl.to(leftPanelRef.current, { xPercent: -105, ease: "power2.inOut" }, 0)
        .to(rightPanelRef.current, { xPercent: 105, ease: "power2.inOut" }, 0)
        // Split wordmark parts outward with the panels
        .to(
          leftWordRef.current,
          { x: "-22vw", opacity: 0, ease: "power2.inOut" },
          0
        )
        .to(
          rightWordRef.current,
          { x: "22vw", opacity: 0, ease: "power2.inOut" },
          0
        )
        // Curtain metadata & tagline fade out as panels open
        .to(
          curtainOverlayRef.current,
          { opacity: 0, ease: "power2.out" },
          0
        )
        // Smooth text & card reveal underneath as the panels part
        .fromTo(
          heroQuoteRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" },
          0.3
        )
        .fromTo(
          heroBottomRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" },
          0.35
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToShowcase = () => {
    const el = document.getElementById("club-callout");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative h-[220vh] w-full bg-[#F7F6F4]">
      <div className="sticky top-0 min-h-screen w-full bg-[#F7F6F4] text-[#111111] overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-8 md:px-12 xl:px-16 flex flex-col justify-between">
        {/* Authentic IPSPORTS Hero Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_DATA.videoPoster}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        >
          <source src={HERO_DATA.video} type="video/webm" />
        </video>
        {/* Two Solid Reveal Panels (meet in the centre initially, open on scroll) */}
        <div
          ref={leftPanelRef}
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[51%] bg-[#050505] border-r border-white/10 z-40 pointer-events-none will-change-transform"
        />
        <div
          ref={rightPanelRef}
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-[51%] bg-[#050505] border-l border-white/10 z-40 pointer-events-none will-change-transform"
        />

        {/* Curtain Front Layer (Visible while hero begins closed) */}
        <div
          ref={curtainOverlayRef}
          className="absolute inset-0 z-[45] flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-4 sm:px-8 md:px-12 xl:px-16 pointer-events-none"
        >
          {/* Top Curtain Metadata */}
          <div className="w-full max-w-[1680px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[9px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white/60">
            <span>Bespoke Technical Teamwear</span>
            <span className="text-[#D7A67E]">Manchester · Own Factory</span>
          </div>

          {/* Centre Curtain Wordmark & Glowing Seam Dots */}
          <div className="relative flex flex-col items-center justify-center gap-4 sm:gap-5 my-auto">
            <div className="px-3 sm:px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[9px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] font-semibold text-center">
              <GradientText
                colors={["#FFFFFF", "#D7A67E", "#F4D5B8", "#FFFFFF"]}
                animationSpeed={6}
                variant="linear"
              >
                {SITE_INFO.tagline}
              </GradientText>
            </div>

            <div
              className="flex items-center justify-center font-black uppercase tracking-[-0.04em] leading-none text-white select-none"
              style={{ fontSize: "clamp(2.5rem, 13.5vw, 13rem)" }}
            >
              <span ref={leftWordRef} className="inline-block will-change-transform">
                IP
              </span>
              <span
                ref={rightWordRef}
                className="inline-block text-[#D7A67E] will-change-transform"
              >
                SPORTS
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#D7A67E] shadow-[0_0_16px_4px_rgba(215,166,126,0.85)]" />
              <span className="w-12 h-px bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-[#D7A67E] shadow-[0_0_16px_4px_rgba(215,166,126,0.85)]" />
            </div>
          </div>

          {/* Bottom Curtain Metadata */}
          <div className="w-full max-w-[1680px] mx-auto flex items-center justify-between text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/60">
            <span className="hidden sm:inline">Pantone Sublimation · Free Mockup</span>
            <span className="sm:hidden">Free Club Mockup</span>
            <span className="text-[#D7A67E] animate-pulse">Scroll to Reveal ↓</span>
          </div>
        </div>

        {/* Top Row: Left Editorial Quote + Right Hatched Numeral */}
        <div
          ref={heroQuoteRef}
          className="relative z-20 w-full max-w-[1680px] mx-auto flex items-start justify-between gap-6"
        >
          <div className="max-w-xs sm:max-w-sm space-y-2.5">
            <span className="block text-2xl font-black text-[#D7A67E] leading-none">
              &ldquo;
            </span>
            <p className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-tight leading-snug text-[#111111]">
              {HERO_DATA.heading}. Kits built to last, made in our own factory.
            </p>
            <p className="text-[11px] font-medium text-neutral-500">
              IPSPORTS · Manchester, UK
            </p>
          </div>

          <div
            className="hidden sm:block select-none pointer-events-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 180 110"
              className="w-28 md:w-36 lg:w-44 h-auto overflow-visible"
            >
              <defs>
                <pattern
                  id="hero-hatch"
                  width="6"
                  height="6"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="6"
                    stroke="#9E6B43"
                    strokeWidth="2.2"
                  />
                </pattern>
              </defs>
              <text
                x="100%"
                y="92"
                textAnchor="end"
                fill="url(#hero-hatch)"
                className="font-black text-[96px] tracking-tighter"
                style={{ fontFamily: "inherit" }}
              >
                22
              </text>
            </svg>
          </div>
        </div>

        {/* Center Stage: Massive Wordmark Behind Athlete Portrait */}
        <div className="relative w-full max-w-[1680px] mx-auto my-auto flex items-center justify-center py-6 sm:py-0 min-h-[280px] sm:min-h-[460px] lg:min-h-[540px]">
          <h1
            aria-label="IPSPORTS"
            className="relative z-10 w-full text-center font-black uppercase tracking-[-0.04em] leading-[0.82] text-[#D7A67E] select-none pointer-events-none"
            style={{ fontSize: "clamp(2.75rem, 16vw, 16.5rem)" }}
          >
            IPSPORTS
          </h1>

          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="relative h-[260px] sm:h-[440px] md:h-[520px] lg:h-[600px] aspect-[3/4] flex items-end justify-center">
              <img
                src="/images/navy-kit-standing.png"
                alt="Athlete wearing bespoke navy and gold IPSPORTS teamwear"
                className="w-full h-full object-contain object-bottom mix-blend-multiply brightness-105 contrast-105"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 70% 88% at 50% 50%, black 55%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 70% 88% at 50% 50%, black 55%, transparent 98%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Left Showcase Video/Preview Card + Right Dark Club Match Card */}
        <div
          ref={heroBottomRef}
          className="relative z-30 w-full max-w-[1680px] mx-auto flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 pt-4"
        >
          <button
            type="button"
            onClick={scrollToShowcase}
            className="group relative w-full sm:w-[240px] md:w-[270px] aspect-[16/9] rounded-xl overflow-hidden border border-black/10 bg-[#111111] shadow-lg cursor-pointer text-left"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={HERO_DATA.videoPoster}
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
            >
              <source src={HERO_DATA.video} type="video/webm" />
            </video>
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <span className="w-11 h-11 rounded-full bg-[#D7A67E] text-[#050505] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </div>
            <span className="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white drop-shadow">
              Explore Kits
            </span>
          </button>

          <Link
            href="/contact"
            className="group w-full sm:w-[290px] md:w-[320px] rounded-xl bg-[#0A0A0A] text-white p-4 sm:p-5 border border-black/15 shadow-xl hover:border-[#D7A67E] transition-all duration-300"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-sm bg-[#D7A67E] text-[#050505] text-[10px] uppercase tracking-[0.16em] font-extrabold">
                Free Mockup
              </span>
              <span className="text-[11px] text-white/65 font-medium">
                Own UK-Partnered Factory
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 py-2 border-y border-white/10 text-xs sm:text-sm font-bold">
              <span>Pantone Kits</span>
              <span className="w-6 h-6 rounded-full bg-white/10 text-[#D7A67E] text-[10px] flex items-center justify-center font-extrabold">
                +
              </span>
              <span>Club Shop</span>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-white/70">
              <span>12-Week Turnaround</span>
              <span className="inline-flex items-center gap-1 text-[#D7A67E] font-semibold group-hover:translate-x-0.5 transition-transform">
                <span>Enquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
