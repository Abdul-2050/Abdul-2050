'use client';

import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { useUser } from '@/contexts/UserContext';
import { formatCurrency } from '@/utils/format';

export default function OrdersPage() {
  const { user, fetchOrders, error } = useUser();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      setLoading(true);
      const data = await fetchOrders();
      setOrders(data);
      setLoading(false);
    };
    load();
  }, [user, fetchOrders]);

  if (!user) {
    return <p>Please sign in to view your orders.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Orders</p>
        <h1 className="mt-2 text-4xl font-heading font-semibold">Purchase history</h1>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-100 shadow-sm">
        <table className="min-w-full bg-white text-sm dark:bg-slate-900">
          <thead>
            <tr className="text-left">
              {['Order', 'Date', 'Status', 'Total'].map((heading) => (
                <th key={heading} className="px-6 py-4 text-xs font-semibold uppercase tracking-widest text-muted">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-slate-100">
                <td className="px-6 py-4 font-semibold">#{order.id}</td>
                <td className="px-6 py-4">{dayjs(order.date_created).format('MMM D, YYYY')}</td>
                <td className="px-6 py-4 capitalize">{order.status}</td>
                <td className="px-6 py-4 font-semibold">{formatCurrency(order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="p-6 text-sm text-muted">Loading orders…</p>}
        {error && <p className="px-6 pb-6 text-sm text-accent">{error}</p>}
        {!loading && !orders.length && <p className="p-6 text-sm text-muted">No orders yet.</p>}
      </div>
    </div>
  );
}
