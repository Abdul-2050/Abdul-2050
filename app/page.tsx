import { Suspense } from 'react';
import { HeroSlider } from '@/components/home/HeroSlider';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { CategoriesGrid } from '@/components/home/CategoriesGrid';
import { MotionShowcase } from '@/components/home/MotionShowcase';
import { Skeleton } from '@/components/ui/Skeleton';

export default function HomePage() {
  return (
    <div className="space-y-24">
      <HeroSlider />
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-[40px]" />}>
        <FeaturedProducts />
      </Suspense>
      <CategoriesGrid />
      <MotionShowcase />
    </div>
  );
}
