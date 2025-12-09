'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { WooCommerceAPI } from '@/services/api';
import { SectionHeading } from '@/components/ui/SectionHeading';

type Category = {
  id: number;
  name: string;
  slug: string;
  count?: number;
  image?: { src: string };
};

const placeholders = [
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
  'https://images.unsplash.com/photo-1434682881908-b43d0467b798',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b'
];

export const CategoriesGrid = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    WooCommerceAPI.getCategories()
      .then((data) => setCategories(data.slice(0, 4)))
      .catch(console.error);
  }, []);

  return (
    <section className="mt-24">
      <SectionHeading eyebrow="Collections" title="Architected by merch strategists" subtitle="Pulls directly from WooCommerce product categories" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {categories.map((category, index) => (
          <motion.div key={category.id} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-[32px] bg-slate-900 text-white shadow-xl">
            <Image
              src={category.image?.src || placeholders[index]}
              alt={category.name}
              width={800}
              height={500}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="text-sm uppercase tracking-[0.4em] text-white/80">{category.count} products</p>
              <h3 className="mt-3 text-3xl font-heading font-bold">{category.name}</h3>
              <Link href={`/products?category=${category.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Explore collection →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
