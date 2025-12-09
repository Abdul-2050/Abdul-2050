'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { formatCurrency } from '@/utils/format';

export const ProductQuickView = ({ product, onClose }: { product: Product | null; onClose: () => void }) => {
  const { addToCart } = useCart();

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="mx-4 w-full max-w-4xl rounded-3xl bg-white shadow-2xl dark:bg-slate-900">
            <div className="grid md:grid-cols-2">
              <div className="relative h-96">
                <Image
                  src={product.images?.[0]?.src || 'https://images.unsplash.com/photo-1521572164505-4a2d90ced0c3'}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="rounded-l-3xl object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between">
                  <h3 className="text-2xl font-heading font-semibold">{product.name}</h3>
                  <button onClick={onClose} className="text-sm uppercase tracking-[0.3em] text-muted">
                    Close
                  </button>
                </div>
                <p className="mt-3 text-3xl font-semibold">{formatCurrency(product.price)}</p>
                <div className="mt-4 space-y-3 text-sm text-muted" dangerouslySetInnerHTML={{ __html: product.description || '' }} />
                <button onClick={() => addToCart(product)} className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold text-white">
                  Add to cart
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
