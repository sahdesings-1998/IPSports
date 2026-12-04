import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import { CASE_STUDIES } from "@/data/ipsports";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Case Studies | IPSPORTS",
  description:
    "Explore IPSPORTS case studies with clubs and supporters groups, including Widnes Town FC, The Wolves Report, and OGP Wolves.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-espresso-glow border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D98252]">
            Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white max-w-4xl">
            Case Studies
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
            Real clubs, supporter groups, and charity tournaments outfitted from design
            sketch to matchday delivery in our own manufacturing facility.
          </p>
        </div>
      </section>

      <section className="bg-chocolate-glow py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={cs.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#2A1512] border border-white/10 overflow-hidden p-6 sm:p-8 lg:p-10 hover:border-[#D98252]/50 transition-colors"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Link
                  href={`/experience/${cs.slug}`}
                  className="block rounded-xl overflow-hidden bg-[#1B0D0B] group"
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-auto max-h-[520px] object-cover object-top block group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              </div>

              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#D98252] block">
                  0{idx + 1} · {cs.subtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
                  {cs.title}
                </h2>
                <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed">
                  {cs.summary}
                </p>
                <ul className="space-y-2">
                  {cs.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-sm text-white/85"
                    >
                      <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href={`/experience/${cs.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#F4A477] transition-colors"
                  >
                    <span>View Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
