import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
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
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/prod-machine2.jpg"
            alt="IPSPORTS textile R&D and manufacturing"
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
            Innovation
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-3xl">
            Innovation drives everything we do at IPsports. Our in-house R&amp;D team
            collaborates with key partners to continuously advance our sportswear
            technology and performance. We go beyond traditional design, starting our
            innovation process at conception - meticulously considering the form, fit,
            fabrics, and function of every garment.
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
              How we innovate
            </span>
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed">
              Recognising a market gap, we are pioneering accessible, custom sportswear
              that serves athletes of all levels and abilities. Our commitment to
              advancement means each new garment builds on extensive research and testing,
              constantly pushing boundaries to give our athletes that crucial performance
              edge.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white">
            Our comprehensive design approach focuses on key areas that drive excellence:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INNOVATION_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-8 rounded-lg bg-[#111111] border border-white/10 space-y-3 hover:border-[#D7A67E]/50 transition-colors"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D7A67E]">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
