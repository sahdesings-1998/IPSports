"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { HERO_DATA } from "@/data/ipsports";
import GradientText from "@/components/GradientText";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const dividerRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headingRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 0.88, scale: 1, duration: 1.05 }
      )
        .fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.7 },
          "-=0.55"
        )
        .fromTo(
          subtitleRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 0.78, duration: 0.85 },
          "-=0.45"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[540px] sm:min-h-[600px] w-full bg-[#050505] text-white overflow-hidden flex items-center justify-center px-4 sm:px-8"
    >
      {/* Full-Bleed Responsive Hero Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_DATA.videoPoster}
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-90"
        >
          <source src={HERO_DATA.video} type="video/webm" />
        </video>
        {/* Subtle vignette scrim to preserve video clarity and text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050505]/55 via-[#050505]/25 to-[#050505]/65"
        />
      </div>

      {/* Centered Minimal Hero Copy */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center gap-4 sm:gap-5 pt-10 sm:pt-12">
        <h1
          ref={headingRef}
          aria-label="IPSPORTS"
          className="w-full text-center font-black uppercase tracking-[-0.04em] leading-[0.88] text-white/90 opacity-90 select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)] will-change-transform"
          style={{ fontSize: "clamp(2.25rem, 13vw, 11rem)" }}
        >
          <span>IP</span>
          <GradientText
            colors={["#D7A67E", "#F4D5B8", "#FFFFFF", "#D7A67E"]}
            animationSpeed={7}
            variant="linear"
            glow={0.22}
          >
            SPORTS
          </GradientText>
        </h1>

        <div
          ref={dividerRef}
          aria-hidden="true"
          className="w-14 sm:w-20 h-px bg-gradient-to-r from-transparent via-[#D7A67E]/75 to-transparent origin-center"
        />

        <p
          ref={subtitleRef}
          className="text-[11px] sm:text-sm md:text-base uppercase tracking-[0.16em] sm:tracking-[0.26em] text-white/75 opacity-80 font-medium max-w-xl leading-relaxed px-2 drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]"
        >
          {HERO_DATA.heading}
        </p>
      </div>
    </section>
  );
}
