import { Product } from '@/services/api';
import { ProductCard } from '@/components/product/ProductCard';

export const RelatedProducts = ({ products }: { products: Product[] }) => {
  if (!products.length) return null;

  return (
    <section className="mt-24">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-accent">You may also like</p>
          <h3 className="mt-2 text-3xl font-heading font-semibold">Curated for you</h3>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
