"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CASE_STUDIES } from "@/data/ipsports";
import GradientText from "@/components/GradientText";

export default function CaseStudiesSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeStudy = CASE_STUDIES[selectedIdx];

  return (
    <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Our Work With Clubs
              </GradientText>
            </h2>
          </div>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1512] text-[#F7F3EF] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D98252] hover:text-[#1B0D0B] transition-colors self-start sm:self-auto"
          >
            <span>All Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Editorial Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Link
            href={`/experience/${activeStudy.slug}`}
            className="lg:col-span-7 group relative rounded-2xl overflow-hidden bg-[#1B0D0B] border border-black/10 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] block"
          >
            <img
              key={activeStudy.slug}
              src={activeStudy.image}
              alt={activeStudy.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1B0D0B]/90 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex items-end justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#1B0D0B]/85 border border-[#B77A53]/35 text-[10px] uppercase tracking-[0.2em] font-bold text-[#F4A477] mb-2">
                  0{selectedIdx + 1} · Featured Project
                </span>
                <p className="text-xs sm:text-sm text-[#F7F3EF]/80 font-light">
                  {activeStudy.subtitle}
                </p>
              </div>
              <span className="w-10 h-10 rounded-lg bg-[#D98252] text-[#1B0D0B] flex items-center justify-center shrink-0 group-hover:bg-[#F4A477] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Right: Editorial Details Card */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#2A1512] via-[#2A1512] to-[#1B0D0B] text-[#F7F3EF] p-6 sm:p-9 lg:p-10 border border-[#B77A53]/25 flex flex-col justify-between gap-6 shadow-lg">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#F4A477] block">
                {activeStudy.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                {activeStudy.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F7F3EF]/80 font-light leading-relaxed">
                {activeStudy.intro}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-[#B77A53]/20">
                {activeStudy.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F7F3EF]/85"
                  >
                    <Check className="w-4 h-4 text-[#D98252] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                href={`/experience/${activeStudy.slug}`}
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Club Switcher Strip */}
        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 pb-2 md:pb-0 no-scrollbar">
          {CASE_STUDIES.map((cs, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-[78vw] min-w-[230px] max-w-[320px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 cursor-pointer ${
                  isSelected
                    ? "bg-white border-[#D98252] shadow-md"
                    : "bg-white/60 border-black/10 hover:bg-white hover:border-[#B77A53]/50"
                }`}
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#2A1512] shrink-0">
                  <img
                    src={cs.image}
                    alt={cs.shortTitle}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span
                    className={`text-[10px] uppercase tracking-[0.2em] font-bold block ${
                      isSelected ? "text-[#D98252]" : "text-[#B77A53]"
                    }`}
                  >
                    0{idx + 1} · Case Study
                  </span>
                  <p className="text-sm sm:text-base font-bold uppercase tracking-tight text-[#2A1512] truncate">
                    {cs.shortTitle}
                  </p>
                  <p className="text-xs text-neutral-500 truncate">{cs.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
