"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Eye, FileText } from "lucide-react";
import { CATALOG_BROCHURES } from "@/data/ipsports";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";

export default function CatalogsSection() {
  return (
    <section className="bg-burnt-gradient text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 border-t border-[#B77A53]/25 overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#B77A53]/25 pb-8">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
              2027 Brochures
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                animationSpeed={8}
                variant="linear"
              >
                Teamwear Catalogs
              </GradientText>
            </h2>
          </div>

          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F7F3EF] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#F4A477] transition-colors self-start sm:self-auto"
          >
            <span>Open Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Brochure Cards (Mobile Snap Slider / Desktop 4-Column Grid) */}
        <div className="flex md:grid md:grid-cols-2 xl:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 sm:gap-6 pb-2 md:pb-0 no-scrollbar">
          {CATALOG_BROCHURES.map((brochure, idx) => (
            <SpotlightCard
              key={brochure.id}
              spotlightColor="rgba(244, 164, 119, 0.16)"
              className="w-[82vw] min-w-[235px] max-w-[330px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center rounded-2xl bg-[#1B0D0B]/85 border border-[#B77A53]/30 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#F4A477]/70 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#2A1512] border border-[#B77A53]/30 text-[#F4A477] text-[10px] uppercase tracking-[0.18em] font-bold">
                    0{idx + 1} · 2027
                  </span>
                  <FileText className="w-4 h-4 text-[#D98252]" />
                </div>

                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B77A53] block pt-1">
                  {brochure.category}
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight text-[#F7F3EF]">
                  {brochure.title}
                </h3>
                <p className="text-sm text-[#F7F3EF]/75 font-light leading-relaxed">
                  {brochure.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <Link
                  href={`/catalog?doc=${brochure.id}#pdf-viewer`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2A1512] border border-[#B77A53]/30 text-[#F7F3EF] text-xs uppercase tracking-[0.14em] font-semibold hover:border-[#F4A477] hover:text-[#F4A477] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </Link>

                <a
                  href={brochure.file}
                  download={brochure.fileName}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.14em] font-bold hover:brightness-110 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
