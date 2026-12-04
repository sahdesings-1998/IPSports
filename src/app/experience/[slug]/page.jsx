import Link from "next/link";
import { notFound } from "next/navigation";
import EnquirySection from "@/components/EnquirySection";
import { CASE_STUDIES } from "@/data/ipsports";
import { ArrowLeft, ArrowRight, Check, Quote } from "lucide-react";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study | IPSPORTS" };
  return {
    title: `${cs.shortTitle} | IPSPORTS`,
    description: cs.intro,
  };
}

function CaseStudyNav({ prevStudy, nextStudy, light = false }) {
  return (
    <div
      className={`pt-8 border-t flex flex-wrap items-center justify-between gap-4 ${
        light ? "border-black/10" : "border-[#B77A53]/25"
      }`}
    >
      {prevStudy ? (
        <Link
          href={`/experience/${prevStudy.slug}`}
          className={`inline-flex items-center gap-2.5 text-sm font-semibold transition-colors ${
            light
              ? "text-[#2A1512]/80 hover:text-[#D98252]"
              : "text-[#F7F3EF]/80 hover:text-[#F4A477]"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous: {prevStudy.title}</span>
        </Link>
      ) : (
        <span />
      )}

      {nextStudy && (
        <Link
          href={`/experience/${nextStudy.slug}`}
          className={`inline-flex items-center gap-2.5 text-sm font-semibold transition-colors ml-auto ${
            light
              ? "text-[#2A1512]/80 hover:text-[#D98252]"
              : "text-[#F7F3EF]/80 hover:text-[#F4A477]"
          }`}
        >
          <span>Next: {nextStudy.title}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const cs = CASE_STUDIES[idx];
  const prevStudy = idx > 0 ? CASE_STUDIES[idx - 1] : null;
  const nextStudy = idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null;

  return (
    <>
      {idx === 0 && (
        <>
          {/* Layout A (Widnes Town FC): Espresso Hero + Warm Off-White Gallery */}
          <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-espresso-glow border-b border-[#B77A53]/20">
            <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F7F3EF]/65 hover:text-[#F4A477] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to all case studies</span>
                </Link>
                <span className="block text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477]">
                  {cs.subtitle}
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#F7F3EF]">
                  {cs.shortTitle}
                </h1>
                <p className="text-lg md:text-xl text-[#F7F3EF]/85 font-light leading-relaxed">
                  {cs.intro}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {cs.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-[#F7F3EF]/85">
                      <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#B77A53]/30 bg-[#2A1512]">
                  <img
                    src={cs.heroImage}
                    alt={cs.title}
                    className="w-full h-auto max-h-[560px] object-cover object-top block"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#F7F3EF] text-[#2A1512] py-20 md:py-28 px-6 md:px-12 xl:px-16">
            <div className="w-full max-w-[1680px] mx-auto space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
                    What we did
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-snug">
                    {cs.sectionHeading}
                  </h2>
                </div>
                <p className="lg:col-span-7 text-base md:text-lg text-neutral-700 font-light leading-relaxed">
                  {cs.summary}
                </p>
              </div>

              <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
                {cs.gallery.map((img) => (
                  <div
                    key={img.src}
                    className="break-inside-avoid rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm group"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>

              <CaseStudyNav prevStudy={prevStudy} nextStudy={nextStudy} light />
            </div>
          </section>
        </>
      )}

      {idx === 1 && (
        <>
          {/* Layout B (The Wolves Report): Centered Burnt-Brown Editorial Hero + Split Sticky Dark Chocolate Gallery */}
          <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12 xl:px-16 bg-burnt-gradient text-[#F7F3EF] border-b border-[#B77A53]/25">
            <div className="w-full max-w-[1680px] mx-auto space-y-10">
              <div className="max-w-3xl mx-auto text-center space-y-5">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F7F3EF]/70 hover:text-[#F4A477] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to all case studies</span>
                </Link>
                <span className="block text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477]">
                  {cs.subtitle}
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
                  {cs.shortTitle}
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-[#F7F3EF]/85 font-light leading-relaxed">
                  {cs.intro}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#B77A53]/30 bg-[#1B0D0B] max-w-5xl mx-auto">
                <img
                  src={cs.heroImage}
                  alt={cs.title}
                  className="w-full h-auto max-h-[560px] object-cover object-center block"
                />
              </div>
            </div>
          </section>

          <section className="bg-[#F7F3EF] text-[#2A1512] py-20 md:py-28 px-6 md:px-12 xl:px-16">
            <div className="w-full max-w-[1680px] mx-auto space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                  <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
                    What we did
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-snug">
                    {cs.sectionHeading}
                  </h2>
                  <p className="text-base text-neutral-700 font-light leading-relaxed">
                    {cs.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-black/10">
                    {cs.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-sm text-neutral-800">
                        <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7 columns-1 sm:columns-2 gap-5 space-y-5">
                  {cs.gallery.map((img) => (
                    <div
                      key={img.src}
                      className="break-inside-avoid rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm group"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <CaseStudyNav prevStudy={prevStudy} nextStudy={nextStudy} light />
            </div>
          </section>
        </>
      )}

      {idx >= 2 && (
        <>
          {/* Layout C (OGP Wolves): Warm Off-White Reversed Hero + Deep Espresso Showcase & Quotes */}
          <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
            <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#2A1512] shadow-sm max-w-xl mx-auto">
                  <img
                    src={cs.heroImage}
                    alt={cs.title}
                    className="w-full h-auto max-h-[580px] object-cover object-top block"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-[#D98252] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to all case studies</span>
                </Link>
                <span className="block text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53]">
                  {cs.subtitle}
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
                  {cs.shortTitle}
                </h1>
                <p className="text-lg md:text-xl text-neutral-700 font-light leading-relaxed">
                  {cs.intro}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {cs.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-neutral-800">
                      <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-chocolate-glow text-[#F7F3EF] py-20 md:py-28 px-6 md:px-12 xl:px-16 border-b border-[#B77A53]/20">
            <div className="w-full max-w-[1680px] mx-auto space-y-12">
              <div className="max-w-4xl space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477]">
                  What we did
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-snug">
                  {cs.sectionHeading}
                </h2>
                <p className="text-base md:text-lg text-[#F7F3EF]/75 font-light leading-relaxed">
                  {cs.summary}
                </p>
              </div>

              <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
                {cs.gallery.map((img) => (
                  <div
                    key={img.src}
                    className="break-inside-avoid rounded-2xl overflow-hidden border border-[#B77A53]/25 bg-[#1B0D0B] group"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {cs.quotes && (
            <section className="bg-[#F7F3EF] text-[#2A1512] py-16 md:py-24 px-6 md:px-12 xl:px-16">
              <div className="w-full max-w-[1680px] mx-auto space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cs.quotes.map((q, i) => (
                    <div
                      key={i}
                      className="p-7 rounded-2xl bg-white border border-black/10 shadow-sm space-y-4 flex flex-col justify-between"
                    >
                      <div>
                        <Quote className="w-5 h-5 text-[#D98252] mb-3" />
                        <p className="text-sm md:text-base text-neutral-700 font-light leading-relaxed">
                          &ldquo;{q.quote}&rdquo;
                        </p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.18em] font-bold text-[#54271D]">
                        — {q.author}
                      </p>
                    </div>
                  ))}
                </div>

                <CaseStudyNav prevStudy={prevStudy} nextStudy={nextStudy} light />
              </div>
            </section>
          )}
        </>
      )}

      <EnquirySection />
    </>
  );
}
