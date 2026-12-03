import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Bespoke Kit Design and Free Mockup | IPSPORTS",
  description:
    "Transform your teamwear with our custom design service. Free mockup, revisions until your club is happy, and production in our own factory.",
};

const PROCESS_STEPS = [
  {
    stage: "Stage 1",
    title: "Enquiry",
    description: "Tell us about your club, your colours and what you need.",
  },
  {
    stage: "Stage 2",
    title: "Free mockup",
    description:
      "We design your kit and send you a free mockup to look over. We change the design until your club is happy with it.",
  },
  {
    stage: "Stage 3",
    title: "Production and delivery",
    description:
      "Your kit is made in our own factory, and we will keep you updated while it is being made. We deliver the finished kit to your club, ready for matchday.",
  },
];

export default function BespokeDesignPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 xl:px-16 bg-[#050505] border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#D7A67E] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all services</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              Bespoke Design
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
              Transform your teamwear with our custom design service. Our performance
              design experts will collaborate with you to create distinctive, cutting-edge
              uniforms that perfectly reflect your brand. Whether you need design
              consultation, colour guidance, or a creative solution, we&rsquo;ll bring
              your vision to life.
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
                src="/images/bespoke-steps-jersey.jpg"
                alt="Yellow commemorative sports jersey"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0B0B] py-20 md:py-28 px-6 md:px-12 xl:px-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E] block mb-3">
              How It Works
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
              Our Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.stage}
                className="p-8 rounded-lg bg-[#111111] border border-white/10 space-y-4 hover:border-[#D7A67E]/50 transition-colors"
              >
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#D7A67E]">
                  {step.stage}
                </span>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050505] py-20 md:py-28 px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#111111] border border-white/10 rounded-lg p-8 md:p-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              Case Study
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
              OGP
            </h2>
            <p className="text-base md:text-lg text-white/80 font-light leading-relaxed">
              A limited-edition 150th anniversary tribute shirt for Old Gold Pack, the
              Wolves supporters&rsquo; group behind the fan displays at Molineux. Designed
              by fans, made by us, with 60% of net proceeds going to Compton Care.
            </p>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-[#D7A67E] text-[#050505] text-xs uppercase tracking-[0.2em] font-bold transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
              <img
                src="/images/ogp-jersey-wall.jpg"
                alt="OGP Wolves commemorative shirt"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
              <img
                src="/images/ogp-crest-closeup.jpg"
                alt="OGP 150th anniversary crest"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
