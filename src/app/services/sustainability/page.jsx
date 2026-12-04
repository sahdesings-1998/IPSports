import Link from "next/link";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { PRODUCTION_TESTIMONIALS } from "@/data/ipsports";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Sustainability | IPSPORTS",
  description:
    "Purpose-built by our founders, IPsports production facility serves the UK’s diverse uniform needs while maintaining the highest ethical standards under Amfori BSCI.",
};

const BSCI_PRINCIPLES = [
  "No use of child labour or bonded labour – no engagement in any form of forced, trafficked or non-voluntary labour.",
  "Fair remuneration, reasonable working hours and no discrimination.",
  "Ensuring workers are aware of their rights and responsibilities.",
  "Complying with occupational health & safety regulations.",
  "Protecting the environment and engaging in ethical business behaviour.",
];

const SUSTAINABILITY_GALLERY = [
  { src: "/images/ogp-detail.jpg", alt: "Yellow and black sports jersey" },
  { src: "/images/sust-beanie.jpg", alt: "Custom knitted club beanie" },
  { src: "/images/sust-jacket.jpg", alt: "Waterproof technical jacket" },
  { src: "/images/sust-polo.jpg", alt: "Black and white polo shirt" },
  { src: "/images/sust-pose1.png", alt: "Navy and yellow bespoke sports kit" },
];

export default function SustainabilityPage() {
  return (
    <>
      {/* Light Editorial Hero Bento */}
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                Sustainability &amp; Ethics
              </GradientText>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-2xl">
              Purpose-built by our founders, IPsports production facility serves the
              UK&rsquo;s diverse uniform needs while maintaining the highest ethical
              standards. We&rsquo;re proud to be recognised under the Amfori Business
              Social Compliance Initiative (BSCI), which demonstrates our commitment to
              responsible manufacturing.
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
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
              <img
                src="/images/bespoke-design-card.png"
                alt="IPSPORTS bespoke sportswear"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Amfori BSCI Bento Section */}
      <section className="bg-espresso-glow text-white py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <SpotlightCard
              spotlightColor="rgba(215, 166, 126, 0.18)"
              className="lg:col-span-8 rounded-2xl bg-[#2A1512] border border-white/10 p-7 sm:p-10 md:p-12 space-y-5"
            >
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D98252] block">
                What we do to achieve high standards
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-snug text-white">
                Amfori BSCI is a leading supply chain management system that supports
                members in driving social compliance and improvements within their
                global supply chains. BSCI members are provided tools to carry out human
                rights due diligence – identifying and mitigating any risks in supply
                chains and supporting remedial action. Members adhere to a Code of Conduct
                based on internationally recognised principles to respect human rights and
                address social issues in supply chains.
              </h3>
            </SpotlightCard>

            <div className="lg:col-span-4 relative rounded-2xl bg-gradient-to-br from-[#54271D] via-[#54271D] to-[#D98252] p-7 sm:p-9 flex flex-col justify-between text-white">
              <div className="hidden sm:flex absolute -top-4 right-7 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D98252] to-[#B77A53] border-2 border-white/80 rotate-12 items-center justify-center p-2.5 shadow-lg">
                <img
                  src="/images/ip-icon.png"
                  alt=""
                  className="w-full h-full object-contain -rotate-6"
                />
              </div>
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-white/80">
                Certified Standards
              </span>
              <div className="space-y-2 pt-8">
                <p className="text-3xl sm:text-4xl font-black text-[#F4A477]">
                  Amfori BSCI
                </p>
                <p className="text-sm text-white/85 font-light">
                  13 interconnected principles monitored via regular independent audits.
                </p>
              </div>
            </div>
          </div>

          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 pb-2 sm:pb-0 no-scrollbar">
            {SUSTAINABILITY_GALLERY.map((img) => (
              <div
                key={img.src}
                className="w-[70vw] min-w-[200px] max-w-[260px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 snap-center aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-[#2A1512] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Cream Code of Conduct Section */}
      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Code of Conduct
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Rigorous production schedule
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              In countries where domestic laws and regulations conflict with or set a
              different standard of protection than the Amfori BSCI Code of Conduct,
              members are required to abide by the principles that provide the highest
              protection to workers and the environment.
            </p>
            <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              The Amfori BSCI Code of Conduct consists of 13 principles that cover
              multiple inter-connected performance areas. In summary, members commit to
              operating by these principles and are monitored via regular independent
              audits:
            </p>

            <ul className="space-y-3 pt-2">
              {BSCI_PRINCIPLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-black/10 text-sm text-[#2A1512]"
                >
                  <Check className="w-4 h-4 text-[#B77A53] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
              <img
                src="/images/services-ironing.jpg"
                alt="IPSPORTS garment finishing facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <TestimonialCarousel items={PRODUCTION_TESTIMONIALS} />

      <EnquirySection />
    </>
  );
}
