import Link from "next/link";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import EnquirySection from "@/components/EnquirySection";
import { PRODUCTION_TESTIMONIALS } from "@/data/ipsports";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Teamwear Production in Our Own Facility | IPSPORTS",
  description:
    "IPsports is manufactured in a 2000m² factory that adheres to strict, high standards to deliver industry-leading sports uniforms, sportswear and corporate apparel.",
};

const FACTORY_GALLERY = [
  { src: "/images/prod-cutting.jpg", alt: "Precision fabric cutting" },
  { src: "/images/prod-stitching.jpg", alt: "Garment stitching line" },
  { src: "/images/prod-machine2.jpg", alt: "Industrial textile finishing machine" },
  { src: "/images/prod-packing.jpg", alt: "Quality packing and dispatch" },
];

export default function ProductionPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/services-trimming.jpg"
            alt="IPSPORTS production facility"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/65 to-[#050505]" />
        </div>

        <div className="relative z-10 w-full max-w-[1680px] mx-auto space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#D7A67E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all services</span>
          </Link>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
            Production
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-3xl">
            IPsports is manufactured in a 2000m² factory that adheres to strict, high
            standards to deliver industry-leading sports uniforms, sportswear and
            corporate apparel.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>ENQUIRE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0B0B] py-20 md:py-28 px-6 md:px-12 xl:px-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              Own Factory Control
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-snug">
              99% of sportswear manufacturers use a shared factory that manufactures for
              multiple clients. Because we are partners with our factory, we have complete
              control over quality, timelines and schedules, mitigating unforeseen quality
              or delivery concerns.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg bg-[#111111] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D7A67E]">
                Rigorous production schedule
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                Stay informed at every production stage with updates from our dedicated
                in-house teams. We deliver custom uniforms within 12 weeks of final
                approval or choose airfreight shipping to reduce delivery time by three
                weeks.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-[#111111] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D7A67E]">
                Sublimation
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                IPsports sublimation facility operates in an environmentally controlled,
                dust and lint-free environment. We use premium Italian inks and maintain
                strict quality control to ensure precise, detailed designs with consistent
                Pantone colour matching across all fabrics.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-[#111111] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D7A67E]">
                Cut, make, sew
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                Our cut-and-sew sportswear features expert craftsmanship and precise
                details. In addition to polos and tracksuits, we create ski jackets,
                puffer vests, gym wear and more—manufactured in our exclusive factory.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FACTORY_GALLERY.map((img) => (
              <div
                key={img.src}
                className="aspect-[4/3] rounded-sm overflow-hidden border border-white/10 bg-[#111111] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialCarousel items={PRODUCTION_TESTIMONIALS} />

      <EnquirySection />
    </>
  );
}
