'use client';

import { motion } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';

export const MotionShowcase = () => (
  <section className="mt-24 rounded-[40px] bg-black text-white">
    <div className="grid gap-10 p-12 md:grid-cols-2">
      <GlassPanel>
        <p className="text-xs uppercase tracking-[0.5em] text-accent">Experience</p>
        <h2 className="mt-4 text-4xl font-heading">Motion-driven storytelling</h2>
        <p className="mt-4 text-sm text-slate-300">Crafted with Framer Motion, Tailwind, and styled-components-driven glass UI.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {['0.3s LCP', '99 Lighthouse', 'A/B tested', 'WC ready'].map((stat) => (
            <div key={stat} className="rounded-2xl bg-white/10 p-4 text-center text-sm font-semibold">
              {stat}
            </div>
          ))}
        </div>
      </GlassPanel>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
      >
        <video autoPlay loop muted playsInline className="h-full w-full object-cover opacity-80">
          <source src="https://cdn.coverr.co/videos/coverr-a-walk-in-the-city-4483/1080p.mp4" type="video/mp4" />
        </video>
      </motion.div>
    </div>
  </section>
);
