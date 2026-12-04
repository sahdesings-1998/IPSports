"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function ShopProductClient({ product }) {
  const { addItem, totalCount } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded-lg bg-[#2A1512] border border-[#B77A53]/35">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="p-3 text-[#F7F3EF]/80 hover:text-[#F4A477] transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-4 text-sm font-bold text-[#F7F3EF] min-w-[2.5rem] text-center">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="p-3 text-[#F7F3EF]/80 hover:text-[#F4A477] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        <Link
          href="/cart"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#2A1512] border border-[#B77A53]/40 text-[#F7F3EF] text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#F4A477] hover:text-[#F4A477] transition-colors"
        >
          <span>View Cart{totalCount > 0 ? ` (${totalCount})` : ""}</span>
        </Link>
      </div>
    </div>
  );
}
