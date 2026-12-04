"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WHAT_WE_DO } from "@/data/ipsports";
import GradientText from "@/components/GradientText";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = WHAT_WE_DO[activeIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cap-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden"
    >
      <div className="w-full max-w-[1680px] mx-auto space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="cap-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={7}
                variant="linear"
                followPointer
              >
                What we do
              </GradientText>
            </h2>
          </div>

          <p className="text-sm text-neutral-600 font-light max-w-md">
            Select a capability to preview how we take clubs from first sketch to
            matchday delivery.
          </p>
        </div>

        {/* Mobile Interactive Service Switcher Pills */}
        <div className="lg:hidden flex overflow-x-auto no-scrollbar gap-2 pb-1">
          {WHAT_WE_DO.map((service, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs uppercase tracking-[0.16em] font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#2A1512] text-[#F4A477] shadow-md"
                    : "bg-white border border-black/10 text-[#2A1512]/75 hover:border-[#B77A53]"
                }`}
              >
                <span className="text-[#D98252]">0{idx + 1}</span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase */}
        <div className="cap-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clickable Service Rows (Desktop) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col divide-y divide-black/10 border-y border-black/10">
            {WHAT_WE_DO.map((service, idx) => {
              const isActive = idx === activeIdx;
              return (
                <Link
                  key={service.slug}
                  href={service.href}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`group relative py-7 px-5 -mx-2 rounded-xl transition-all duration-300 flex items-start justify-between gap-6 ${
                    isActive
                      ? "bg-white shadow-sm border-transparent"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`text-xs font-black tracking-[0.2em] pt-1.5 transition-colors ${
                        isActive ? "text-[#D98252]" : "text-[#B77A53]/70"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="space-y-2">
                      <h3
                        className={`text-2xl xl:text-3xl font-black uppercase tracking-tight transition-colors ${
                          isActive
                            ? "text-[#2A1512]"
                            : "text-[#2A1512]/70 group-hover:text-[#2A1512]"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-sm md:text-base font-light leading-relaxed transition-colors max-w-xl ${
                          isActive ? "text-neutral-700" : "text-neutral-500"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-lg shrink-0 flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-[#D98252] to-[#F4A477] text-[#1B0D0B] translate-x-0"
                        : "bg-[#2A1512]/5 text-[#2A1512]/50 group-hover:bg-[#2A1512] group-hover:text-[#F7F3EF]"
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right / Mobile Stage: Active Visual Preview Card */}
          <div className="lg:col-span-6">
            <Link
              href={activeService.href}
              className="group block relative rounded-2xl overflow-hidden bg-[#1B0D0B] border border-[#B77A53]/30 shadow-xl"
            >
              <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] max-h-[540px] w-full overflow-hidden">
                <img
                  key={activeService.slug}
                  src={activeService.image}
                  alt={activeService.alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1B0D0B] via-[#1B0D0B]/30 to-transparent"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-3 text-[#F7F3EF]">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#2A1512]/90 border border-[#B77A53]/35 text-[10px] uppercase tracking-[0.2em] font-bold text-[#F4A477]">
                    0{activeIdx + 1} · {activeService.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-bold text-[#F4A477] group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <p className="lg:hidden text-sm text-[#F7F3EF]/85 font-light leading-relaxed">
                  {activeService.description}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
