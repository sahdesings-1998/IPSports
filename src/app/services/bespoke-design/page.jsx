import Link from "next/link";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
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
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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
                Bespoke Design
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light leading-relaxed max-w-2xl">
              Transform your teamwear with our custom design service. Our performance
              design experts will collaborate with you to create distinctive, cutting-edge
              uniforms that perfectly reflect your brand. Whether you need design
              consultation, colour guidance, or a creative solution, we&rsquo;ll bring
              your vision to life.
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
                src="/images/bespoke-steps-jersey.jpg"
                alt="Yellow commemorative sports jersey"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block mb-3">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              Our Process
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-6 lg:gap-8 pb-2 md:pb-0 no-scrollbar">
            {PROCESS_STEPS.map((step) => (
              <SpotlightCard
                key={step.stage}
                spotlightColor="rgba(215, 166, 126, 0.22)"
                className="w-[82vw] min-w-[230px] max-w-[340px] md:w-auto md:min-w-0 md:max-w-none shrink-0 snap-center p-6 sm:p-8 rounded-2xl bg-white border border-black/10 space-y-4 hover:border-[#B77A53]/60 transition-colors shadow-sm"
              >
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#B77A53] block">
                  {step.stage}
                </span>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-[#2A1512]">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed">
                  {step.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F7F3EF] border border-black/5 rounded-2xl p-6 sm:p-10 md:p-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Case Study
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              OGP
            </h2>
            <p className="text-base md:text-lg text-neutral-700 font-light leading-relaxed">
              A limited-edition 150th anniversary tribute shirt for Old Gold Pack, the
              Wolves supporters&rsquo; group behind the fan displays at Molineux. Designed
              by fans, made by us, with 60% of net proceeds going to Compton Care.
            </p>
            <Link
              href="/experience/ogp-wolves"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#2A1512] text-white text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#D98252] hover:text-[#1B0D0B] transition-all"
            >
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 flex sm:grid sm:grid-cols-2 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 pb-2 sm:pb-0 no-scrollbar">
            <div className="w-[74vw] min-w-[210px] max-w-[290px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 snap-center aspect-[4/5] rounded-xl overflow-hidden border border-black/10">
              <img
                src="/images/ogp-jersey-wall.jpg"
                alt="OGP Wolves commemorative shirt"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[74vw] min-w-[210px] max-w-[290px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 snap-center aspect-[4/5] rounded-xl overflow-hidden border border-black/10">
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
