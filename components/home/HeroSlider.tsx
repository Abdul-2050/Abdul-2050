'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const slides = [
  {
    title: 'Engineered essentials for modern living',
    subtitle: 'Limited capsules, sustainably sourced fabrics, same-day worldwide delivery.',
    cta: 'Discover the drop',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'
  },
  {
    title: 'WooCommerce x Luxe exclusive collaboration',
    subtitle: 'A headless storefront tailored for discerning shoppers and brand builders.',
    cta: 'Shop collaboration',
    image: 'https://images.unsplash.com/photo-1521572164505-4a2d90ced0c3'
  },
  {
    title: 'Elevate every interaction',
    subtitle: 'AI-powered recommendations, bespoke packaging, concierge-level service.',
    cta: 'Explore services',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518'
  }
];

export const HeroSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative mt-6 overflow-hidden rounded-[40px] bg-slate-950 text-white shadow-2xl">
      <div className="absolute inset-0">
        <AnimatePresence>
          {slides.map((slide, index) => (
            active === index && (
              <motion.div key={slide.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <Image src={slide.image} alt={slide.title} fill className="object-cover" priority sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex flex-col gap-10 px-10 py-20 md:px-16 md:py-28">
        <AnimatePresence mode="wait">
          <motion.div key={slides[active].title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.5em] text-accent">Headless WooCommerce</p>
            <h1 className="mt-6 text-4xl font-heading font-bold leading-tight md:text-6xl">{slides[active].title}</h1>
            <p className="mt-6 text-lg text-slate-200">{slides[active].subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900">
                {slides[active].cta}
              </Link>
              <Link href="/categories" className="rounded-full border border-white/40 px-8 py-3 text-sm font-semibold text-white">
                Browse categories
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3">
          {slides.map((slide, index) => (
            <button key={slide.title} className={`h-1 flex-1 rounded-full ${index === active ? 'bg-white' : 'bg-white/30'}`} onClick={() => setActive(index)} aria-label={`Go to slide ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};
