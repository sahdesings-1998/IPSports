import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Teamwear Services | IPSPORTS",
  description:
    "Our mission is to deliver excellence in custom sportswear, serving everyone from professional athletes to local clubs.",
};

const SERVICES_FULL = [
  {
    title: "Bespoke Design",
    description:
      "Custom-engineered teamwear built from the ground up. We combine tailored ergonomics, specialized technical fabrics, and bespoke artwork to give your brand a true competitive edge.",
    image: "/images/services-orange-jersey.jpg",
    href: "/services/bespoke-design",
  },
  {
    title: "Production",
    description:
      "Precision manufacturing scaled for reliability. From Pantone-matched sublimation to reinforced construction, we deliver commercial grade sportswear on tight, dependable timelines.",
    image: "/images/services-trimming.jpg",
    href: "/services/production",
  },
  {
    title: "Sustainability",
    description:
      "Purpose-built by our founders, IPsports production facility serves the UK's diverse uniform needs while maintaining the highest ethical standards. We're proud to be recognised under the Amfori Business Social Compliance Initiative (BSCI), which demonstrates our commitment to responsible manufacturing.",
    image: "/images/about-pose3.png",
    href: "/services/sustainability",
  },
  {
    title: "Innovation",
    description:
      "Next generation fabric mechanics engineered for peak performance. We integrate moisture mapping knits, ultra light stretch composites, and low profile seam bonding for unrestricted athletic movement.",
    image: "/images/services-machine.jpg",
    href: "/services/innovation",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Light Editorial Header */}
      <section className="relative pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512] overflow-hidden">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Our Services
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-2xl">
              Our mission is to deliver excellence in custom sportswear, serving everyone
              from professional athletes to local clubs.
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
                src="/images/services-ironing.jpg"
                alt="IPSPORTS garment finishing workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Warm Cream 4-Service Bento Grid */}
      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block mb-3">
              End-to-End
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              Our manufacturing services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_FULL.map((s, idx) => (
              <SpotlightCard
                key={s.title}
                spotlightColor="rgba(215, 166, 126, 0.24)"
                className="group bg-white border border-black/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#B77A53]/60 hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#2A1512]">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#2A1512]/85 text-[10px] uppercase tracking-[0.2em] font-bold text-[#D98252]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="p-7 sm:p-8 space-y-3">
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-[#2A1512] group-hover:text-[#B77A53] transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
                <div className="px-7 sm:px-8 pb-8">
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2A1512] hover:text-white transition-all"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
