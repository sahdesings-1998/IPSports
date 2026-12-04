"use client";

import React, { useState } from "react";
import { FABRICS_LIST } from "@/data/ipsports";
import { Maximize2, X } from "lucide-react";

const CATEGORIES = [
  "All",
  "Performance Knit",
  "Fleece & Warmth",
  "Weather Protection",
  "Eco & Stretch",
];

export default function FabricsCatalog() {
  const [category, setCategory] = useState("All");
  const [activeFabric, setActiveFabric] = useState(null);

  const filtered =
    category === "All"
      ? FABRICS_LIST
      : FABRICS_LIST.filter((f) => f.category === category);

  return (
    <section className="bg-[#1B0D0B] py-20 md:py-28 px-6 md:px-12 xl:px-16">
      <div className="w-full max-w-[1680px] mx-auto space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D98252] block mb-2">
              Material Library
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
              Technical Fabrics ({filtered.length})
            </h2>
          </div>

          <div className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar gap-2 pb-1 sm:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-sm text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? "bg-[#D98252] text-[#1B0D0B]"
                    : "bg-[#2A1512] border border-white/10 text-white/75 hover:border-[#D98252]/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-8 pb-4 md:pb-0 no-scrollbar">
          {filtered.map((fabric) => (
            <div
              key={fabric.id}
              className="w-[82vw] min-w-[230px] max-w-[330px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center group bg-[#2A1512] border border-white/10 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#D98252]/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveFabric(fabric)}
                  className="relative w-full aspect-[3/4] overflow-hidden bg-[#1B0D0B] block cursor-pointer"
                >
                  <img
                    src={fabric.image}
                    alt={`${fabric.name} fabric swatch`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#1B0D0B]/80 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-[0.18em] text-white opacity-90 group-hover:text-[#D98252]">
                    <Maximize2 className="w-3 h-3" />
                    <span>View fullsize</span>
                  </span>
                </button>

                <div className="p-7 space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D98252]">
                    {fabric.category}
                  </span>
                  <h3 className="text-2xl font-bold uppercase tracking-wide text-white">
                    {fabric.name}
                  </h3>
                  <p className="text-sm text-white/75 font-light leading-relaxed">
                    {fabric.description}
                  </p>
                  {fabric.details && (
                    <p className="text-xs text-white/55 font-light leading-relaxed pt-1">
                      {fabric.details}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeFabric && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0D0B]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveFabric(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#2A1512] border border-white/15 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveFabric(null)}
              aria-label="Close fabric preview"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1B0D0B]/80 text-white hover:text-[#D98252] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[60vh] overflow-hidden bg-black">
              <img
                src={activeFabric.image}
                alt={activeFabric.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2 border-t border-white/10">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D98252]">
                {activeFabric.category}
              </span>
              <h3 className="text-2xl font-bold uppercase text-white">
                {activeFabric.name}
              </h3>
              <p className="text-sm text-white/80 font-light leading-relaxed">
                {activeFabric.description}
              </p>
              {activeFabric.details && (
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  {activeFabric.details}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
