import { WooCommerceAPI } from '@/services/api';

export default async function CategoriesPage() {
  const categories = await WooCommerceAPI.getCategories();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Categories</p>
        <h1 className="mt-2 text-4xl font-heading font-semibold">Shop by category</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category: any) => (
          <div key={category.id} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.5em] text-muted">{category.count} products</p>
            <h3 className="mt-3 text-2xl font-heading">{category.name}</h3>
            <p className="mt-2 text-sm text-muted">Slug: {category.slug}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
