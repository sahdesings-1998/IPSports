import Link from "next/link";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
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
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-[#B77A53] transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all services</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Production
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-3xl">
              IPsports is manufactured in a 2000m² factory that adheres to strict, high
              standards to deliver industry-leading sports uniforms, sportswear and
              corporate apparel.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2A1512] hover:text-white transition-all"
              >
                <span>ENQUIRE NOW</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
              <img
                src="/images/services-trimming.jpg"
                alt="IPSPORTS production facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-chocolate-glow text-white py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D98252]">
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
            <SpotlightCard className="p-8 rounded-2xl bg-[#2A1512] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D98252]">
                Rigorous production schedule
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                Stay informed at every production stage with updates from our dedicated
                in-house teams. We deliver custom uniforms within 12 weeks of final
                approval or choose airfreight shipping to reduce delivery time by three
                weeks.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-8 rounded-2xl bg-[#2A1512] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D98252]">
                Sublimation
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                IPsports sublimation facility operates in an environmentally controlled,
                dust and lint-free environment. We use premium Italian inks and maintain
                strict quality control to ensure precise, detailed designs with consistent
                Pantone colour matching across all fabrics.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-8 rounded-2xl bg-[#2A1512] border border-white/10 space-y-4">
              <h3 className="text-xl font-bold uppercase tracking-wide text-[#D98252]">
                Cut, make, sew
              </h3>
              <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                Our cut-and-sew sportswear features expert craftsmanship and precise
                details. In addition to polos and tracksuits, we create ski jackets,
                puffer vests, gym wear and more—manufactured in our exclusive factory.
              </p>
            </SpotlightCard>
          </div>

          <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 pb-2 md:pb-0 no-scrollbar">
            {FACTORY_GALLERY.map((img) => (
              <div
                key={img.src}
                className="w-[74vw] min-w-[205px] max-w-[280px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center aspect-square rounded-2xl overflow-hidden border border-[#B77A53]/25 bg-[#2A1512] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-500"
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
