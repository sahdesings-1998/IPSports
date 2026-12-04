import Link from "next/link";
import KitConfigurator3D from "@/components/KitConfigurator3D";
import EnquirySection from "@/components/EnquirySection";
import { CASE_STUDIES } from "@/data/ipsports";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Our Work With Clubs | IPSPORTS",
  description:
    "Explore a curated collection of our past work with clubs and supporters groups, including Widnes Town FC, The Wolves Report, and OGP - Wolves.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
            Experience &amp; Case Studies
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white max-w-4xl">
            A look into some of our case studies.
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
            Explore a curated collection of our past work, where imagination meets
            strategy. Each project reflects our drive to deliver thoughtful, effective,
            and engaging solutions.
          </p>
        </div>
      </section>

      {/* Three Case Study Sections Linking to Dedicated Detail Pages */}
      <section className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={cs.id}
              className="group bg-[#111111] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D7A67E]/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <Link
                  href={`/experience/${cs.slug}`}
                  className="block relative aspect-[4/3] overflow-hidden bg-black"
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#050505]/80 backdrop-blur-sm border border-white/10 text-[10px] uppercase tracking-[0.2em] font-bold text-[#D7A67E]">
                    0{idx + 1}
                  </span>
                </Link>

                <div className="p-7 sm:p-8 space-y-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D7A67E] block">
                    {cs.subtitle}
                  </span>
                  <h2 className="text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#D7A67E] transition-colors">
                    <Link href={`/experience/${cs.slug}`}>{cs.title}</Link>
                  </h2>
                  <p className="text-sm text-white/75 font-light leading-relaxed">
                    {cs.intro}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {cs.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85"
                      >
                        <Check className="w-4 h-4 text-[#D7A67E] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-8">
                <Link
                  href={`/experience/${cs.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 hover:bg-[#e5bc9a] active:scale-95"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <KitConfigurator3D />

      <EnquirySection />
    </>
  );
}
