'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useCart } from '@/contexts/CartContext';
import { WooCommerceAPI, Product } from '@/services/api';
import { useDebounce } from '@/hooks/useDebounce';
import { formatCurrency } from '@/utils/format';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'Collections', href: '/products?feature=collections' },
  { label: 'Stories', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export const Header = () => {
  const pathname = usePathname();
  const { items } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!debouncedSearch) {
        setSuggestions([]);
        return;
      }
      try {
        setSearchLoading(true);
        const data = await WooCommerceAPI.searchProducts(debouncedSearch);
        setSuggestions(data);
      } catch (error) {
        console.error(error);
      } finally {
        setSearchLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedSearch]);

  const cartCount = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg transition-all">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-2xl font-heading font-bold tracking-tight">
          Luxe<span className="text-accent">Commerce</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const normalizedPath = item.href.split('?')[0];
            const isActive = pathname === normalizedPath;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:text-accent ${isActive ? 'text-accent' : 'text-slate-500'}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden flex-1 items-center gap-4 lg:flex">
          <div className="relative ml-auto w-full max-w-md">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for products"
              className="w-full rounded-full border border-slate-200 bg-white/80 py-3 pl-12 pr-4 text-sm shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-slate-700 dark:bg-slate-900/80"
            />
            <AnimatePresence>
              {Boolean(suggestions.length) && (
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 top-14 z-50 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                >
                  {suggestions.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                        onClick={() => setSearch('')}
                      >
                        <span className="font-medium text-slate-900 dark:text-slate-100">{product.name}</span>
                        <span className="text-xs text-muted">{formatCurrency(product.price)}</span>
                      </Link>
                    </li>
                  ))}
                  {searchLoading && <li className="px-4 py-3 text-xs text-muted">Searching...</li>}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <ThemeToggle />

          <Link href="/cart" className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg">
            <FiShoppingBag className="text-xl" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary">
              {cartCount}
            </span>
            <span className="sr-only">Cart items</span>
          </Link>
        </div>

        <button className="lg:hidden" onClick={() => setIsMenuOpen((prev) => !prev)}>
          {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 lg:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-base font-semibold" onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/cart" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 text-base font-semibold">
                Cart ({cartCount})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
