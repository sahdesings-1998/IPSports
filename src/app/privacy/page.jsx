import GradientText from "@/components/GradientText";

export const metadata = {
  title: "Privacy Policy | IPSPORTS",
  description: "IPSports Privacy & Cookie Policy.",
};

const POLICY_SECTIONS = [
  {
    title: "1. Who We Are",
    body: "IPSports is the operator of this website and is responsible for the personal information collected through it. For the purposes of applicable data protection laws, IPSports acts as the controller of your personal information.",
  },
  {
    title: "2. Information We Collect",
    body: "We collect personal information that you voluntarily provide to us when you complete and submit a form on our website, including your name, email address, telephone number, and any message content you choose to include. We may also automatically collect certain technical information such as IP address, browser type, device information, and pages viewed through cookies and similar technologies. We do not knowingly collect personal information from children.",
  },
  {
    title: "3. How We Use Your Information",
    body: "We use the personal information collected through our forms to respond to your enquiry, provide requested products or services, communicate about your submission, send marketing communications where you have consented, improve our website and services, maintain security, and comply with legal obligations.",
  },
  {
    title: "4. Our Basis for Processing",
    body: "Where applicable data protection laws require a lawful basis, we rely on your consent, performance of a contract or steps taken at your request, our legitimate interests in operating and improving our business, or compliance with a legal obligation. You may withdraw consent at any time by contacting us.",
  },
  {
    title: "5. How We Share Your Information",
    body: "We do not sell your personal information. We may share your personal information with trusted third-party service providers who help us operate our website and business, where required by law, to protect the rights or safety of IPSports or others, or in connection with a business transfer.",
  },
  {
    title: "6. International Data Transfers",
    body: "Your personal information may be stored and processed in a country other than the one in which you reside. Where we transfer personal information across borders, we take appropriate steps to ensure it is protected in accordance with this policy and applicable law.",
  },
  {
    title: "7. How Long We Keep Your Information",
    body: "We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, including responding to your enquiry, providing our services, and complying with legal, accounting, or reporting obligations.",
  },
  {
    title: "8. How We Protect Your Information",
    body: "We use appropriate technical and organisational measures designed to protect your personal information against unauthorised access, loss, misuse, or alteration.",
  },
  {
    title: "9. Your Rights",
    body: "Depending on your location and applicable law, you may have the right to access, correct, or delete your personal information, object to or restrict certain processing, request portability, withdraw consent, and opt out of marketing communications at any time.",
  },
  {
    title: "10. Marketing Communications",
    body: "Where you have consented, we may send you marketing communications about our products and services. You can opt out at any time using the unsubscribe link in our emails or by contacting us directly at sales@ipsports.uk.",
  },
  {
    title: "11. Cookies and Similar Technologies",
    body: "Cookies are small text files placed on your device when you visit a website. We use strictly necessary cookies, functional cookies, performance and analytics cookies, and marketing cookies. You can control and manage cookies through your browser settings.",
  },
  {
    title: "12. Third-Party Websites",
    body: "Our website may contain links to third-party websites. This policy does not apply to those websites, and we are not responsible for their content or privacy practices.",
  },
  {
    title: "13. Changes to This Policy",
    body: "We may update this Privacy & Cookie Policy from time to time to reflect changes in our practices or for legal, operational, or regulatory reasons. Any changes will be posted on this page.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-[#F7F3EF] text-[#2A1512]">
      <div className="w-full max-w-5xl mx-auto space-y-10">
        <div className="space-y-4 border-b border-black/10 pb-8">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            <GradientText
              colors={["#2A1512", "#B77A53", "#2A1512"]}
              animationSpeed={8}
              variant="linear"
              followPointer
            >
              Privacy Policy
            </GradientText>
          </h1>
          <p className="text-base text-neutral-700 font-light leading-relaxed">
            IPSports Privacy &amp; Cookie Policy — This Privacy &amp; Cookie Policy explains
            how IPSports (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects,
            uses, stores, and protects your personal information when you visit our
            website and submit information to us through our online forms.
          </p>
        </div>

        <div className="space-y-6">
          {POLICY_SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-black/10 space-y-2.5 shadow-sm"
            >
              <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-[#B77A53]">
                {sec.title}
              </h2>
              <p className="text-sm md:text-base text-neutral-700 font-light leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
