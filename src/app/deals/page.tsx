import Link from 'next/link';
import { Flame, Sparkles, AlertCircle } from 'lucide-react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/products/ProductCard';
import { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Curated Weekly Deals | AURUM',
  description: 'Explore verified price reductions and high-discount premium products selected by the Aurum Editorial Board.',
};

export default async function DealsPage() {
  const deals = await productService.getDeals(20);
  const serializedDeals = JSON.parse(JSON.stringify(deals));

  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="border-b border-white/[0.04] pb-12 mb-16 max-w-3xl">
          <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4 animate-fadeIn">
            <Flame size={14} className="animate-pulse" />
            <span>AUTHENTICATED VALUE WINDOWS</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
            Weekly <span className="text-gold-gradient font-normal">Deals</span>
          </h1>
          
          <p className="text-neutral-400 text-base font-light leading-relaxed">
            Our crawling board cross-references verified price reductions on high-end hardware, audiophile gear, and lifestyle statements. Updated daily.
          </p>
        </div>

        {/* Informative Note */}
        <div className="glass-gold px-6 py-4 rounded-xl flex items-center space-x-3 mb-12 max-w-2xl">
          <AlertCircle size={18} className="text-accent flex-shrink-0" />
          <p className="text-[11px] md:text-xs text-neutral-300 font-light leading-relaxed">
            Please note: Stock and price reductions on premium items tend to be volatile. Reductions are pulled directly from merchant systems and are accurate at the time of publication.
          </p>
        </div>

        {/* Deals list */}
        {serializedDeals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serializedDeals.map((product: any, idx: number) => (
              <ProductCard key={product._id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-24 border border-white/[0.04] rounded-2xl bg-[#111116]/30">
            <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">No active reductions</span>
            <p className="text-neutral-400 text-sm font-light">Check back soon for curated value updates.</p>
            <Link
              href="/"
              className="mt-6 px-6 py-2.5 rounded-full border border-white/10 hover:border-accent hover:text-accent text-xs uppercase tracking-wider transition-all duration-300"
            >
              Back to Showrooms
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
