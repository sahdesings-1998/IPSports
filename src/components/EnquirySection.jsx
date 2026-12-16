"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Mail,
  Phone,
  Sparkles,
  Check,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { SITE_INFO } from "@/data/ipsports";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_OPTIONS = [
  "Bespoke Kit Design",
  "Free Club Mockup",
  "Online Club Shop",
  "Own-Factory Production",
  "Specialist Fabrics",
];

const BUDGET_TIERS = [
  "Under £1,000",
  "£1,000 – £3,000",
  "£3,000 – £10,000",
  "£10,000+",
];

const PROMISES = [
  "Free custom kit mockup",
  "Free online club shop",
  "Pantone-matched sublimation",
  "Guaranteed factory timelines",
];

export default function EnquirySection() {
  const [selectedServices, setSelectedServices] = useState(["Bespoke Kit Design"]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    budget: "",
    deadline: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }

      gsap.from(".enquire-panel", {
        y: 28,
        scale: 0.985,
        duration: 0.75,
        stagger: 0.12,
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

  const toggleService = (item) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="enquire"
      className="bg-white py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 xl:px-16 text-[#1B0D0B] overflow-hidden border-t border-[#1B0D0B]/10"
    >
      <div className="w-full max-w-[1680px] mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1B0D0B]/10 pb-8">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Consultation</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase">
              <GradientText
                colors={["#1B0D0B", "#B77A53", "#D98252", "#1B0D0B"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Enquire about our services
              </GradientText>
            </h2>
          </div>

          <p className="text-[#1B0D0B]/70 text-sm sm:text-base font-light leading-relaxed max-w-xl">
            Ready to transform your next product with advanced textiles? Contact us for a
            no-obligation consultation and discover how our expertise can give you a
            competitive edge.
          </p>
        </div>

        {/* Two-Column Interactive Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Visual & Direct Contact Card */}
          <div className="enquire-panel lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#1B0D0B]/10 bg-[#2A1512] shadow-xl shadow-[#1B0D0B]/10 flex flex-col justify-between min-h-[440px]">
            <div className="absolute inset-0">
              <img
                ref={imgRef}
                src="/images/enquire-jacket.jpg"
                alt="Orange and black bespoke sports jacket resting on a wooden table"
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B0D0B] via-[#1B0D0B]/65 to-[#1B0D0B]/30" />
            </div>

            {/* Top Floating Badge */}
            <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between">
              <div className="px-3.5 py-1.5 rounded-full bg-[#1B0D0B]/70 backdrop-blur-md border border-white/15 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D98252]">
                Direct UK Team
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D98252] to-[#B77A53] border border-white/40 rotate-12 flex items-center justify-center p-2.5 shadow-lg">
                <img
                  src="/images/ip-icon.png"
                  alt=""
                  className="w-full h-full object-contain -rotate-6"
                />
              </div>
            </div>

            {/* Bottom Glassmorphic Info Card */}
            <div className="relative z-10 p-6 sm:p-8 space-y-5">
              <div className="p-5 sm:p-6 rounded-xl bg-[#1B0D0B]/75 backdrop-blur-md border border-white/15 space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#D98252]">
                  Every Club Receives
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROMISES.map((p) => (
                    <div key={p} className="flex items-center gap-2 text-xs text-white/85">
                      <Check className="w-3.5 h-3.5 text-[#D98252] shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-xs">
                  <a
                    href={`mailto:${SITE_INFO.email}?subject=Enquiry`}
                    className="inline-flex items-center gap-2 text-white/85 hover:text-[#D98252] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D98252] shrink-0" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-white/85 hover:text-[#D98252] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D98252] shrink-0" />
                    <span>{SITE_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form Card */}
          <SpotlightCard
            spotlightColor="rgba(183, 122, 83, 0.12)"
            className="enquire-panel lg:col-span-7 rounded-2xl bg-[#F7F3EF] border border-[#1B0D0B]/10 shadow-sm p-4 sm:p-10 md:p-12 flex flex-col justify-center"
          >
            {submitted ? (
              <div className="p-6 sm:p-10 rounded-xl bg-white border border-[#D98252]/45 space-y-5">
                <div className="flex items-center gap-3 text-[#B77A53]">
                  <CheckCircle2 className="w-7 h-7" />
                  <h3 className="text-2xl font-bold uppercase tracking-wide text-[#1B0D0B]">
                    Enquiry Received
                  </h3>
                </div>
                <p className="text-[#1B0D0B]/80 text-sm sm:text-base leading-relaxed">
                  Thank you, <span className="text-[#B77A53] font-semibold">{form.firstName}</span>.
                  Our Manchester team will review your requirements and get back to you
                  regarding your free mockup and club shop.
                </p>

                <div className="p-4 rounded-lg bg-[#F7F3EF] border border-[#1B0D0B]/10 space-y-2 text-xs text-[#1B0D0B]/80">
                  {selectedServices.length > 0 && (
                    <p>
                      <span className="text-[#1B0D0B]/55 uppercase tracking-wider mr-2">
                        Interests:
                      </span>
                      {selectedServices.join(", ")}
                    </p>
                  )}
                  {form.budget && (
                    <p>
                      <span className="text-[#1B0D0B]/55 uppercase tracking-wider mr-2">
                        Budget:
                      </span>
                      {form.budget}
                    </p>
                  )}
                  {form.deadline && (
                    <p>
                      <span className="text-[#1B0D0B]/55 uppercase tracking-wider mr-2">
                        Deadline:
                      </span>
                      {form.deadline}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      firstName: "",
                      lastName: "",
                      email: "",
                      message: "",
                      budget: "",
                      deadline: "",
                    });
                  }}
                  className="px-6 py-3 rounded-lg border border-[#1B0D0B]/20 text-[#1B0D0B] text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#D98252] hover:text-[#B77A53] transition-colors cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-20">
                {/* Interactive Service Interest Chips */}
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.18em] text-[#1B0D0B]/75 font-semibold">
                    What are you looking for?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((item) => {
                      const active = selectedServices.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleService(item)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer border ${
                            active
                              ? "bg-[#D98252] text-[#1B0D0B] border-[#D98252] font-bold"
                              : "bg-white text-[#1B0D0B]/75 border-[#1B0D0B]/15 hover:border-[#D98252]/60 hover:text-[#1B0D0B]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75 mb-2">
                      First Name <span className="text-[#B77A53]">(required)</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full min-w-0 px-4 py-3 rounded-lg bg-white border border-[#1B0D0B]/15 text-[#1B0D0B] placeholder:text-[#1B0D0B]/35 text-sm focus:outline-none focus:border-[#D98252] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75 mb-2">
                      Last Name <span className="text-[#B77A53]">(required)</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full min-w-0 px-4 py-3 rounded-lg bg-white border border-[#1B0D0B]/15 text-[#1B0D0B] placeholder:text-[#1B0D0B]/35 text-sm focus:outline-none focus:border-[#D98252] transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75 mb-2">
                    Email <span className="text-[#B77A53]">(required)</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@club.uk"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full min-w-0 px-4 py-3 rounded-lg bg-white border border-[#1B0D0B]/15 text-[#1B0D0B] placeholder:text-[#1B0D0B]/35 text-sm focus:outline-none focus:border-[#D98252] transition-colors"
                  />
                </div>

                {/* Interactive Budget Tier Selector + Deadline */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-7 space-y-2">
                    <label className="block text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75">
                      Estimated Budget
                    </label>
                    <div className="grid grid-cols-1 min-[300px]:grid-cols-2 gap-2">
                      {BUDGET_TIERS.map((tier) => {
                        const active = form.budget === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, budget: active ? "" : tier })
                            }
                            className={`px-3 py-2.5 rounded-lg text-xs transition-all duration-200 cursor-pointer border text-center ${
                              active
                                ? "bg-[#1B0D0B] text-[#F4A477] border-[#1B0D0B] font-semibold"
                                : "bg-white text-[#1B0D0B]/75 border-[#1B0D0B]/15 hover:border-[#1B0D0B]/35"
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-2">
                    <label className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75">
                      <Calendar className="w-3.5 h-3.5 text-[#B77A53]" />
                      <span>Deadline</span>
                    </label>
                    <input
                      type="date"
                      value={form.deadline}
                      onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                      className="w-full min-w-0 px-4 py-2.5 rounded-lg bg-white border border-[#1B0D0B]/15 text-[#1B0D0B] text-sm focus:outline-none focus:border-[#D98252] transition-colors"
                    />
                    <p className="text-[11px] text-[#1B0D0B]/55 leading-snug">
                      Please let us know if you have a specific deadline in mind.
                    </p>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#1B0D0B]/75 mb-2">
                    Message <span className="text-[#B77A53]">(required)</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your club, colours, kit quantities, or fabric needs..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full min-w-0 px-4 py-3 rounded-lg bg-white border border-[#1B0D0B]/15 text-[#1B0D0B] placeholder:text-[#1B0D0B]/35 text-sm focus:outline-none focus:border-[#D98252] transition-colors resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 hover:scale-[1.02] hover:bg-[#F4A477] active:scale-95 cursor-pointer"
                  >
                    <span>SUBMIT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] text-[#1B0D0B]/55">
                    No-obligation consultation · Free club mockup
                  </span>
                </div>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
