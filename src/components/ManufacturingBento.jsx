"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { HERO_DATA } from "@/data/ipsports";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

gsap.registerPlugin(ScrollTrigger);

const FACTORY_PILLARS = [
  { value: "2000m²", label: "Own Manufacturing Facility" },
  { value: "Pantone", label: "Matched Sublimation" },
  { value: "Free", label: "Club Mockup & Online Shop" },
  { value: "12 Wks", label: "Dependable Turnaround" },
];

export default function ManufacturingBento() {
  const sectionRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-reveal", {
        y: 28,
        scale: 0.98,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="club-callout"
      className="bg-white text-[#111111] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden"
    >
      <div className="w-full max-w-[1680px] mx-auto space-y-6">
        {/* Top Club Mockup Ribbon */}
        <div className="bento-reveal rounded-2xl bg-[#111111] text-white px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-black/10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#D7A67E] animate-pulse shrink-0" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-white/90">
              {HERO_DATA.callout}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiry({ garments: ["Matchday Kits", "Full Club Shop"] })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D7A67E] text-[#050505] text-[11px] uppercase tracking-[0.18em] font-bold hover:bg-[#e5bc9a] active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <span>Get Your Free Mockup</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Two-Card Asymmetric Bento (Footer-Inspired) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Light Neutral Statement Card */}
          <SpotlightCard
            spotlightColor="rgba(215, 166, 126, 0.22)"
            className="bento-reveal lg:col-span-8 rounded-2xl bg-[#F3F3F3] p-5 sm:p-10 md:p-14 flex flex-col justify-between border border-black/5"
          >
            <div className="space-y-4 sm:space-y-6">
              <span className="inline-block text-xs uppercase tracking-[0.25em] font-bold text-[#9E6B43]">
                Vertical Manufacturing
              </span>
              <h2 className="text-xl sm:text-3xl md:text-4xl xl:text-[2.75rem] font-extrabold tracking-tight leading-[1.18] text-[#111111]">
                From fabric selection to garment construction, we oversee every detail. As
                one of the few UK sports apparel brands with its{" "}
                <GradientText
                  colors={["#111111", "#9E6B43", "#D7A67E", "#111111"]}
                  animationSpeed={7}
                  variant="linear"
                  followPointer
                  className="font-black"
                >
                  own manufacturing facility
                </GradientText>
                , we deliver reliability that sets new industry standards.
              </h2>
            </div>

            <div className="pt-8 mt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-neutral-600 max-w-xl font-light">
                {HERO_DATA.subheading}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#111111] hover:text-[#9E6B43] transition-colors shrink-0"
              >
                <span>Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>

          {/* Right Brand Gradient Card */}
          <div className="bento-reveal lg:col-span-4 relative rounded-2xl bg-gradient-to-br from-[#1B1511] via-[#7A5336] to-[#D7A67E] p-7 sm:p-9 text-white flex flex-col justify-between">
            {/* Floating Tilted Brand Icon */}
            <div className="hidden sm:flex absolute -top-4 right-7 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D7A67E] to-[#9E6B43] shadow-lg border-2 border-white/80 rotate-12 items-center justify-center p-3 pointer-events-none">
              <img
                src="/images/ip-icon.png"
                alt=""
                className="w-full h-full object-contain -rotate-6"
              />
            </div>

            <div className="space-y-1 pr-14">
              <p className="text-xs italic text-white/75">Built in-house</p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                The IPSPORTS Standard
              </h3>
            </div>

            <div className="grid grid-cols-1 min-[300px]:grid-cols-2 gap-3.5 pt-8">
              {FACTORY_PILLARS.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-black/25 backdrop-blur-sm border border-white/15 hover:bg-black/40 hover:border-[#F4D5B8]/50 transition-all duration-300"
                >
                  <p className="text-lg sm:text-xl font-black text-[#F4D5B8] tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-[11px] text-white/80 leading-snug mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
