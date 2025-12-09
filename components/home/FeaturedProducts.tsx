'use client';

import { useEffect, useState } from 'react';
import { Product, WooCommerceAPI } from '@/services/api';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductQuickView } from '@/components/product/ProductQuickView';
import { Skeleton } from '@/components/ui/Skeleton';

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    WooCommerceAPI.getFeaturedProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mt-24">
      <SectionHeading eyebrow="Featured" title="Meticulously merchandised" subtitle="Fetched via /wc/v3/products?featured=true" />
      {loading ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-96 w-full rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setSelected} />
          ))}
        </div>
      )}
      <ProductQuickView product={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
