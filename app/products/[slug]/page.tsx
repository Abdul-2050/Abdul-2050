import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { WooCommerceAPI, Product } from '@/services/api';
import { ProductGallery } from '@/components/product/ProductGallery';
import { formatCurrency } from '@/utils/format';
import { AddToCartButton } from '@/components/product/AddToCartButton';
import { RelatedProducts } from '@/components/product/RelatedProducts';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await WooCommerceAPI.getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | LuxeCommerce`,
    description: product.short_description?.replace(/<[^>]+>/g, '')
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await WooCommerceAPI.getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const gallery = product.images || [];
  const categoryId = product.categories?.[0]?.id;
  const relatedParams: Record<string, unknown> = {
    exclude: product.id,
    per_page: 4
  };
  if (categoryId) relatedParams.category = categoryId;

  let related: Product[] = [];
  try {
    related = await WooCommerceAPI.getProducts(relatedParams);
  } catch (error) {
    console.error('Failed to fetch related products', error);
  }

  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={gallery} />
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-accent">{product.categories?.[0]?.name}</p>
          <h1 className="mt-4 text-4xl font-heading font-semibold">{product.name}</h1>
          <p className="mt-4 text-3xl font-semibold">{formatCurrency(product.price)}</p>
          <div className="mt-6 prose prose-sm text-muted" dangerouslySetInnerHTML={{ __html: product.description }} />
          <AddToCartButton product={product} />
          <div className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-muted">Customer rating</p>
            <p className="mt-2 text-3xl font-heading">{product.average_rating || '5.0'} / 5</p>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{product.rating_count} verified reviews</p>
          </div>
        </div>
      </div>
      <RelatedProducts products={related} />
    </div>
  );
}
