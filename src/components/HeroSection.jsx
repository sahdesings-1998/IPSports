"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, Eye } from "lucide-react";
import { CATALOG_BROCHURES, HERO_DATA } from "@/data/ipsports";
import CircularText from "@/components/CircularText";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const curtainOverlayRef = useRef(null);
  const leftWordRef = useRef(null);
  const rightWordRef = useRef(null);
  const heroLogoRef = useRef(null);
  const [ringMetrics, setRingMetrics] = useState({ size: 340, fontSize: 16 });

  useEffect(() => {
    const updateRingMetrics = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setRingMetrics({ size: 210, fontSize: 11 });
      } else if (w < 1024) {
        setRingMetrics({ size: 280, fontSize: 14 });
      } else {
        setRingMetrics({ size: 360, fontSize: 17 });
      }
    };

    updateRingMetrics();
    window.addEventListener("resize", updateRingMetrics);
    return () => window.removeEventListener("resize", updateRingMetrics);
  }, []);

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

      tl.to(leftPanelRef.current, { xPercent: -105, ease: "power2.inOut" }, 0)
        .to(rightPanelRef.current, { xPercent: 105, ease: "power2.inOut" }, 0)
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
        .to(curtainOverlayRef.current, { opacity: 0, ease: "power2.out" }, 0)
        .fromTo(
          heroLogoRef.current,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" },
          0.3
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[220vh] w-full bg-[#1B0D0B]">
      <div className="sticky top-20 sm:top-24 h-[calc(100dvh-5rem)] sm:h-[calc(100dvh-6rem)] min-h-[520px] w-full bg-[#1B0D0B] text-[#F7F3EF] overflow-hidden pt-4 sm:pt-6 pb-6 sm:pb-10 px-4 sm:px-8 md:px-12 xl:px-16 flex flex-col justify-between">
        {/* Only Visual Background: Full-Bleed Responsive Hero Video (No Overlay) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_DATA.videoPoster}
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          >
            <source src={HERO_DATA.video} type="video/webm" />
          </video>
        </div>

        {/* Two Solid Reveal Panels (meet in the centre initially, open on scroll) */}
        <div
          ref={leftPanelRef}
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[51%] bg-gradient-to-r from-[#1B0D0B] to-[#2A1512] border-r border-[#B77A53]/30 z-40 pointer-events-none will-change-transform overflow-hidden"
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#D98252]/10 blur-3xl" />
          <span className="hidden sm:block absolute left-10 top-1/3 text-[#B77A53]/35 text-sm font-light select-none">
            +
          </span>
          <div className="hidden md:grid grid-cols-4 gap-2 absolute left-12 bottom-24 opacity-25">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-[#B77A53]" />
            ))}
          </div>
        </div>
        <div
          ref={rightPanelRef}
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-[51%] bg-gradient-to-l from-[#1B0D0B] to-[#2A1512] border-l border-[#B77A53]/30 z-40 pointer-events-none will-change-transform overflow-hidden"
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#F4A477]/10 blur-3xl" />
          <span className="hidden sm:block absolute right-10 bottom-1/3 text-[#B77A53]/35 text-sm font-light select-none">
            +
          </span>
          <div className="hidden md:grid grid-cols-4 gap-2 absolute right-12 top-32 opacity-25">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-[#B77A53]" />
            ))}
          </div>
        </div>

        {/* Curtain Front Layer (Visible while hero begins closed) */}
        <div
          ref={curtainOverlayRef}
          className="absolute inset-0 z-[45] flex flex-col justify-between pt-4 sm:pt-6 pb-8 px-4 sm:px-8 md:px-12 xl:px-16 pointer-events-none"
        >
          <div className="w-full max-w-[1680px] mx-auto flex items-center justify-end pt-2 sm:pt-4">
            <img
              src="/images/ip-logo-white.png"
              alt="IPSPORTS"
              className="h-10 sm:h-14 md:h-16 lg:h-20 w-auto object-contain opacity-90"
            />
          </div>

          <div className="relative flex flex-col items-center justify-center gap-4 sm:gap-5 my-auto">
            {/* Subtle Concentric Rings & Copper Halo Behind Split Wordmark */}
            <div
              aria-hidden="true"
              className="absolute w-[250px] sm:w-[390px] md:w-[500px] aspect-square rounded-full border border-[#B77A53]/15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute w-[180px] sm:w-[280px] md:w-[360px] aspect-square rounded-full border border-[#D98252]/15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute w-[280px] sm:w-[440px] aspect-square rounded-full bg-copper-halo blur-2xl pointer-events-none"
            />

            <div
              className="relative flex items-center justify-center font-black uppercase tracking-[-0.04em] leading-none text-[#F7F3EF] select-none"
              style={{ fontSize: "clamp(2.5rem, 13.5vw, 13rem)" }}
            >
              <span ref={leftWordRef} className="inline-block will-change-transform">
                IP
              </span>
              <span
                ref={rightWordRef}
                className="inline-block text-[#F4A477] will-change-transform"
              >
                SPORTS
              </span>
            </div>

            <div className="relative flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#D98252] shadow-[0_0_16px_4px_rgba(217,130,82,0.85)]" />
              <span className="w-16 h-px bg-gradient-to-r from-[#D98252]/60 via-[#B77A53]/30 to-[#F4A477]/60" />
              <span className="w-2 h-2 rounded-full bg-[#F4A477] shadow-[0_0_16px_4px_rgba(244,164,119,0.85)]" />
            </div>
          </div>

          <div className="w-full max-w-[1680px] mx-auto flex items-center justify-center">
            <span className="w-px h-8 bg-gradient-to-b from-[#F4A477] to-transparent animate-pulse-line" />
          </div>
        </div>

        {/* Decorative CircularText in Bottom-Left Corner (Half Visible, Behind Hero Content) */}
        <div className="absolute bottom-0 left-0 -translate-x-[18%] translate-y-1/2 z-[5] opacity-50 hover:opacity-75 transition-opacity duration-500">
          <CircularText
            text="IP SPORTS * BESPOKE TEAMWEAR * CUSTOM KITS * "
            direction="clockwise"
            spinDuration={24}
            onHover="slowDown"
            hoverTilt={8}
            size={ringMetrics.size}
            fontSize={ringMetrics.fontSize}
            fontWeight={700}
            color="rgba(247, 243, 239, 0.72)"
            ring
            ringColor="rgba(183, 122, 83, 0.42)"
          />
        </div>

        {/* Top-Right IP Sports Logo */}
        <div
          ref={heroLogoRef}
          className="relative z-20 w-full max-w-[1680px] mx-auto flex justify-end pt-2 sm:pt-4 pointer-events-none"
        >
          <img
            src="/images/ip-logo-white.png"
            alt="IPSPORTS"
            className="h-10 sm:h-14 md:h-16 lg:h-20 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* Bottom-Right / Responsive 4-Brochure Download Bar in Hero */}
        <div className="relative z-30 w-full max-w-[1680px] mx-auto mt-auto flex flex-col items-end gap-2.5 pb-1 sm:pb-2">
          <div className="flex flex-wrap items-center justify-end gap-2 max-w-2xl">
            {CATALOG_BROCHURES.map((b) => (
              <a
                key={b.id}
                href={b.file}
                download={b.fileName}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg bg-[#1B0D0B]/85 backdrop-blur-md border border-[#B77A53]/40 text-[#F7F3EF] text-[10px] sm:text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#D98252] hover:text-[#1B0D0B] hover:border-[#D98252] transition-all shadow-md"
              >
                <Download className="w-3 h-3 shrink-0" />
                <span>{b.shortTitle}</span>
              </a>
            ))}
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-[10px] sm:text-xs uppercase tracking-[0.14em] font-bold hover:brightness-110 transition-all shadow-md"
            >
              <Eye className="w-3 h-3 shrink-0" />
              <span>View Catalog</span>
            </Link>
          </div>
        </div>

        <h1 aria-label="IPSPORTS" className="sr-only">
          IPSPORTS
        </h1>
      </div>
    </section>
  );
}
