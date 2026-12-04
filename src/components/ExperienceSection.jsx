"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GradientText from "@/components/GradientText";

const EXPERIENCE_PILLARS = [
  {
    value: "20+ Years",
    label: "Manufacturing Heritage",
    detail: "Partnering with clubs, governing bodies, youth teams, and schools.",
  },
  {
    value: "Own Factory",
    label: "End-to-End Control",
    detail: "From fabric knitting and Pantone sublimation to final stitch.",
  },
  {
    value: "12 Weeks",
    label: "Dependable Delivery",
    detail: "Guaranteed turnaround from artwork approval to matchday.",
  },
];

export default function ExperienceSection() {
  return (
    <section className="bg-chocolate-glow text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 border-t border-[#B77A53]/20 overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#B77A53]/20 pb-8">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
              Our Experience
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                animationSpeed={8}
                variant="linear"
              >
                Built on proven club partnerships.
              </GradientText>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#F7F3EF]/75 font-light max-w-2xl leading-relaxed">
              Backed by manufacturing partners with 20 years of experience servicing
              Australian, New Zealand, and UK markets, we deliver bespoke technical
              teamwear with unmatched reliability.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all"
            >
              <span>Explore Experience</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-6 pb-2 md:pb-0 no-scrollbar">
          {EXPERIENCE_PILLARS.map((item) => (
            <div
              key={item.label}
              className="w-[82vw] min-w-[230px] max-w-[330px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center rounded-2xl bg-[#1B0D0B]/70 border border-[#B77A53]/25 p-6 sm:p-8 space-y-2.5 hover:border-[#D98252]/60 transition-colors"
            >
              <p className="text-2xl sm:text-3xl font-black text-[#F4A477]">
                {item.value}
              </p>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-[#F7F3EF]">
                {item.label}
              </h3>
              <p className="text-sm text-[#F7F3EF]/70 font-light leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
