'use client';

import { useState } from 'react';
import { Product } from '@/services/api';
import { useCart } from '@/contexts/CartContext';

export const AddToCartButton = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await addToCart(product, quantity);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm">
        <button type="button" onClick={() => setQuantity((prev) => Math.max(1, prev - 1))} className="px-2">
          -
        </button>
        <span className="min-w-[2ch] text-center font-semibold">{quantity}</span>
        <button type="button" onClick={() => setQuantity((prev) => prev + 1)} className="px-2">
          +
        </button>
      </div>
      <button type="submit" className="flex-1 rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:bg-slate-900">
        Add to cart
      </button>
    </form>
  );
};
