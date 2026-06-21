import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Layers, Sparkles } from 'lucide-react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/products/ProductCard';
import { Metadata } from 'next';

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const collection = await productService.getCollectionBySlug(slug);

  if (!collection) {
    return {
      title: 'Collection Not Found | AURUM',
    };
  }

  return {
    title: `${collection.title} | Editor Curations - AURUM`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const slug = (await params).slug;
  const collection = await productService.getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const serializedCollection = JSON.parse(JSON.stringify(collection));

  return (
    <div className="min-h-screen bg-[#0B0B0F] pb-24 pt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Navigation */}
        <Link
          href="/collections"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-accent mb-12 transition-colors duration-200"
        >
          <ArrowLeft size={12} />
          <span>All Compilations</span>
        </Link>

        {/* Collection Header */}
        <div className="border-b border-white/[0.04] pb-12 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 animate-fadeIn">
              <Sparkles size={12} />
              <span>AURUM COMPILATIONS BOARD</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
              {serializedCollection.title}
            </h1>
            
            <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed">
              {serializedCollection.description}
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2 text-neutral-400">
              <Layers size={14} />
              <span className="text-xs uppercase tracking-widest font-light">
                {serializedCollection.products.length} Authenticated Inclusions
              </span>
            </div>
          </div>

          {serializedCollection.products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serializedCollection.products.map((product: any, idx: number) => (
                <ProductCard key={product._id} product={product} index={idx} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20 border border-white/[0.04] rounded-2xl bg-[#111116]/30">
              <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Registry is empty</span>
              <p className="text-neutral-400 text-sm font-light">
                This collection does not contain any active products currently.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
