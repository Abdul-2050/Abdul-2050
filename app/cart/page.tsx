'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { CartItem } from '@/components/cart/CartItem';
import { formatCurrency } from '@/utils/format';

export default function CartPage() {
  const { items, subtotal, loading } = useCart();

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Cart</p>
        <h1 className="mt-2 text-4xl font-heading font-semibold">Your curated edit</h1>
      </div>
      <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </AnimatePresence>
          {!items.length && <p className="text-muted">Cart is empty. Discover products on the <Link href="/products" className="text-accent">shop</Link>.</p>}
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold">Summary</h2>
          <div className="mt-6 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-muted">
            <span>Taxes</span>
            <span>Calculated at checkout</span>
          </div>
          <motion.div animate={{ opacity: loading ? 0.5 : 1 }} className="mt-8">
            <Link href="/checkout" className="block rounded-full bg-primary py-3 text-center text-sm font-semibold text-white">
              Proceed to checkout
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
