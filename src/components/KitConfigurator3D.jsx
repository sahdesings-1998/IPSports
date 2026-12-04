"use client";

import React, { useState } from "react";
import { RotateCw, ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import GradientText from "@/components/GradientText";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

const GARMENTS = [
  { id: "jersey", label: "Matchday Jersey", desc: "Pantone-sublimated ergonomic fit" },
  { id: "quarterzip", label: "Quarter-Zip Top", desc: "Training & travel performance layer" },
  { id: "coat", label: "Sideline Bench Coat", desc: "Sherpa-lined weather defence" },
];

const BASE_COLORS = [
  { name: "Midnight Navy", hex: "#14213D" },
  { name: "Old Gold", hex: "#D98252" },
  { name: "Obsidian Black", hex: "#161616" },
  { name: "Club Crimson", hex: "#881337" },
  { name: "Forest Green", hex: "#14532D" },
];

const TRIM_COLORS = [
  { name: "IPSPORTS Gold", hex: "#D98252" },
  { name: "Pure White", hex: "#FFFFFF" },
  { name: "Jet Black", hex: "#1B0D0B" },
  { name: "Amber", hex: "#F59E0B" },
];

const COLLAR_FABRICS = [
  { id: "crew", label: "Crew Neck · Active Sub UltraDry", fabric: "Active Sub UltraDry" },
  { id: "polo", label: "Polo Collar · Active-Flex", fabric: "Active-Flex" },
  { id: "zip", label: "High-Neck Zip · Nordic Fleece", fabric: "Nordic Fleece" },
];

export default function KitConfigurator3D() {
  const { openEnquiry } = useEnquiryModal();
  const [step, setStep] = useState(1);
  const [view, setView] = useState("angle"); // 'front' | 'angle' | 'back'
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const [config, setConfig] = useState({
    garment: "jersey",
    base: BASE_COLORS[0],
    trim: TRIM_COLORS[0],
    collar: COLLAR_FABRICS[0],
    crestText: "IP",
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * -12 });
  };

  const viewRotateY =
    view === "front" ? 0 : view === "back" ? 180 : -18;

  return (
    <section className="bg-burnt-gradient text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 border-t border-[#B77A53]/20 overflow-hidden">
      <div className="w-full max-w-[1680px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#B77A53]/20 pb-8">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive 3D Studio</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Build Your Club Kit in 3D
              </GradientText>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 font-light max-w-xl">
            Select your garment, colours, and technical fabric step by step to preview
            your bespoke IPSPORTS kit live in 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Live 3D Garment Stage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="lg:col-span-6 rounded-2xl bg-[#2A1512] border border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[420px] sm:min-h-[500px] relative overflow-hidden"
            style={{ perspective: "1400px" }}
          >
            {/* Subtle radial glow matching selected base colour */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 pointer-events-none transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${config.trim.hex}, transparent 65%)`,
              }}
            />

            {/* Top View Controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-lg bg-[#1B0D0B]/80 border border-white/15 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D98252]">
                {GARMENTS.find((g) => g.id === config.garment)?.label}
              </span>

              <div className="flex items-center gap-1.5 bg-[#1B0D0B]/80 p-1 rounded-lg border border-white/10">
                {[
                  { id: "front", label: "Front" },
                  { id: "angle", label: "3D" },
                  { id: "back", label: "Back" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setView(v.id)}
                    className={`px-3 py-1 rounded-md text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                      view === v.id
                        ? "bg-[#D98252] text-[#1B0D0B]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3D Animated Garment Object */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-6">
              <div
                className="relative w-56 h-64 sm:w-64 sm:h-72 transition-transform duration-700 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${viewRotateY + tilt.x}deg) rotateX(${tilt.y}deg)`,
                }}
              >
                {/* Front Face */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <svg
                    viewBox="0 0 240 270"
                    className="w-full h-full drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)] transition-all duration-500"
                  >
                    {/* Body & Sleeves */}
                    <path
                      d={
                        config.garment === "coat"
                          ? "M65 32 L22 72 L42 150 L62 142 L62 252 L178 252 L178 142 L198 150 L218 72 L175 32 L148 22 C135 36 105 36 92 22 Z"
                          : "M65 32 L18 74 L44 114 L64 98 L64 242 L176 242 L176 98 L196 114 L222 74 L175 32 L148 22 C136 38 104 38 92 22 Z"
                      }
                      fill={config.base.hex}
                      stroke={config.trim.hex}
                      strokeWidth="3"
                      className="transition-colors duration-500"
                    />
                    {/* Sleeve Cuffs */}
                    <path
                      d={
                        config.garment === "coat"
                          ? "M22 72 L42 150 L50 147 L32 76 Z M218 72 L198 150 L190 147 L208 76 Z"
                          : "M18 74 L44 114 L51 107 L27 71 Z M222 74 L196 114 L189 107 L213 71 Z"
                      }
                      fill={config.trim.hex}
                      className="transition-colors duration-500"
                    />
                    {/* Collar / Zip */}
                    {config.collar.id === "polo" ? (
                      <path
                        d="M92 22 L120 52 L148 22 L134 18 L120 38 L106 18 Z"
                        fill={config.trim.hex}
                      />
                    ) : config.collar.id === "zip" || config.garment === "quarterzip" ? (
                      <>
                        <path
                          d="M92 22 L148 22 L142 38 L98 38 Z"
                          fill={config.trim.hex}
                        />
                        <line
                          x1="120"
                          y1="38"
                          x2="120"
                          y2="108"
                          stroke={config.trim.hex}
                          strokeWidth="3.5"
                        />
                      </>
                    ) : (
                      <path
                        d="M92 22 C104 40 136 40 148 22"
                        fill="none"
                        stroke={config.trim.hex}
                        strokeWidth="5"
                      />
                    )}
                    {/* Dynamic Club Crest */}
                    <g transform="translate(136, 76)">
                      <path
                        d="M0 0 L24 0 L24 18 C24 27 12 34 12 34 C12 34 0 27 0 18 Z"
                        fill={config.trim.hex}
                        stroke="#1B0D0B"
                        strokeWidth="1.5"
                      />
                      <text
                        x="12"
                        y="20"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="900"
                        fill={config.trim.hex === "#FFFFFF" ? "#2A1512" : "#1B0D0B"}
                      >
                        {(config.crestText || "IP").slice(0, 3).toUpperCase()}
                      </text>
                    </g>
                    {/* IPSPORTS Chest Mark */}
                    <text
                      x="86"
                      y="96"
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="800"
                      letterSpacing="1.5"
                      fill={config.trim.hex}
                    >
                      IPSPORTS
                    </text>
                  </svg>
                </div>

                {/* Back Face (180deg) */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <svg
                    viewBox="0 0 240 270"
                    className="w-full h-full drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)]"
                  >
                    <path
                      d={
                        config.garment === "coat"
                          ? "M65 32 L22 72 L42 150 L62 142 L62 252 L178 252 L178 142 L198 150 L218 72 L175 32 L148 22 L92 22 Z"
                          : "M65 32 L18 74 L44 114 L64 98 L64 242 L176 242 L176 98 L196 114 L222 74 L175 32 L148 22 L92 22 Z"
                      }
                      fill={config.base.hex}
                      stroke={config.trim.hex}
                      strokeWidth="3"
                    />
                    <text
                      x="120"
                      y="82"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="900"
                      letterSpacing="3"
                      fill={config.trim.hex}
                    >
                      {(config.crestText || "IP").slice(0, 3).toUpperCase()} CLUB
                    </text>
                    <text
                      x="120"
                      y="156"
                      textAnchor="middle"
                      fontSize="64"
                      fontWeight="900"
                      fill={config.trim.hex}
                    >
                      10
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom Summary Bar */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
              <span>
                {config.base.name} · {config.trim.name} · {config.collar.fabric}
              </span>
              <button
                type="button"
                onClick={() =>
                  setView((v) =>
                    v === "front" ? "angle" : v === "angle" ? "back" : "front"
                  )
                }
                className="inline-flex items-center gap-1.5 text-[#D98252] font-semibold hover:underline cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate Model</span>
              </button>
            </div>
          </div>

          {/* Right: 4-Step Interactive Controls */}
          <div className="lg:col-span-6 rounded-2xl bg-[#2A1512] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            {/* Step Progress Tabs */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { n: 1, label: "Garment" },
                { n: 2, label: "Base" },
                { n: 3, label: "Trim" },
                { n: 4, label: "Finish" },
              ].map((s) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setStep(s.n)}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    step === s.n
                      ? "bg-[#54271D] border-[#D98252] text-white"
                      : "bg-[#1B0D0B] border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-widest text-[#D98252] block">
                    0{s.n}
                  </span>
                  <span className="text-xs font-bold block truncate">{s.label}</span>
                </button>
              ))}
            </div>

            {/* Active Step Controls */}
            <div className="flex-1 py-2">
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    1. Choose Garment Silhouette
                  </h3>
                  <div className="space-y-3">
                    {GARMENTS.map((g) => {
                      const active = config.garment === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setConfig((c) => ({ ...c, garment: g.id }))}
                          className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? "bg-[#D98252] text-[#1B0D0B] border-[#D98252]"
                              : "bg-[#1B0D0B] text-white border-white/15 hover:border-[#D98252]/60"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold uppercase">{g.label}</p>
                            <p
                              className={`text-xs mt-0.5 ${
                                active ? "text-[#1B0D0B]/75" : "text-white/60"
                              }`}
                            >
                              {g.desc}
                            </p>
                          </div>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    2. Select Primary Club Colour
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BASE_COLORS.map((col) => {
                      const active = config.base.name === col.name;
                      return (
                        <button
                          key={col.name}
                          type="button"
                          onClick={() => setConfig((c) => ({ ...c, base: col }))}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                            active
                              ? "bg-[#54271D] border-[#D98252]"
                              : "bg-[#1B0D0B] border-white/15 hover:border-white/35"
                          }`}
                        >
                          <span
                            className="w-7 h-7 rounded-lg border border-white/25 shrink-0"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span className="text-sm font-semibold">{col.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    3. Select Accent &amp; Trim Colour
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TRIM_COLORS.map((col) => {
                      const active = config.trim.name === col.name;
                      return (
                        <button
                          key={col.name}
                          type="button"
                          onClick={() => setConfig((c) => ({ ...c, trim: col }))}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                            active
                              ? "bg-[#54271D] border-[#D98252]"
                              : "bg-[#1B0D0B] border-white/15 hover:border-white/35"
                          }`}
                        >
                          <span
                            className="w-7 h-7 rounded-lg border border-white/25 shrink-0"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span className="text-sm font-semibold">{col.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    4. Collar, Fabric &amp; Crest Initials
                  </h3>
                  <div className="space-y-2.5">
                    {COLLAR_FABRICS.map((cf) => {
                      const active = config.collar.id === cf.id;
                      return (
                        <button
                          key={cf.id}
                          type="button"
                          onClick={() => setConfig((c) => ({ ...c, collar: cf }))}
                          className={`w-full p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? "bg-[#D98252] text-[#1B0D0B] border-[#D98252]"
                              : "bg-[#1B0D0B] text-white/85 border-white/15 hover:border-[#D98252]/60"
                          }`}
                        >
                          <span>{cf.label}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-2">
                      Club Crest Initials (up to 3 letters)
                    </label>
                    <input
                      type="text"
                      maxLength={3}
                      value={config.crestText}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, crestText: e.target.value }))
                      }
                      className="w-32 px-4 py-2.5 rounded-lg bg-[#1B0D0B] border border-white/15 text-white text-sm uppercase font-bold tracking-widest focus:outline-none focus:border-[#D98252]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Step Navigation + CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="px-4 py-2.5 rounded-lg border border-white/15 text-xs uppercase tracking-wider font-semibold disabled:opacity-35 hover:border-white/40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                {step < 4 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(4, s + 1))}
                    className="px-4 py-2.5 rounded-lg bg-white text-[#1B0D0B] text-xs uppercase tracking-wider font-bold hover:bg-[#D98252] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    garments: [
                      GARMENTS.find((g) => g.id === config.garment)?.label ||
                        "Matchday Kits",
                    ],
                    fabric: config.collar.fabric,
                    notes: `3D Kit Spec: ${config.base.name} base, ${config.trim.name} trim, ${config.collar.label}, Crest: ${config.crestText.toUpperCase()}`,
                  })
                }
                className="px-5 py-2.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#F4A477] transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request Free Mockup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
