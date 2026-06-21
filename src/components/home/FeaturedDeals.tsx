'use client';

import Link from 'next/link';
import { ArrowRight, Flame } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';

interface FeaturedDealsProps {
  deals: any[];
}

export default function FeaturedDeals({ deals }: FeaturedDealsProps) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.03]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase flex items-center">
              <Flame size={12} className="mr-1 inline-block" />
              LIMITED VALUE WINDOWS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Featured <span className="text-gold-gradient font-normal">Deals</span>
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end mt-4 md:mt-0 space-y-4">
          <p className="text-neutral-400 text-sm font-light max-w-xs md:text-right leading-relaxed">
            High-reduction price tags from certified merchants. Re-evaluated every 24 hours.
          </p>
          <Link
            href="/deals"
            className="group inline-flex items-center space-x-2 text-xs font-medium uppercase tracking-widest text-accent hover:text-accent-hover transition-colors"
          >
            <span>View All Deals</span>
            <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {deals && deals.length > 0 ? (
          deals.slice(0, 4).map((product, idx) => (
            <ProductCard key={product._id} product={product} index={idx} />
          ))
        ) : (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-neutral-500 font-light border border-dashed border-white/10 rounded-2xl">
            Check back later for curated reductions.
          </div>
        )}
      </div>
    </section>
  );
}
