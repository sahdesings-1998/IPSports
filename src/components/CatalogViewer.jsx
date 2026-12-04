"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, ExternalLink, Eye, FileText } from "lucide-react";
import { CATALOG_BROCHURES } from "@/data/ipsports";
import SpotlightCard from "@/components/SpotlightCard";

export default function CatalogViewer() {
  const searchParams = useSearchParams();
  const [selectedIdx, setSelectedIdx] = useState(null);
  const docParam = searchParams.get("doc");
  const paramIdx = CATALOG_BROCHURES.findIndex((b) => b.id === docParam);
  const activeIdx = selectedIdx ?? (paramIdx !== -1 ? paramIdx : 0);
  const active = CATALOG_BROCHURES[activeIdx];

  const handlePreview = (idx) => {
    setSelectedIdx(idx);
    const el = document.getElementById("pdf-viewer");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-14">
      {/* 4 Brochure Cards */}
      <div className="flex md:grid md:grid-cols-2 xl:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-5 pb-2 md:pb-0 no-scrollbar">
        {CATALOG_BROCHURES.map((brochure, idx) => {
          const isActive = idx === activeIdx;
          return (
            <SpotlightCard
              key={brochure.id}
              spotlightColor="rgba(217, 130, 82, 0.22)"
              className={`w-[82vw] min-w-[235px] max-w-[340px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ${
                isActive
                  ? "bg-white border-[#D98252] shadow-md"
                  : "bg-white/85 border-black/10 hover:border-[#B77A53]/60 shadow-sm"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#2A1512] text-[#F4A477] text-[10px] uppercase tracking-[0.18em] font-bold">
                    0{idx + 1} · 2027
                  </span>
                  <FileText className="w-4 h-4 text-[#B77A53]" />
                </div>

                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#B77A53] block pt-1">
                  {brochure.category}
                </span>
                <h2 className="text-xl font-black uppercase tracking-tight text-[#2A1512]">
                  {brochure.title}
                </h2>
                <p className="text-sm text-neutral-600 font-light leading-relaxed">
                  {brochure.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handlePreview(idx)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs uppercase tracking-[0.16em] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2A1512] text-[#F4A477]"
                      : "bg-[#2A1512]/10 text-[#2A1512] hover:bg-[#2A1512] hover:text-[#F7F3EF]"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview PDF</span>
                </button>

                <a
                  href={brochure.file}
                  download={brochure.fileName}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.16em] font-bold hover:brightness-110 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Full PDF Preview Viewer */}
      <div
        id="pdf-viewer"
        className="rounded-2xl bg-[#1B0D0B] border border-[#B77A53]/30 overflow-hidden shadow-2xl scroll-mt-24"
      >
        {/* Viewer Toolbar */}
        <div className="p-4 sm:p-6 bg-[#2A1512] border-b border-[#B77A53]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#F4A477] block">
              Full PDF Preview
            </span>
            <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-[#F7F3EF]">
              {active.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATALOG_BROCHURES.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#D98252] text-[#1B0D0B]"
                    : "bg-[#1B0D0B] border border-[#B77A53]/25 text-[#F7F3EF]/80 hover:border-[#D98252]"
                }`}
              >
                {b.shortTitle}
              </button>
            ))}

            <a
              href={active.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/35 text-[#F7F3EF] text-[11px] uppercase tracking-[0.14em] font-semibold hover:border-[#F4A477] hover:text-[#F4A477] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full View</span>
            </a>

            <a
              href={active.file}
              download={active.fileName}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-[11px] uppercase tracking-[0.14em] font-bold hover:brightness-110 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Embedded Full-Width PDF Frame */}
        <div className="w-full bg-[#1B0D0B]">
          <iframe
            key={active.file}
            src={`${active.file}#view=FitH`}
            title={active.title}
            className="w-full h-[65vh] sm:h-[78vh] border-0 bg-[#1B0D0B]"
          />
        </div>

        {/* Mobile/Fallback Footer Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#2A1512]/80 border-t border-[#B77A53]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F7F3EF]/75">
          <span>
            Viewing {active.title} · {active.category}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={active.file}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4A477] hover:underline font-semibold"
            >
              Open Full PDF Tab
            </a>
            <a
              href={active.file}
              download={active.fileName}
              className="text-[#D98252] hover:underline font-semibold"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
