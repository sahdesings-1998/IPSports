import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";
import { SITE_INFO } from "@/data/ipsports";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact IPSPORTS | Free Mockup and Club Shop",
  description:
    "Ask about a free mockup and a free online club shop for your club. Contact IPSPORTS at sales@ipsports.uk or +44 7595 694893.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-28 sm:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
        <div className="w-full max-w-[1680px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              <GradientText
                colors={["#2A1512", "#B77A53", "#2A1512"]}
                animationSpeed={8}
                variant="linear"
                followPointer
              >
                Get in touch
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 font-light max-w-2xl">
              Ask about a free mockup and a free online club shop for your club.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <a href={`mailto:${SITE_INFO.email}?subject=Enquiry`} className="block">
              <SpotlightCard
                spotlightColor="rgba(215, 166, 126, 0.24)"
                className="p-7 rounded-2xl bg-white border border-black/10 hover:border-[#B77A53]/60 transition-colors space-y-2 shadow-sm h-full"
              >
                <Mail className="w-5 h-5 text-[#B77A53]" />
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-semibold">
                  Email
                </p>
                <h3 className="text-lg font-bold text-[#2A1512] break-all">
                  {SITE_INFO.email}
                </h3>
              </SpotlightCard>
            </a>

            <a href={SITE_INFO.phoneHref} className="block">
              <SpotlightCard
                spotlightColor="rgba(215, 166, 126, 0.24)"
                className="p-7 rounded-2xl bg-white border border-black/10 hover:border-[#B77A53]/60 transition-colors space-y-2 shadow-sm h-full"
              >
                <Phone className="w-5 h-5 text-[#B77A53]" />
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-semibold">
                  Phone
                </p>
                <h3 className="text-lg font-bold text-[#2A1512]">{SITE_INFO.phone}</h3>
              </SpotlightCard>
            </a>

            <SpotlightCard
              spotlightColor="rgba(215, 166, 126, 0.24)"
              className="p-7 rounded-2xl bg-gradient-to-br from-[#54271D] via-[#54271D] to-[#D98252] text-white space-y-2 shadow-sm"
            >
              <MapPin className="w-5 h-5 text-[#F4A477]" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/75 font-semibold">
                Location
              </p>
              <h3 className="text-lg font-bold">{SITE_INFO.location}</h3>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
