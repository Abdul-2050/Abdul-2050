'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiEye } from 'react-icons/fi';
import { Product } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { formatCurrency } from '@/utils/format';

export const ProductCard = ({ product, onQuickView }: { product: Product; onQuickView?: (product: Product) => void }) => {
  const { addToCart, loading } = useCart();

  return (
    <motion.article whileHover={{ y: -8 }} className="group rounded-3xl border border-slate-100 bg-white p-4 shadow-soft transition dark:border-slate-800 dark:bg-slate-900">
      <div className="relative overflow-hidden rounded-3xl bg-slate-50">
        <Image
          src={product.images?.[0]?.src || 'https://images.unsplash.com/photo-1521572164505-4a2d90ced0c3'}
          alt={product.name}
          width={420}
          height={520}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          {product.on_sale && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Sale</span>}
          <button onClick={() => onQuickView?.(product)} className="rounded-full bg-white/80 p-2 text-slate-900 shadow" aria-label="Quick view">
            <FiEye />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Link href={`/products/${product.slug}`} className="text-lg font-semibold">
          {product.name}
        </Link>
        <p
          className="text-sm text-muted"
          dangerouslySetInnerHTML={{ __html: product.short_description?.slice(0, 120) || '' }}
        />
        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold">{formatCurrency(product.price)}</p>
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add to cart'}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
