"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARQUEE_IMAGES } from "@/data/ipsports";
import { X, Maximize2 } from "lucide-react";
import GradientText from "@/components/GradientText";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryMarquee() {
  const [selected, setSelected] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray(".gallery-parallax-card").forEach((card, i) => {
          const offset = i % 2 === 0 ? -24 : 24;
          gsap.fromTo(
            card,
            { y: -offset },
            {
              y: offset,
              ease: "none",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });
      });
    }, gridRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section
        ref={gridRef}
        className="w-full overflow-hidden bg-espresso-glow text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16"
      >
        <div className="w-full max-w-[1680px] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block mb-2">
                Kit Showcase
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F7F3EF]">
                <GradientText
                  colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                  animationSpeed={8}
                  variant="linear"
                  followPointer
                >
                  Engineered For Matchday
                </GradientText>
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              <span className="md:hidden">Swipe &amp; tap to inspect →</span>
              <span className="hidden md:inline">Click any garment to inspect</span>
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 sm:gap-5 lg:gap-6 pb-4 md:py-4 no-scrollbar">
            {MARQUEE_IMAGES.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelected(item)}
                className="gallery-parallax-card group relative w-[72vw] min-w-[205px] max-w-[260px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#2A1512] text-left cursor-pointer transition-colors duration-300 hover:border-[#D98252]/70"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B0D0B]/90 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3 sm:p-4">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-[#D98252]">
                    {item.label}
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-white/75 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0D0B]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#2A1512] border border-white/15 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1B0D0B]/80 text-white hover:text-[#D98252] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D98252]">
                {selected.label}
              </span>
              <span className="text-xs text-white/60">{selected.alt}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
