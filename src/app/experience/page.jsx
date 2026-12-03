import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import { CASE_STUDIES } from "@/data/ipsports";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Our Work With Clubs | IPSPORTS",
  description:
    "Explore a curated collection of our past work with clubs and supporters groups, including Widnes Town FC and OGP - Wolves.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
            Case Studies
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

      <section className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="group bg-[#111111] border border-white/10 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#D7A67E]/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D7A67E]">
                    {cs.subtitle}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                    {cs.title}
                  </h2>
                  <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                    {cs.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {cs.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 text-sm text-white/85"
                      >
                        <Check className="w-4 h-4 text-[#D7A67E] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-8 pb-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>Start Your Club Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
