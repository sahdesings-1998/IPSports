import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";
import EnquiryModalProvider from "@/components/EnquiryModalProvider";
import CartProvider from "@/components/CartProvider";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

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
    shortcut: "/images/ip-icon.png",
    apple: "/images/ip-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#1B0D0B] text-[#F7F3EF] font-sans selection:bg-[#D98252] selection:text-[#1B0D0B]">
        <LenisProvider>
          <CartProvider>
            <EnquiryModalProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <FloatingWhatsApp />
            </EnquiryModalProvider>
          </CartProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
