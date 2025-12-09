import { WooCommerceAPI, Product } from '@/services/api';
import { ProductCard } from '@/components/product/ProductCard';
import { FiltersBar } from '@/components/product/FiltersBar';
import { CategoryPills } from '@/components/product/CategoryPills';

type SearchParams = { [key: string]: string | string[] | undefined };

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const categoryParam = Array.isArray(searchParams.category) ? searchParams.category[0] : searchParams.category;
  const orderby = (Array.isArray(searchParams.orderby) ? searchParams.orderby[0] : searchParams.orderby) || 'date';
  const order = (Array.isArray(searchParams.order) ? searchParams.order[0] : searchParams.order) || 'desc';

  let products: Product[] = [];
  let categories: any[] = [];

  try {
    [products, categories] = await Promise.all([
      WooCommerceAPI.getProducts({
        category: categoryParam,
        orderby,
        order,
        per_page: 24
      }),
      WooCommerceAPI.getCategories()
    ]);
  } catch (error) {
    console.error('Failed to fetch products', error);
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Products</p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <h1 className="text-4xl font-heading font-semibold tracking-tight">All releases</h1>
          <p className="text-sm text-muted">Live from WooCommerce API</p>
        </div>
      </div>

      <FiltersBar />
      <CategoryPills categories={categories.slice(0, 6)} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
