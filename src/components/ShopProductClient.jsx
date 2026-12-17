"use client";

import React, { useEffect, useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function ShopProductClient({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [product.slug]);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[45] bg-white/95 backdrop-blur-md border-t border-[#1B0D0B]/10 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] sm:static sm:z-auto sm:bg-transparent sm:backdrop-blur-none sm:border-0 sm:p-0 sm:shadow-none">
      <div className="max-w-[1680px] mx-auto flex items-center gap-3 sm:gap-4">
        <div className="inline-flex items-center rounded-lg bg-[#F7F3EF] border border-[#1B0D0B]/15 shrink-0">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="p-3 text-[#1B0D0B]/75 hover:text-[#B77A53] transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-3 sm:px-4 text-sm font-bold text-[#1B0D0B] min-w-[2.25rem] sm:min-w-[2.5rem] text-center">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="p-3 text-[#1B0D0B]/75 hover:text-[#B77A53] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#D98252] to-[#F4A477] text-[#1B0D0B] text-xs uppercase tracking-[0.2em] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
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
      </div>
    </div>
  );
}
