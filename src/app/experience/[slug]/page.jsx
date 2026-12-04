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

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const cs = CASE_STUDIES[idx];
  const prevStudy = idx > 0 ? CASE_STUDIES[idx - 1] : null;
  const nextStudy = idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null;

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#D7A67E] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all case studies</span>
            </Link>

            <span className="block text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              {cs.subtitle}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              {cs.shortTitle}
            </h1>

            <p className="text-lg md:text-xl text-white/85 font-light leading-relaxed">
              {cs.intro}
            </p>

            <ul className="space-y-2.5 pt-2">
              {cs.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-white/85">
                  <Check className="w-4 h-4 text-[#D7A67E] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#111111]">
              <img
                src={cs.heroImage}
                alt={cs.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Did */}
      <section className="bg-[#0B0B0B] py-20 md:py-28 px-6 md:px-12 xl:px-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              What we did
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-snug">
              {cs.sectionHeading}
            </h2>
            <p className="text-base md:text-lg text-white/75 font-light leading-relaxed">
              {cs.summary}
            </p>
          </div>

          {/* Project Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cs.gallery.map((img) => (
              <div
                key={img.src}
                className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#111111] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* Quotes if available */}
          {cs.quotes && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {cs.quotes.map((q, i) => (
                <div
                  key={i}
                  className="p-7 rounded-2xl bg-[#111111] border border-white/10 space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-5 h-5 text-[#D7A67E] mb-3" />
                    <p className="text-sm md:text-base text-white/85 font-light leading-relaxed">
                      &ldquo;{q.quote}&rdquo;
                    </p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] font-bold text-[#D7A67E]">
                    — {q.author}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            {prevStudy ? (
              <Link
                href={`/experience/${prevStudy.slug}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white/80 hover:text-[#D7A67E] transition-colors"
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
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white/80 hover:text-[#D7A67E] transition-colors ml-auto"
              >
                <span>Next: {nextStudy.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
