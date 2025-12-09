'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

type GalleryImage = { src: string; id: number; alt?: string };

export const ProductGallery = ({ images = [] }: { images?: GalleryImage[] }) => {
  const [active, setActive] = useState(0);
  const selected = images?.[active];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[32px] bg-slate-100">
        {selected && (
          <Image src={selected.src} alt={selected.alt || 'Product image'} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        )}
      </div>
      <div className="mt-4 flex gap-4 overflow-x-auto">
        {images?.map((image, index) => (
          <motion.button
            key={image.id}
            onClick={() => setActive(index)}
            whileHover={{ scale: 1.05 }}
            className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border ${index === active ? 'border-primary' : 'border-transparent'}`}
          >
            <Image src={image.src} alt={image.alt || 'Product thumbnail'} fill sizes="80px" className="object-cover" />
          </motion.button>
        ))}
      </div>
    </div>
  );
};
