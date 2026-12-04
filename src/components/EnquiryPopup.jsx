"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const SPORTS = [
  "Football",
  "Rugby",
  "Cricket",
  "Golf",
  "Netball / Basketball / Tennis",
  "School / Corporate",
];

const GARMENTS = [
  "Matchday Kits",
  "Training Wear",
  "Bench Coats & Jackets",
  "Polos & Leisurewear",
  "Full Club Shop",
  "Custom Accessories",
];

const FABRICS = [
  { name: "Active-Flex", desc: "Cotton-like comfort with nylon durability" },
  { name: "Active Sub UltraDry", desc: "Ultra-light moisture wicking + Polygiene" },
  { name: "Barricade Lite", desc: "High-intensity sublimation match fabric" },
  { name: "Pro Flex", desc: "100% waterproof sideline protection" },
  { name: "Nano-Fuse", desc: "Eco bamboo charcoal breathable knit" },
  { name: "Recommend for us", desc: "Let our UK team advise best fabric" },
];

const QUANTITIES = ["15–30 Kits", "30–75 Kits", "75–150 Kits", "150+ Kits"];

export default function EnquiryPopup({ isOpen, onClose, prefill }) {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [data, setData] = useState({
    sport: "",
    garments: prefill?.garments || [],
    fabric: prefill?.fabric || "",
    quantity: "",
    deadline: "",
    freeMockup: true,
    freeClubShop: true,
    notes: prefill?.notes || "",
    firstName: "",
    lastName: "",
    clubName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleGarment = (item) => {
    setError("");
    setData((prev) => ({
      ...prev,
      garments: prev.garments.includes(item)
        ? prev.garments.filter((g) => g !== item)
        : [...prev.garments, item],
    }));
  };

  const validateStep = () => {
    if (step === 1 && !data.sport) {
      setError("Please select your sport or organisation type.");
      return false;
    }
    if (step === 2 && data.garments.length === 0) {
      setError("Please select at least one garment or service.");
      return false;
    }
    if (step === 3 && !data.fabric) {
      setError("Please choose a fabric preference.");
      return false;
    }
    if (step === 4 && !data.quantity) {
      setError("Please select an estimated quantity.");
      return false;
    }
    if (step === 6) {
      if (!data.firstName.trim() || !data.lastName.trim() || !data.email.trim()) {
        setError("Please complete First Name, Last Name, and Email.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        setError("Please enter a valid email address.");
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < 6) setStep((s) => s + 1);
  };

  const handleBack = () => {
    setError("");
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    setError("");
    onClose();
  };

  const progress = Math.round((step / 6) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
      className="fixed inset-0 z-[70] bg-[#050505]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#111111] border border-white/15 text-white shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar & Progress */}
        <div className="px-5 sm:px-8 pt-6 pb-4 border-b border-white/10 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] font-bold text-[#D7A67E]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>6-Step Club Enquiry</span>
              </span>
              <h2
                id="enquiry-popup-title"
                className="text-xl sm:text-2xl font-black uppercase tracking-tight mt-1"
              >
                {submitted ? "Enquiry Confirmed" : `Step ${step} of 6`}
              </h2>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close enquiry popup"
              className="p-2 rounded-lg bg-[#050505] border border-white/15 text-white/75 hover:text-[#D7A67E] hover:border-[#D7A67E]/60 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!submitted && (
            <div className="space-y-2">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#D7A67E] transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={n > step}
                    onClick={() => {
                      if (n < step) {
                        setError("");
                        setStep(n);
                      }
                    }}
                    className={`h-1.5 rounded-full transition-colors ${
                      n <= step ? "bg-[#D7A67E]" : "bg-white/10"
                    } ${n < step ? "cursor-pointer" : "cursor-default"}`}
                    aria-label={`Step ${n}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 max-h-[68vh] overflow-y-auto">
          {submitted ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-[#D7A67E]">
                <CheckCircle2 className="w-7 h-7 shrink-0" />
                <p className="text-base sm:text-lg font-semibold text-white">
                  Thank you, {data.firstName}! Your bespoke teamwear brief is ready.
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-[#050505] border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
                <div>
                  <span className="text-white/45 uppercase block mb-0.5">Sport</span>
                  <span className="font-semibold text-white">{data.sport}</span>
                </div>
                <div>
                  <span className="text-white/45 uppercase block mb-0.5">Quantity</span>
                  <span className="font-semibold text-white">{data.quantity}</span>
                </div>
                <div>
                  <span className="text-white/45 uppercase block mb-0.5">Fabric</span>
                  <span className="font-semibold text-white">{data.fabric}</span>
                </div>
                <div>
                  <span className="text-white/45 uppercase block mb-0.5">Garments</span>
                  <span className="font-semibold text-white">
                    {data.garments.join(", ")}
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Our Manchester team will contact you at{" "}
                <span className="text-[#D7A67E]">{data.email}</span> with your free
                mockup and club shop details.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#e5bc9a] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <p className="text-sm text-white/80">
                    Which sport or organisation are we designing for?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SPORTS.map((item) => {
                      const active = data.sport === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setError("");
                            setData((p) => ({ ...p, sport: item }));
                          }}
                          className={`p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? "bg-[#D7A67E] text-[#050505] border-[#D7A67E]"
                              : "bg-[#050505] text-white/85 border-white/15 hover:border-[#D7A67E]/60"
                          }`}
                        >
                          <span>{item}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-sm text-white/80">
                    Select the garments &amp; services you need (choose all that apply):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {GARMENTS.map((item) => {
                      const active = data.garments.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleGarment(item)}
                          className={`p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? "bg-[#D7A67E] text-[#050505] border-[#D7A67E]"
                              : "bg-[#050505] text-white/85 border-white/15 hover:border-[#D7A67E]/60"
                          }`}
                        >
                          <span>{item}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-sm text-white/80">
                    Select your preferred technical fabric:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FABRICS.map((f) => {
                      const active = data.fabric === f.name;
                      return (
                        <button
                          key={f.name}
                          type="button"
                          onClick={() => {
                            setError("");
                            setData((p) => ({ ...p, fabric: f.name }));
                          }}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? "bg-[#1B1511] border-[#D7A67E] text-white"
                              : "bg-[#050505] border-white/15 text-white/80 hover:border-white/35"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#D7A67E]">
                              {f.name}
                            </span>
                            {active && <Check className="w-4 h-4 text-[#D7A67E]" />}
                          </div>
                          <span className="text-xs text-white/60 block mt-1">
                            {f.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <div className="space-y-3">
                    <p className="text-sm text-white/80">
                      Estimated kit order size:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {QUANTITIES.map((q) => {
                        const active = data.quantity === q;
                        return (
                          <button
                            key={q}
                            type="button"
                            onClick={() => {
                              setError("");
                              setData((p) => ({ ...p, quantity: q }));
                            }}
                            className={`p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#D7A67E] text-[#050505] border-[#D7A67E]"
                                : "bg-[#050505] text-white/80 border-white/15 hover:border-[#D7A67E]/60"
                            }`}
                          >
                            {q}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-2">
                      Target Delivery Deadline (Optional)
                    </label>
                    <input
                      type="date"
                      value={data.deadline}
                      onChange={(e) =>
                        setData((p) => ({ ...p, deadline: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <p className="text-sm text-white/80">
                    Include complimentary club extras &amp; colour notes:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setData((p) => ({ ...p, freeMockup: !p.freeMockup }))
                      }
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        data.freeMockup
                          ? "bg-[#1B1511] border-[#D7A67E]"
                          : "bg-[#050505] border-white/15"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">
                          Free Kit Mockup
                        </span>
                        {data.freeMockup && (
                          <Check className="w-4 h-4 text-[#D7A67E]" />
                        )}
                      </div>
                      <span className="text-xs text-white/60 block mt-1">
                        Unlimited revisions until approved
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setData((p) => ({ ...p, freeClubShop: !p.freeClubShop }))
                      }
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        data.freeClubShop
                          ? "bg-[#1B1511] border-[#D7A67E]"
                          : "bg-[#050505] border-white/15"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">
                          Free Online Club Shop
                        </span>
                        {data.freeClubShop && (
                          <Check className="w-4 h-4 text-[#D7A67E]" />
                        )}
                      </div>
                      <span className="text-xs text-white/60 block mt-1">
                        Direct ordering for club members
                      </span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-2">
                      Club Colours / Design Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Navy & old gold, sponsor logo on front..."
                      value={data.notes}
                      onChange={(e) =>
                        setData((p) => ({ ...p, notes: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#050505] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#D7A67E]"
                    />
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1.5">
                        First Name <span className="text-[#D7A67E]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={data.firstName}
                        onChange={(e) =>
                          setData((p) => ({ ...p, firstName: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1.5">
                        Last Name <span className="text-[#D7A67E]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={data.lastName}
                        onChange={(e) =>
                          setData((p) => ({ ...p, lastName: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1.5">
                      Club / Organisation
                    </label>
                    <input
                      type="text"
                      value={data.clubName}
                      onChange={(e) =>
                        setData((p) => ({ ...p, clubName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1.5">
                        Email <span className="text-[#D7A67E]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={data.email}
                        onChange={(e) =>
                          setData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.15em] text-white/70 mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={data.phone}
                        onChange={(e) =>
                          setData((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#050505] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D7A67E]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs text-[#D7A67E] font-medium">{error}</p>
              )}

              {/* Step Footer Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 text-xs uppercase tracking-[0.16em] font-semibold text-white/80 hover:border-white/40 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  )}
                  <Link
                    href="/contact"
                    onClick={resetAndClose}
                    className="text-[11px] text-white/45 hover:text-[#D7A67E] underline underline-offset-4"
                  >
                    Full Contact Page
                  </Link>
                </div>

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#e5bc9a] active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#e5bc9a] active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <Check className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
