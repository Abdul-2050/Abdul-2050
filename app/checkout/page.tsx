'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { WooCommerceAPI, requestHandlers } from '@/services/api';
import { formatCurrency } from '@/utils/format';

const initialForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  address_1: '',
  city: '',
  country: 'US',
  postcode: ''
};

export default function CheckoutPage() {
  const { items, subtotal, refreshCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!items.length) {
      setStatus('error');
      setMessage('Add products to your cart before checking out.');
      return;
    }
    setStatus('processing');
    try {
      const lineItems = items.map((item) => {
        const base: Record<string, number> = {
          product_id: item.productId,
          quantity: item.quantity
        };
        if (item.variationId) {
          base.variation_id = item.variationId;
        }
        return base;
      });

      const payload = {
        payment_method: 'bacs',
        payment_method_title: 'Direct bank transfer',
        set_paid: false,
        billing: form,
        shipping: form,
        line_items: lineItems
      };
      await WooCommerceAPI.createOrder(payload);
      await refreshCart();
      setStatus('success');
      setMessage('Order placed! View it inside WooCommerce admin.');
      setForm(initialForm);
    } catch (error) {
      const message = requestHandlers.handleError(error);
      setStatus('error');
      setMessage(message);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Checkout</p>
        <h1 className="mt-2 text-4xl font-heading font-semibold">Concierge checkout</h1>
      </div>
      <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 md:grid-cols-2">
            {['first_name', 'last_name', 'email', 'phone', 'address_1', 'city', 'country', 'postcode'].map((field) => (
              <label key={field} className="text-sm font-semibold uppercase tracking-widest text-muted">
                {field.replace('_', ' ')}
                <input
                  required
                  value={form[field as keyof typeof form]}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
                />
              </label>
            ))}
          </div>
          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            disabled={status === 'processing'}
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white"
          >
            {status === 'processing' ? 'Processing…' : `Place order (${formatCurrency(subtotal)})`}
          </motion.button>
          {status !== 'idle' && <p className={`text-sm ${status === 'success' ? 'text-green-500' : 'text-accent'}`}>{message}</p>}
        </form>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold">Order summary</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.key} className="flex justify-between">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
