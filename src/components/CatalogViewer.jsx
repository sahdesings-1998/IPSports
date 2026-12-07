"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Download, ExternalLink, Eye, FileText, X } from "lucide-react";
import { CATALOG_BROCHURES } from "@/data/ipsports";
import SpotlightCard from "@/components/SpotlightCard";

export default function CatalogViewer() {
  const searchParams = useSearchParams();
  const docParam = searchParams.get("doc");
  const paramIdx = CATALOG_BROCHURES.findIndex((b) => b.id === docParam);

  const [selectedIdx, setSelectedIdx] = useState(paramIdx !== -1 ? paramIdx : 0);
  const [modalState, setModalState] = useState(() =>
    paramIdx !== -1 ? { open: true, doc: docParam } : { open: false, doc: null }
  );

  const isOpen = modalState.open;
  const active = CATALOG_BROCHURES[selectedIdx];

  const openViewer = (idx) => {
    setSelectedIdx(idx);
    setModalState({ open: true, doc: CATALOG_BROCHURES[idx].id });
  };

  const closeViewer = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeViewer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* 4 Clean Brochure Cards (No inline iframe scroll trap) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
        {CATALOG_BROCHURES.map((brochure, idx) => {
          const isActive = isOpen && idx === selectedIdx;
          return (
            <SpotlightCard
              key={brochure.id}
              spotlightColor="rgba(217, 130, 82, 0.22)"
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 ${
                isActive
                  ? "bg-white border-[#D98252] shadow-md"
                  : "bg-white border-black/10 hover:border-[#B77A53]/60 shadow-sm"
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
                  onClick={() => openViewer(idx)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2A1512] text-[#F7F3EF] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#54271D] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#F4A477]" />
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

      {/* Smooth Gradual Full PDF Viewer Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} PDF Viewer`}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onClick={closeViewer}
            className="fixed inset-0 z-[70] bg-[#1B0D0B]/90 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl h-[90dvh] rounded-2xl bg-[#1B0D0B] border border-[#B77A53]/35 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Toolbar */}
              <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#2A1512] border-b border-[#B77A53]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shrink-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#F4A477] block">
                      {active.category}
                    </span>
                    <h3 className="text-base sm:text-xl font-black uppercase tracking-tight text-[#F7F3EF]">
                      {active.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={closeViewer}
                    aria-label="Close PDF preview"
                    className="lg:hidden p-2 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/30 text-[#F7F3EF]/80 hover:text-[#F4A477] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Switcher Pills + Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 max-w-full">
                    {CATALOG_BROCHURES.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer ${
                          idx === selectedIdx
                            ? "bg-[#D98252] text-[#1B0D0B]"
                            : "bg-[#1B0D0B] border border-[#B77A53]/25 text-[#F7F3EF]/80 hover:border-[#D98252]"
                        }`}
                      >
                        {b.shortTitle}
                      </button>
                    ))}
                  </div>

                  <a
                    href={active.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/35 text-[#F7F3EF] text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-semibold hover:border-[#F4A477] hover:text-[#F4A477] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">New Tab</span>
                  </a>

                  <a
                    href={active.file}
                    download={active.fileName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-bold hover:brightness-110 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeViewer}
                    aria-label="Close PDF preview"
                    className="hidden lg:inline-flex p-2 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/30 text-[#F7F3EF]/80 hover:text-[#F4A477] hover:border-[#D98252] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* PDF Viewport */}
              <div className="flex-1 min-h-0 bg-[#1B0D0B]">
                <iframe
                  key={active.file}
                  src={`${active.file}#view=FitH`}
                  title={active.title}
                  className="w-full h-full border-0 bg-[#1B0D0B]"
                />
              </div>

              {/* Mobile / Fallback Footer */}
              <div className="px-4 sm:px-6 py-2.5 bg-[#2A1512] border-t border-[#B77A53]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F7F3EF]/75 shrink-0">
                <span className="truncate">{active.title}</span>
                <div className="flex items-center gap-4">
                  <a
                    href={active.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F4A477] hover:underline font-semibold"
                  >
                    Open Full PDF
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
