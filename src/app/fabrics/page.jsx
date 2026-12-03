import FabricsCatalog from "@/components/FabricsCatalog";
import EnquirySection from "@/components/EnquirySection";
import { FABRIC_PRINCIPLES } from "@/data/ipsports";

export const metadata = {
  title: "Performance Fabrics | IPSPORTS",
  description:
    "Years of research and testing have built the extensive library of high-performance sportswear and school uniform fabrics available at IPSPORTS.",
};

export default function FabricsPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              Our mission
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              Our fabrics
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
              Years of research and testing have built the extensive library of
              high-performance sportswear and school uniform fabrics that IPsports have
              available to them. Our UK design team collaborates with sporting
              organisations and schools to create custom garments that excel in quality,
              consistency, and durability.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-white/10 bg-[#111111]">
              <img
                src="/images/fabrics-hero.png"
                alt="Athlete wearing navy blue and yellow IPSPORTS technical kit"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0B0B] py-16 md:py-24 px-6 md:px-12 xl:px-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-10">
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
            Our fabrics follow four key principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {FABRIC_PRINCIPLES.map((p, idx) => (
              <div
                key={p.title}
                className="p-6 rounded-lg bg-[#111111] border border-white/10 space-y-2.5"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D7A67E]">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                  {p.title}
                </h3>
                <p className="text-sm text-white/75 font-light leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FabricsCatalog />

      <EnquirySection />
    </>
  );
}
