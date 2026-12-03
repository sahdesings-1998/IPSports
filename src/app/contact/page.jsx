import EnquirySection from "@/components/EnquirySection";
import { SITE_INFO } from "@/data/ipsports";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact IPSPORTS | Free Mockup and Club Shop",
  description:
    "Ask about a free mockup and a free online club shop for your club. Contact IPSPORTS at sales@ipsports.uk or +44 (0)7595 694 893.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12 xl:px-16 bg-[#050505]">
        <div className="w-full max-w-[1680px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D7A67E]">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              Get in touch
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              Ask about a free mockup and a free online club shop for your club.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <a
              href={`mailto:${SITE_INFO.email}?subject=Enquiry`}
              className="p-7 rounded-lg bg-[#111111] border border-white/10 hover:border-[#D7A67E]/60 transition-colors space-y-2"
            >
              <Mail className="w-5 h-5 text-[#D7A67E]" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-semibold">
                Email
              </p>
              <h3 className="text-lg font-bold text-white">{SITE_INFO.email}</h3>
            </a>

            <a
              href="tel:+447595694893"
              className="p-7 rounded-lg bg-[#111111] border border-white/10 hover:border-[#D7A67E]/60 transition-colors space-y-2"
            >
              <Phone className="w-5 h-5 text-[#D7A67E]" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-semibold">
                Phone
              </p>
              <h3 className="text-lg font-bold text-white">{SITE_INFO.phone}</h3>
            </a>

            <div className="p-7 rounded-lg bg-[#111111] border border-white/10 space-y-2">
              <MapPin className="w-5 h-5 text-[#D7A67E]" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 font-semibold">
                Location
              </p>
              <h3 className="text-lg font-bold text-white">{SITE_INFO.location}</h3>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
