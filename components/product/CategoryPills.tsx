'use client';

import { useRouter, useSearchParams } from 'next/navigation';

type Category = {
  id: number;
  name: string;
  slug: string;
};

export const CategoryPills = ({ categories }: { categories: Category[] }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category');

  const updateCategory = (id?: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id) {
      params.set('category', String(id));
    } else {
      params.delete('category');
    }
    const query = params.toString();
    router.replace(query ? `/products?${query}` : '/products');
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button onClick={() => updateCategory(undefined)} className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest ${!activeCategory ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200'}`}>
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => updateCategory(category.id)}
          className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest ${activeCategory === String(category.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200'}`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};
