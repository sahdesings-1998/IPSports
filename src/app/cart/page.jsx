"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import GradientText from "@/components/GradientText";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", notes: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.email.trim()) return;
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <>
      <section className="pt-28 sm:pt-36 pb-12 md:pb-16 px-4 sm:px-6 md:px-12 xl:px-16 bg-espresso-glow text-[#F7F3EF] border-b border-[#B77A53]/20">
        <div className="w-full max-w-[1680px] mx-auto space-y-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F7F3EF]/70 hover:text-[#F4A477] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
            <GradientText
              colors={["#F7F3EF", "#F4A477", "#D98252", "#F7F3EF"]}
              animationSpeed={8}
              variant="linear"
            >
              Your Cart
            </GradientText>
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F3EF] text-[#2A1512] py-14 sm:py-20 px-4 sm:px-6 md:px-12 xl:px-16 flex-1">
        <div className="w-full max-w-[1680px] mx-auto">
          {orderPlaced ? (
            <div className="max-w-2xl mx-auto rounded-2xl bg-[#2A1512] text-[#F7F3EF] border border-[#D98252]/40 p-8 sm:p-10 space-y-5 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#F4A477] mx-auto" />
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                Order Request Received
              </h2>
              <p className="text-sm sm:text-base text-[#F7F3EF]/80 font-light leading-relaxed">
                Thank you, <span className="text-[#F4A477] font-semibold">{customer.name}</span>.
                Our UK team has received your Subs Bench hat order request and will confirm
                dispatch details at <span className="text-[#D98252]">{customer.email}</span>.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold"
              >
                <span>Back to Shop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="max-w-xl mx-auto rounded-2xl bg-white border border-black/10 p-8 sm:p-12 text-center space-y-5 shadow-sm">
              <ShoppingBag className="w-10 h-10 text-[#B77A53] mx-auto" />
              <h2 className="text-2xl font-black uppercase tracking-tight">
                Your cart is empty
              </h2>
              <p className="text-sm text-neutral-600 font-light">
                Explore our seven 100% pure new wool Subs Bench bobble hats in UK stock.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D98252] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2A1512] hover:text-[#F7F3EF] transition-colors"
              >
                <span>Browse Subs Bench Hats</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Cart Items */}
              <div className="lg:col-span-7 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-black/10 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <Link
                        href={`/shop/${item.slug}`}
                        className="w-20 h-24 rounded-xl overflow-hidden bg-[#2A1512] shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </Link>
                      <div className="min-w-0 space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#B77A53] block">
                          {item.style}
                        </span>
                        <Link
                          href={`/shop/${item.slug}`}
                          className="text-base sm:text-lg font-bold uppercase tracking-tight text-[#2A1512] hover:text-[#D98252] block truncate"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm font-bold text-[#54271D]">{item.price}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="inline-flex items-center rounded-lg bg-[#F7F3EF] border border-black/10">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="p-2.5 text-[#2A1512]/70 hover:text-[#D98252] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="p-2.5 text-[#2A1512]/70 hover:text-[#D98252] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-sm sm:text-base font-black text-[#2A1512] min-w-[4.5rem] text-right">
                        £{(item.priceNumber * item.quantity).toFixed(2)}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary & Checkout Form */}
              <div className="lg:col-span-5 rounded-2xl bg-[#2A1512] text-[#F7F3EF] border border-[#B77A53]/30 p-6 sm:p-8 space-y-6 shadow-xl">
                <div className="space-y-2 border-b border-[#B77A53]/20 pb-5">
                  <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#F4A477] block">
                    Order Summary
                  </span>
                  <div className="flex items-center justify-between text-xl sm:text-2xl font-black">
                    <span>Subtotal</span>
                    <span className="text-[#F4A477]">£{subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-[#F7F3EF]/65">
                    UK stock ready to dispatch. Trade &amp; bulk discounts confirmed by email.
                  </p>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#F7F3EF]/75 mb-1.5">
                      Full Name <span className="text-[#D98252]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/30 text-sm text-[#F7F3EF] focus:outline-none focus:border-[#D98252]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#F7F3EF]/75 mb-1.5">
                      Email <span className="text-[#D98252]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/30 text-sm text-[#F7F3EF] focus:outline-none focus:border-[#D98252]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#F7F3EF]/75 mb-1.5">
                      Phone / Delivery Notes
                    </label>
                    <textarea
                      rows={2}
                      value={customer.notes}
                      onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                      placeholder="Delivery postcode or club name..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B0D0B] border border-[#B77A53]/30 text-sm text-[#F7F3EF] placeholder:text-[#F7F3EF]/30 focus:outline-none focus:border-[#D98252]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-all cursor-pointer"
                  >
                    Place Order Request
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
