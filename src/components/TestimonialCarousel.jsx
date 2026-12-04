"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import GradientText from "@/components/GradientText";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialCarousel({
  items,
  title = "What our customers say",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  const scrollToCard = (idx) => {
    setActiveIndex(idx);
    const el = cardRefs.current[idx];
    if (el && window.innerWidth < 768) {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const prev = () => scrollToCard(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
  const next = () => scrollToCard(activeIndex === items.length - 1 ? 0 : activeIndex + 1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        y: 26,
        scale: 0.98,
        duration: 0.65,
        stagger: 0.1,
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
      className="bg-[#F7F3EF] text-[#2A1512] border-t border-black/5 py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 xl:px-16 overflow-hidden"
    >
      <div className="w-full max-w-[1680px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block mb-3">
              Club &amp; Athlete Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                {title}
              </GradientText>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-3 rounded-lg bg-white border border-black/10 text-[#2A1512] hover:bg-[#2A1512] hover:text-white active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-3 rounded-lg bg-white border border-black/10 text-[#2A1512] hover:bg-[#2A1512] hover:text-white active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-6 lg:gap-8 pb-4 md:pb-0 no-scrollbar">
          {items.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <div
                key={`${item.author}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => scrollToCard(idx)}
                className={`testimonial-card w-[82vw] min-w-[230px] max-w-[360px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center p-6 sm:p-9 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isHighlighted
                    ? "bg-[#2A1512] text-white border-[#D98252] -translate-y-1 shadow-xl"
                    : "bg-white text-[#2A1512] border-black/10 hover:border-[#D98252]/60"
                }`}
              >
                <div>
                  <Quote className="w-6 h-6 text-[#D98252] mb-5" />
                  <p
                    className={`text-sm md:text-base font-light leading-relaxed mb-6 ${
                      isHighlighted ? "text-white/85" : "text-neutral-700"
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <p
                  className={`text-xs uppercase tracking-[0.2em] font-bold ${
                    isHighlighted ? "text-[#D98252]" : "text-[#B77A53]"
                  }`}
                >
                  — {item.author}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
