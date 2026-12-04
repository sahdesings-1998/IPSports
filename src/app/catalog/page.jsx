import { Suspense } from "react";
import CatalogViewer from "@/components/CatalogViewer";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";

export const metadata = {
  title: "2027 Teamwear Catalogs & Brochures | IPSPORTS",
  description:
    "Preview and download the 2027 IPSPORTS brochures for Core Kits, Rugby, Cricket, and Hockey.",
};

export default function CatalogPage() {
  return (
    <>
      <section className="pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-espresso-glow text-[#F7F3EF] border-b border-[#B77A53]/20">
        <div className="w-full max-w-[1680px] mx-auto space-y-5">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
            2027 Brochures
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight max-w-4xl">
            <GradientText
              colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
              animationSpeed={8}
              variant="linear"
            >
              Teamwear Catalogs
            </GradientText>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#F7F3EF]/80 font-light max-w-2xl leading-relaxed">
            Browse our 2027 sport-specific brochures in full view below or download
            any PDF directly for your club committee.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto">
          <Suspense fallback={null}>
            <CatalogViewer />
          </Suspense>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
