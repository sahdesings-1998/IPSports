import FabricsCatalog from "@/components/FabricsCatalog";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { FABRIC_PRINCIPLES } from "@/data/ipsports";

export const metadata = {
  title: "Performance Fabrics | IPSPORTS",
  description:
    "Years of research and testing have built the extensive library of high-performance sportswear and school uniform fabrics available at IPSPORTS.",
};

export default function FabricsPage() {
  return (
    <>
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Our mission
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Our fabrics
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-2xl">
              Years of research and testing have built the extensive library of
              high-performance sportswear and school uniform fabrics that IPsports have
              available to them. Our UK design team collaborates with sporting
              organisations and schools to create custom garments that excel in quality,
              consistency, and durability.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
              <img
                src="/images/fabrics-hero.png"
                alt="Athlete wearing navy blue and yellow IPSPORTS technical kit"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-10">
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
            Our fabrics follow four key principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {FABRIC_PRINCIPLES.map((p, idx) => (
              <SpotlightCard
                key={p.title}
                spotlightColor="rgba(215, 166, 126, 0.22)"
                className="p-7 rounded-2xl bg-white border border-black/10 space-y-2.5 shadow-sm"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#B77A53] block">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-wide text-[#2A1512]">
                  {p.title}
                </h3>
                <p className="text-sm text-neutral-600 font-light leading-relaxed">
                  {p.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <FabricsCatalog />

      <EnquirySection />
    </>
  );
}
