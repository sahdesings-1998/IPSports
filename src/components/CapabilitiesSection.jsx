"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { WHAT_WE_DO } from "@/data/ipsports";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cap-card", {
        y: 32,
        scale: 0.97,
        duration: 0.7,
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
      className="bg-[#EBE6DF] text-[#111111] py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden"
    >
      <div className="w-full max-w-[1680px] mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#9E6B43] block mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#111111", "#9E6B43", "#111111"]}
                animationSpeed={7}
                variant="linear"
                followPointer
              >
                What we do
              </GradientText>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111111] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D7A67E] hover:text-[#050505] transition-colors self-start sm:self-auto"
          >
            <span>All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-6 lg:gap-8 pb-4 md:pb-0 no-scrollbar">
          {WHAT_WE_DO.map((service, idx) => (
            <SpotlightCard
              key={service.slug}
              spotlightColor="rgba(215, 166, 126, 0.24)"
              className="cap-card group w-[82vw] min-w-[230px] max-w-[340px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center bg-white rounded-2xl border border-black/10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9E6B43]/50 shadow-sm"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] font-bold text-[#D7A67E]">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-3">
                  <h4 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111] group-hover:text-[#9E6B43] transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 hover:bg-[#111111] hover:text-white active:scale-95"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
