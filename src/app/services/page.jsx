import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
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
    href: "/about",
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
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/services-ironing.jpg"
            alt="IPSPORTS garment finishing workspace"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/65 to-[#050505]" />
        </div>

        <div className="relative z-10 w-full max-w-[1680px] mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
            Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
            Our mission is to deliver excellence in custom sportswear, serving everyone
            from professional athletes to local clubs.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02] hover:bg-[#e5bc9a]"
            >
              <span>ENQUIRE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E] block mb-3">
              End-to-End
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
              Our manufacturing services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {SERVICES_FULL.map((s) => (
              <div
                key={s.title}
                className="group bg-[#111111] border border-white/10 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#D7A67E]/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-8 space-y-3">
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#D7A67E] transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
                <div className="px-8 pb-8">
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02] hover:bg-[#e5bc9a]"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
