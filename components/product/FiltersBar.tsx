'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

const options = [
  { label: 'Newest', value: 'date-desc' },
  { label: 'Price ↑', value: 'price-asc' },
  { label: 'Price ↓', value: 'price-desc' },
  { label: 'Rating', value: 'rating-desc' }
];

export const FiltersBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const [orderby, order] = value.split('-');
    params.set('orderby', orderby);
    params.set('order', order);
    const query = params.toString();
    startTransition(() => router.replace(query ? `/products?${query}` : '/products'));
  };

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-3xl border border-slate-100 bg-white px-6 py-4 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-muted">Sort by</p>
      <select
        defaultValue={`${searchParams.get('orderby') || 'date'}-${searchParams.get('order') || 'desc'}`}
        onChange={(event) => handleSortChange(event.target.value)}
        className="rounded-full border border-slate-200 px-4 py-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {isPending && <p className="text-xs text-accent">Updating…</p>}
    </div>
  );
};
