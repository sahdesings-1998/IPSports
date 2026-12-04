import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";
import EnquiryModalProvider from "@/components/EnquiryModalProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Bespoke Technical Teamwear for Sports Clubs | IPSPORTS",
  description:
    "IPSPORTS designs and makes bespoke technical teamwear in its own manufacturing facility. Free mockup and a free online club shop for every club.",
  icons: {
    icon: "/images/ip-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#050505] text-white font-sans selection:bg-[#D7A67E] selection:text-[#050505]">
        <LenisProvider>
          <EnquiryModalProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </EnquiryModalProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
