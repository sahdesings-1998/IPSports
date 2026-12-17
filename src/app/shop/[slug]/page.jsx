import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SHOP_PRODUCTS } from "@/data/ipsports";
import ShopProductClient from "@/components/ShopProductClient";
import EnquirySection from "@/components/EnquirySection";

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = SHOP_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Subsbench Shop | IPSPORTS" };
  return {
    title: `${product.name} | Subsbench Shop | IPSPORTS`,
    description: product.description,
  };
}

export default async function ShopProductPage({ params }) {
  const { slug } = await params;
  const product = SHOP_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const otherProducts = SHOP_PRODUCTS.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <>
      <section className="pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 md:px-12 xl:px-16 bg-white text-[#1B0D0B] border-b border-[#1B0D0B]/10">
        <div className="w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden border border-[#1B0D0B]/10 bg-[#F7F3EF] shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1B0D0B]/65 hover:text-[#B77A53] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Subsbench Shop</span>
            </Link>

            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#B77A53] block">
                {product.style}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#1B0D0B]">
                {product.name}
              </h1>
              <p className="text-2xl sm:text-3xl font-black text-[#D98252]">
                {product.price}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#1B0D0B]/75 font-light leading-relaxed max-w-2xl">
              {product.description}
            </p>

            <ul className="space-y-2.5 pt-2 border-t border-[#1B0D0B]/10 text-sm text-[#1B0D0B]/80">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                <span>100% pure new wool knit for cold touchlines</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                <span>Held in UK stock, ready for fast dispatch</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#D98252] shrink-0" />
                <span>Bulk club &amp; trade pricing available on request</span>
              </li>
            </ul>

            <ShopProductClient product={product} />
          </div>
        </div>
      </section>

      <section className="bg-white text-[#1B0D0B] py-16 sm:py-24 px-4 sm:px-6 md:px-12 xl:px-16">
        <div className="w-full max-w-[1680px] mx-auto space-y-8">
          <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-5">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              More Bobble Hat Styles
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#54271D] hover:text-[#D98252]"
            >
              <span>All 7 Styles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-5 pb-2 sm:pb-0 no-scrollbar">
            {otherProducts.map((item) => (
              <Link
                key={item.id}
                href={`/shop/${item.slug}`}
                className="w-[74vw] min-w-[210px] max-w-[290px] sm:w-auto sm:min-w-0 sm:max-w-none shrink-0 snap-center group rounded-2xl bg-white border border-black/10 overflow-hidden hover:border-[#B77A53]/60 transition-all shadow-sm"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#2A1512]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <p className="text-sm font-bold uppercase tracking-tight text-[#2A1512] group-hover:text-[#54271D]">
                    {item.name}
                  </p>
                  <p className="text-xs font-bold text-[#D98252]">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
