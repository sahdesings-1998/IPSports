import Link from "next/link";
import { ArrowRight, Mail, ShoppingBag } from "lucide-react";
import { SHOP_PRODUCTS } from "@/data/ipsports";
import EnquirySection from "@/components/EnquirySection";
import GradientText from "@/components/GradientText";
import SpotlightCard from "@/components/SpotlightCard";

export const metadata = {
  title: "Subsbench Shop | Subs Bench Bobble Hats | IPSPORTS",
  description:
    "100% pure new wool bobble hats, made for cold touchlines. Seven styles in UK stock, plus bulk trade pricing for shops and clubs.",
};

export default function ShopPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-espresso-glow text-[#F7F3EF] border-b border-[#B77A53]/20">
        <div className="w-full max-w-[1680px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
              Subsbench Shop
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight max-w-4xl">
              <GradientText
                colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
                animationSpeed={8}
                variant="linear"
              >
                Subs Bench Bobble Hats
              </GradientText>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#F7F3EF]/80 font-light max-w-2xl leading-relaxed">
              100% pure new wool bobble hats, made for cold touchlines. Seven styles, and
              the stock is here in the UK ready to go. Buying for a shop or club? Trade
              prices are available — see below.
            </p>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#2A1512] border border-[#B77A53]/40 text-[#F7F3EF] text-xs uppercase tracking-[0.2em] font-bold hover:border-[#D98252] hover:text-[#F4A477] transition-colors self-start lg:self-auto shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#D98252]" />
            <span>View Cart</span>
          </Link>
        </div>
      </section>

      {/* 7 Bobble Hat Products */}
      <section className="bg-[#F7F3EF] text-[#2A1512] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#B77A53] block mb-2">
                UK Stock Ready
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight">
                Seven Pure New Wool Styles ({SHOP_PRODUCTS.length})
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 font-light">
              100% pure new wool · £25.00 each
            </p>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-5 sm:gap-6 lg:gap-8 pb-3 sm:pb-0 no-scrollbar">
            {SHOP_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                className="w-[80vw] min-w-[230px] max-w-[330px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 snap-center group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D98252]"
              >
                <SpotlightCard
                  spotlightColor="rgba(217, 130, 82, 0.22)"
                  className="h-full bg-white rounded-2xl border border-black/10 overflow-hidden flex flex-col justify-between transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#B77A53]/60 shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#2A1512]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#1B0D0B]/90 text-xs font-extrabold text-[#F4A477]">
                        {product.price}
                      </span>
                    </div>

                    <div className="p-6 space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#B77A53] block">
                        {product.style}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#2A1512] group-hover:text-[#54271D] transition-colors">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.18em] font-bold transition-all duration-200 group-hover:bg-[#2A1512] group-hover:text-[#F7F3EF]">
                      <span>View Product</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trade & Bulk Section */}
      <section className="bg-burnt-gradient text-[#F7F3EF] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16 border-t border-[#B77A53]/25">
        <div className="w-full max-w-[1680px] mx-auto rounded-2xl bg-[#1B0D0B]/70 border border-[#B77A53]/30 p-7 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#F4A477] block">
              Trade &amp; Club Bulk Orders
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              Buying for a shop or club?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#F7F3EF]/80 font-light leading-relaxed">
              We supply the Subs Bench hats to retailers and clubs in bulk. Trade prices
              are not shown here — email us and we will come back to you with a bulk
              price.
            </p>
          </div>

          <a
            href="mailto:Jamesswift@ipsports.uk?subject=Subs%20Bench%20Trade%20Prices"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>EMAIL FOR TRADE PRICES</span>
          </a>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
