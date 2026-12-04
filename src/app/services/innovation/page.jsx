import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Fabric Innovation | IPSPORTS",
  description:
    "Innovation drives everything we do at IPsports. Our in-house R&D team collaborates with key partners to advance sportswear technology and performance.",
};

const INNOVATION_PILLARS = [
  {
    title: "Function & Performance",
    description:
      "Innovation and quality drive IPsports technical advancement in sportswear, drawing on the knowledge gained by our partners’ success in Australia and New Zealand with performance-engineered garments that are trusted by athletes.",
  },
  {
    title: "Fit & Form",
    description:
      "A perfect fit is essential for peak performance. IPsports consider every design detail - from stitching and panelling to materials and necklines - through direct athlete collaboration.",
  },
  {
    title: "Fabric technology",
    description:
      "With our manufacturing partner, being specialists in fabric technology research and development, IPsports aim to redefine performance wear with exclusive innovations unmatched in the industry. Our extensive library of high-performance fabrics enables unlimited design possibilities while maintaining easy care and durability.",
  },
  {
    title: "Design",
    description:
      "Design excellence sets IPsports apart. We blend daring colours, powerful graphics, and advanced materials to ensure teams stand out. Every uniform tells a story - modernizing tradition while creating new legacies.",
  },
];

export default function InnovationPage() {
  return (
    <>
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F6F4] text-[#111111]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-[#9E6B43] transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all services</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#111111", "#9E6B43", "#111111"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Innovation
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-3xl">
              Innovation drives everything we do at IPsports. Our in-house R&amp;D team
              collaborates with key partners to continuously advance our sportswear
              technology and performance. We go beyond traditional design, starting our
              innovation process at conception - meticulously considering the form, fit,
              fabrics, and function of every garment.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#111111] hover:text-white transition-all"
              >
                <span>ENQUIRE NOW</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
              <img
                src="/images/prod-machine2.jpg"
                alt="IPSPORTS textile R&D and manufacturing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EBE6DF] text-[#111111] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#9E6B43]">
              How we innovate
            </span>
            <p className="text-xl md:text-2xl text-[#111111] font-medium leading-relaxed">
              Recognising a market gap, we are pioneering accessible, custom sportswear
              that serves athletes of all levels and abilities. Our commitment to
              advancement means each new garment builds on extensive research and testing,
              constantly pushing boundaries to give our athletes that crucial performance
              edge.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
            Our comprehensive design approach focuses on key areas that drive excellence:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INNOVATION_PILLARS.map((pillar, idx) => (
              <SpotlightCard
                key={pillar.title}
                spotlightColor="rgba(215, 166, 126, 0.22)"
                className="p-8 rounded-2xl bg-white border border-black/10 space-y-3 hover:border-[#9E6B43]/60 transition-colors shadow-sm"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#9E6B43] block">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-wide text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
