import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { CASE_STUDIES } from "@/data/ipsports";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Our Work With Clubs | IPSPORTS",
  description:
    "Explore a curated collection of our past work with clubs and supporters groups, including Widnes Town FC, The Wolves Report, and OGP - Wolves.",
};

export default function ExperiencePage() {
  const [featured, second, third] = CASE_STUDIES;

  return (
    <>
      {/* 1. Deep Espresso Editorial Header */}
      <section className="pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-espresso-glow text-[#F7F3EF] border-b border-[#B77A53]/20">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
              Experience &amp; Case Studies
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                animationSpeed={8}
                variant="linear"
              >
                A look into some of our case studies.
              </GradientText>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base sm:text-lg text-[#F7F3EF]/80 font-light leading-relaxed">
              Explore a curated collection of our past work, where imagination meets
              strategy. Each project reflects our drive to deliver thoughtful, effective,
              and engaging solutions.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured Case Study (01) on Warm Off-White */}
      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto">
          <SpotlightCard
            spotlightColor="rgba(217, 130, 82, 0.2)"
            className="group rounded-2xl bg-white border border-black/10 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center"
          >
            <Link
              href={`/experience/${featured.slug}`}
              className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden bg-[#1B0D0B] block"
            >
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#1B0D0B]/90 text-[11px] uppercase tracking-[0.2em] font-bold text-[#F4A477]">
                01 · Featured
              </span>
            </Link>

            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#B77A53] block">
                {featured.subtitle}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#2A1512] group-hover:text-[#54271D] transition-colors">
                <Link href={`/experience/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                {featured.intro}
              </p>
              <ul className="space-y-2.5 pt-1">
                {featured.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-700"
                  >
                    <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href={`/experience/${featured.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-200 hover:bg-[#2A1512] hover:text-[#F7F3EF]"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 3. Case Studies 02 & 03 on Burnt Brown Gradient */}
      <section className="bg-burnt-gradient text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 border-t border-[#B77A53]/25">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 02: Wide Horizontal Feature */}
          <SpotlightCard
            spotlightColor="rgba(244, 164, 119, 0.16)"
            className="lg:col-span-7 group rounded-2xl bg-[#1B0D0B]/85 border border-[#B77A53]/25 overflow-hidden flex flex-col justify-between hover:border-[#D98252]/60 transition-colors"
          >
            <div>
              <Link
                href={`/experience/${second.slug}`}
                className="block relative aspect-[16/10] overflow-hidden bg-[#2A1512]"
              >
                <img
                  src={second.image}
                  alt={second.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1B0D0B]/90 text-[10px] uppercase tracking-[0.2em] font-bold text-[#F4A477]">
                  02
                </span>
              </Link>

              <div className="p-7 sm:p-9 space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F4A477] block">
                  {second.subtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F7F3EF] group-hover:text-[#F4A477] transition-colors">
                  <Link href={`/experience/${second.slug}`}>{second.title}</Link>
                </h2>
                <p className="text-sm sm:text-base text-[#F7F3EF]/75 font-light leading-relaxed">
                  {second.intro}
                </p>
                <ul className="space-y-2 pt-1">
                  {second.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F7F3EF]/85"
                    >
                      <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-7 sm:px-9 pb-8">
              <Link
                href={`/experience/${second.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>

          {/* Card 03: Tall Burnt-Brown Bento Card */}
          <SpotlightCard
            spotlightColor="rgba(244, 164, 119, 0.18)"
            className="lg:col-span-5 group rounded-2xl bg-gradient-to-b from-[#54271D]/80 to-[#1B0D0B] border border-[#B77A53]/30 overflow-hidden flex flex-col justify-between hover:border-[#F4A477]/60 transition-colors"
          >
            <div>
              <Link
                href={`/experience/${third.slug}`}
                className="block relative aspect-[4/5] overflow-hidden bg-[#2A1512]"
              >
                <img
                  src={third.image}
                  alt={third.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1B0D0B]/90 text-[10px] uppercase tracking-[0.2em] font-bold text-[#F4A477]">
                  03
                </span>
              </Link>

              <div className="p-7 sm:p-9 space-y-3.5">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F4A477] block">
                  {third.subtitle}
                </span>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-[#F7F3EF] group-hover:text-[#F4A477] transition-colors">
                  <Link href={`/experience/${third.slug}`}>{third.title}</Link>
                </h2>
                <p className="text-sm text-[#F7F3EF]/80 font-light leading-relaxed">
                  {third.intro}
                </p>
                <ul className="space-y-2 pt-1">
                  {third.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F7F3EF]/85"
                    >
                      <Check className="w-4 h-4 text-[#F4A477] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-7 sm:px-9 pb-8">
              <Link
                href={`/experience/${third.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F7F3EF] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#F4A477] transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
