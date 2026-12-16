"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { FABRIC_PRINCIPLES } from "@/data/ipsports";
import GradientText from "@/components/GradientText";

gsap.registerPlugin(ScrollTrigger);

export default function FabricTechSection() {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const sectionRef = useRef(null);
  const swatchRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          swatchRef.current,
          { y: 36 },
          {
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#1B0D0B] py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden border-t border-[#1B0D0B]/10"
    >
      <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Interactive Principles */}
        <div className="lg:col-span-6 space-y-7">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Material Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#1B0D0B", "#B77A53", "#D98252", "#1B0D0B"]}
                animationSpeed={8}
                variant="flow"
                followPointer
              >
                Specialist Fabric Technology
              </GradientText>
            </h2>
            <p className="text-base md:text-lg text-[#1B0D0B]/70 font-light leading-relaxed max-w-2xl">
              Our fabrics are developed on four core principles: appropriate
              sport-specific function, superior quality for breathability and easy care,
              year-round comfort under intense athletic demands, and professional
              presentation with consistent colours and crisp prints across all ranges.
            </p>
          </div>

          {/* Interactive 4-Principle Selector */}
          <div className="grid grid-cols-1 min-[300px]:grid-cols-2 gap-3">
            {FABRIC_PRINCIPLES.map((p, idx) => {
              const active = idx === activePrinciple;
              return (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => setActivePrinciple(idx)}
                  className={`p-4 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#1B0D0B] border-[#D98252] text-white shadow-md"
                      : "bg-[#F7F3EF] border-[#1B0D0B]/10 text-[#1B0D0B]/80 hover:border-[#D98252]/60 hover:text-[#1B0D0B]"
                  }`}
                >
                  <span
                    className={`text-[10px] uppercase tracking-[0.2em] font-bold block mb-1 ${
                      active ? "text-[#D98252]" : "text-[#B77A53]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wide block">
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-xl bg-[#F7F3EF] border border-[#1B0D0B]/10 text-sm text-[#1B0D0B]/80 font-light leading-relaxed">
            <span className="text-[#B77A53] font-semibold uppercase tracking-wider text-xs mr-2">
              {FABRIC_PRINCIPLES[activePrinciple].title}:
            </span>
            {FABRIC_PRINCIPLES[activePrinciple].description}
          </div>

          <div>
            <Link
              href="/fabrics"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#1B0D0B] text-white text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 hover:scale-[1.02] hover:bg-[#D98252] hover:text-[#1B0D0B] active:scale-95"
            >
              <span>VIEW OUR FABRICS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Parallax Layered Imagery */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-xl">
            <div className="aspect-[4/3] w-5/6 ml-auto rounded-2xl overflow-hidden border border-[#1B0D0B]/10 bg-[#F7F3EF] shadow-lg">
              <img
                src="/images/fabric-jacket-snow.jpg"
                alt="Technical outerwear jacket tested in cold conditions"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div
              ref={swatchRef}
              className="absolute -bottom-4 sm:-bottom-6 left-0 w-1/2 aspect-[3/4] rounded-2xl overflow-hidden border border-[#D98252]/50 bg-white shadow-2xl"
            >
              <img
                src="/images/fab-active-flex.jpg"
                alt="Close-up of Active-Flex performance fabric weave"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
