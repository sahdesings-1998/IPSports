import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import Reveal from "@/components/Reveal";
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
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10 overflow-hidden">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              Manchester, UK
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              Our story
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
              Since 2022, we&rsquo;ve pursued one goal to create the finest sportswear for
              athletes at every level. Based in Manchester, our team brings decades of
              expertise to revolutionise performance textiles and redefine athletic apparel.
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

          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-white/10 bg-[#111111]">
              <img
                src="/images/about-memorabilia.jpg"
                alt="Yellow and black commemorative football jersey memorabilia display"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0B0B] py-20 md:py-28 px-6 md:px-12 xl:px-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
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
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm glass-border bg-white/5 text-white text-xs uppercase tracking-[0.2em] font-bold hover:border-[#D7A67E] hover:text-[#D7A67E] transition-colors"
            >
              <span>CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {ABOUT_GALLERY.map((img) => (
              <div
                key={img.src}
                className="aspect-[3/4] rounded-sm overflow-hidden border border-white/10 bg-[#111111] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <Reveal className="w-full max-w-[1280px] mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
            Vertical Control
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
            The IPSPORTS Difference
          </h2>
          <p className="text-base md:text-lg text-white/80 font-light leading-relaxed">
            Consistency drives everything we do. We understand that athletes need
            performance apparel they can trust, therefore we have partnered with our
            established group manufacturing facilities in China. This gives us complete
            control over every production stage, ensuring unmatched quality and
            consistency.
          </p>
          <p className="text-base md:text-lg text-white/80 font-light leading-relaxed">
            From fabric selection to garment construction, we oversee every detail. As one
            of the few UK sports apparel brands with its own manufacturing facility, we
            deliver reliability that sets new industry standards. That&rsquo;s the
            IPsports difference.
          </p>
          <div className="pt-4">
            <Link
              href="/services/innovation"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02] hover:bg-[#e5bc9a]"
            >
              <span>INNOVATION</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <EnquirySection />
    </>
  );
}
