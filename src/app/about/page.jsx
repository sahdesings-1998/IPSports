import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About IPSPORTS | Teamwear Made in Our Own Facility",
  description:
    "Since 2022, IPSPORTS has pursued one goal: to create the finest sportswear for athletes at every level, backed by 20 years of manufacturing experience.",
};

const ABOUT_GALLERY = [
  { src: "/images/about-memorabilia.jpg", alt: "IPSPORTS memorabilia wall display" },
  { src: "/images/about-pose3.png", alt: "Navy bespoke sports uniform" },
  { src: "/images/about-warehouse.jpg", alt: "Fabric warehouse rolls organised by colour" },
  { src: "/images/about-showroom.jpg", alt: "IPSPORTS sportswear showroom" },
  { src: "/images/about-beanie.jpg", alt: "Custom knitted club beanie" },
  { src: "/images/about-rose-jacket.png", alt: "White athletic jacket with embroidered crest" },
];

export default function AboutPage() {
  return (
    <>
      {/* Light Editorial Hero */}
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Manchester, UK
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Our story
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-2xl">
              Since 2022, we&rsquo;ve pursued one goal to create the finest sportswear for
              athletes at every level. Based in Manchester, our team brings decades of
              expertise to revolutionise performance textiles and redefine athletic apparel.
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

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-[#B77A53]/25 bg-[#2A1512] shadow-sm">
              <img
                src="/images/about-memorabilia.jpg"
                alt="Yellow and black commemorative football jersey memorabilia display"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Experience & Gallery */}
      <section className="bg-espresso-glow text-white py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D98252]">
              Our experience
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-snug">
              Backed by manufacturing partners with 20 years of experience servicing the
              Australian and New Zealand markets, we deliver proven quality and reliability.
            </h2>
            <p className="text-white/75 text-base md:text-lg font-light leading-relaxed">
              We are aiming to replicate our success in Australia and become leaders in
              custom sportswear, partnering with professional organisations, sports&rsquo;
              governing bodies, youth teams and schools nationwide, delivering excellence
              in every garment.
            </p>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#F4A477] transition-all"
            >
              <span>CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 columns-1 sm:columns-3 gap-4 space-y-4">
            {ABOUT_GALLERY.map((img) => (
              <div
                key={img.src}
                className="break-inside-avoid rounded-2xl overflow-hidden border border-[#B77A53]/25 bg-[#2A1512] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto block group-hover:scale-105 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Cream Difference Bento */}
      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <SpotlightCard
            spotlightColor="rgba(215, 166, 126, 0.24)"
            className="lg:col-span-8 rounded-2xl bg-white border border-black/10 p-7 sm:p-10 md:p-14 space-y-5 shadow-sm"
          >
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Vertical Control
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              The IPSPORTS Difference
            </h2>
            <p className="text-base md:text-lg text-neutral-700 font-light leading-relaxed">
              Consistency drives everything we do. We understand that athletes need
              performance apparel they can trust, therefore we have partnered with our
              established group manufacturing facilities in China. This gives us complete
              control over every production stage, ensuring unmatched quality and
              consistency.
            </p>
            <p className="text-base md:text-lg text-neutral-700 font-light leading-relaxed">
              From fabric selection to garment construction, we oversee every detail. As
              one of the few UK sports apparel brands with its own manufacturing facility,
              we deliver reliability that sets new industry standards. That&rsquo;s the
              IPsports difference.
            </p>
          </SpotlightCard>

          <div className="lg:col-span-4 relative rounded-2xl bg-gradient-to-br from-[#54271D] via-[#54271D] to-[#D98252] p-7 sm:p-10 text-white flex flex-col justify-between">
            <div className="hidden sm:flex absolute -top-4 right-7 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D98252] to-[#B77A53] border-2 border-white/80 rotate-12 items-center justify-center p-2.5 shadow-lg">
              <img
                src="/images/ip-icon.png"
                alt=""
                className="w-full h-full object-contain -rotate-6"
              />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] text-white/75 font-semibold">
                Explore R&amp;D
              </span>
              <h3 className="text-2xl font-bold">Performance Engineering</h3>
            </div>
            <div className="pt-8">
              <Link
                href="/services/innovation"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-white text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#F4A477] transition-all"
              >
                <span>INNOVATION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
