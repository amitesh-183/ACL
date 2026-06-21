import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/products/ProductCard';
import { Metadata } from 'next';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const category = await productService.getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Category Not Found | AURUM',
    };
  }

  return {
    title: `${category.name} | Premium Curated Selections - AURUM`,
    description: category.description,
    openGraph: {
      title: `${category.name} Curation - AURUM`,
      description: category.description,
      images: [{ url: category.image }],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const slug = (await params).slug;
  const category = await productService.getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await productService.getProducts({ categorySlug: slug });
  
  const serializedCategory = JSON.parse(JSON.stringify(category));
  const serializedProducts = JSON.parse(JSON.stringify(products));

  return (
    <div className="min-h-screen bg-[#0B0B0F] pb-24">
      {/* Category Hero */}
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden flex items-end border-b border-white/[0.04]">
        {/* Banner image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={serializedCategory.image}
            alt={serializedCategory.name}
            fill
            priority
            className="object-cover object-center opacity-40 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/60 to-transparent" />
        </div>

        {/* Header content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-12">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-accent mb-6 transition-colors duration-200"
          >
            <ArrowLeft size={12} />
            <span>Showrooms</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                <Sparkles size={12} />
                <span>AUTHENTICATED REGISTRY</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white">
                {serializedCategory.name}
              </h1>
            </div>
            <p className="text-neutral-400 text-sm font-light max-w-md leading-relaxed">
              {serializedCategory.description}
            </p>
          </div>
        </div>
      </div>

      {/* Product list */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16">
        {serializedProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serializedProducts.map((product: any, idx: number) => (
              <ProductCard key={product._id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-24 border border-white/[0.04] rounded-2xl bg-[#111116]/30">
            <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">No items listed</span>
            <p className="text-neutral-400 text-sm font-light max-w-xs">
              We are currently vetting additions for the {serializedCategory.name} department.
            </p>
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
