'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CartLineItem, useCart } from '@/contexts/CartContext';
import { formatCurrency } from '@/utils/format';

export const CartItem = ({ item }: { item: CartLineItem }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <motion.div layout className="flex gap-4 rounded-3xl border border-slate-100 p-4 shadow-sm dark:border-slate-800">
      <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-slate-100">
        {item.image && <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="text-sm text-muted">{formatCurrency(item.price)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQuantity(item.key, Math.max(1, item.quantity - 1))}
              className="h-8 w-8 rounded-full border"
            >
              -
            </button>
            <span className="text-sm font-semibold">{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              className="h-8 w-8 rounded-full border"
            >
              +
            </button>
          </div>
          <button type="button" onClick={() => removeItem(item.key)} className="text-sm text-accent">
            Remove
          </button>
        </div>
      </div>
    </motion.div>
  );
};
