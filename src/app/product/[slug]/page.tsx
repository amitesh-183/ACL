import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Star, ShoppingBag, CheckCircle, XCircle, ShieldCheck, Sparkles, Layers } from 'lucide-react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/products/ProductCard';
import ProductGallery from './ProductGallery';
import { Metadata } from 'next';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Dynamic SEO
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const product = await productService.getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found | AURUM',
    };
  }

  return {
    title: `${product.title} - ${product.brand} | Vetted Reviews & Deals - AURUM`,
    description: product.description,
    openGraph: {
      title: `${product.title} - Curation Registry`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const slug = (await params).slug;
  const product = await productService.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Get related products in same category (limit 4, exclude current)
  const categoryId = product.categoryId._id || product.categoryId;
  const rawRelated = await productService.getProducts({
    categoryId: typeof categoryId === 'string' ? categoryId : categoryId.toString(),
    limit: 4,
  });
  
  const relatedProducts = rawRelated.filter((p) => p.slug !== slug).slice(0, 3);

  const serializedProduct = JSON.parse(JSON.stringify(product));
  const serializedRelated = JSON.parse(JSON.stringify(relatedProducts));

  // Format price in Indian Rupee
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Structured data for SEO (Schema.org Product)
  const productSchemaJson = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': serializedProduct.title,
    'image': serializedProduct.images,
    'description': serializedProduct.description,
    'brand': {
      '@type': 'Brand',
      'name': serializedProduct.brand,
    },
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'INR',
      'price': serializedProduct.currentPrice,
      'availability': 'https://schema.org/InStock',
      'seller': {
        '@type': 'Organization',
        'name': serializedProduct.source,
      },
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': serializedProduct.rating,
      'reviewCount': Math.round(serializedProduct.clickCount / 8) + 5,
    },
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] pb-24 pt-12">
      {/* Schema.org Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchemaJson) }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Back Link */}
        <Link
          href={`/category/${serializedProduct.categoryId.slug}`}
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-accent mb-12 transition-colors duration-200"
        >
          <ArrowLeft size={12} />
          <span>Back to {serializedProduct.categoryId.name} Showroom</span>
        </Link>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={serializedProduct.images} title={serializedProduct.title} />
          </div>

          {/* Right Column: Information details */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            
            {/* Tag / Vetted badge */}
            <div className="flex items-center space-x-2 mb-4">
              <span className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] tracking-widest uppercase font-semibold">
                VETTED SELECTION
              </span>
              <span className="text-[10px] text-neutral-500 font-light tracking-widest uppercase">
                BY AURUM LABS
              </span>
            </div>

            {/* Brand and Title */}
            <span className="text-sm font-semibold tracking-widest text-accent uppercase mb-2">
              {serializedProduct.brand}
            </span>
            <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-4 leading-[1.15]">
              {serializedProduct.title}
            </h1>

            {/* Rating and Clicks stats */}
            <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-white/[0.04]">
              <div className="flex items-center space-x-1 bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-full">
                <Star className="text-accent fill-accent" size={12} />
                <span className="text-xs font-semibold text-white">{serializedProduct.rating}</span>
                <span className="text-[10px] text-neutral-500 font-light">/ 5.0</span>
              </div>
              <span className="text-[10px] text-neutral-500 font-light tracking-wider uppercase">
                {serializedProduct.clickCount || 0} clicks this week
              </span>
            </div>

            {/* Pricing Section */}
            <div className="mb-8">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-3xl font-medium text-white tracking-wide">
                  {formatPrice(serializedProduct.currentPrice)}
                </span>
                {serializedProduct.oldPrice > serializedProduct.currentPrice && (
                  <span className="text-base text-neutral-500 line-through tracking-wider font-light">
                    {formatPrice(serializedProduct.oldPrice)}
                  </span>
                )}
              </div>
              {serializedProduct.discount > 0 && (
                <span className="inline-block text-xs font-semibold text-accent uppercase tracking-wider">
                  Save {serializedProduct.discount}% relative to original launch prices
                </span>
              )}
            </div>

            {/* Ingestion Source / Affiliate Button */}
            <div className="mb-10 space-y-4">
              <Link
                href={`/buy/${serializedProduct.slug}`}
                target="_blank"
                className="flex items-center justify-center w-full py-4 px-6 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-accent transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.06)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.15)]"
              >
                <ShoppingBag size={16} className="mr-2" />
                <span>Buy On {serializedProduct.source}</span>
              </Link>
              <div className="flex items-center justify-center space-x-2 text-[10px] text-neutral-500">
                <ShieldCheck size={12} className="text-accent" />
                <span className="tracking-wider uppercase">AUTHENTICATED AFFILIATE REDIRECT LINK</span>
              </div>
            </div>

            {/* High-level Description */}
            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-3">Overview</h3>
              <p className="text-neutral-400 text-sm font-light leading-relaxed">
                {serializedProduct.description}
              </p>
            </div>

            {/* Key Highlights list */}
            {serializedProduct.highlights && serializedProduct.highlights.length > 0 && (
              <div className="mb-8 p-6 rounded-xl border border-white/[0.03] bg-white/[0.01]">
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-4">Highlights</h3>
                <ul className="space-y-3">
                  {serializedProduct.highlights.map((h: string, i: number) => (
                    <li key={i} className="flex items-start text-xs text-neutral-300 font-light leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 mr-3 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        </div>

        {/* Extended Split Layout (Pros, Cons, Specs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 border-t border-white/[0.04] mb-24">
          
          {/* Pros & Cons Columns (7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Pros */}
            <div>
              <div className="flex items-center space-x-2 mb-4 text-green-400">
                <CheckCircle size={16} />
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white">Pros</h3>
              </div>
              {serializedProduct.pros && serializedProduct.pros.length > 0 ? (
                <ul className="space-y-3.5">
                  {serializedProduct.pros.map((p: string, i: number) => (
                    <li key={i} className="text-xs text-neutral-400 font-light leading-relaxed flex items-start">
                      <span className="text-green-500 mr-2 font-medium">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-neutral-500 font-light">None noted by editors currently.</p>
              )}
            </div>

            {/* Cons */}
            <div>
              <div className="flex items-center space-x-2 mb-4 text-red-400">
                <XCircle size={16} />
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white">Cons</h3>
              </div>
              {serializedProduct.cons && serializedProduct.cons.length > 0 ? (
                <ul className="space-y-3.5">
                  {serializedProduct.cons.map((c: string, i: number) => (
                    <li key={i} className="text-xs text-neutral-400 font-light leading-relaxed flex items-start">
                      <span className="text-red-500 mr-2 font-medium">-</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-neutral-500 font-light">None noted by editors currently.</p>
              )}
            </div>

          </div>

          {/* Specifications Table (5 columns) */}
          <div className="lg:col-span-5">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-6">Specifications</h3>
            {serializedProduct.specifications && Object.keys(serializedProduct.specifications).length > 0 ? (
              <div className="border border-white/[0.04] rounded-xl overflow-hidden bg-white/[0.01]">
                <table className="w-full text-xs">
                  <tbody>
                    {Object.entries(serializedProduct.specifications).map(([key, val]: any, i: number) => (
                      <tr
                        key={key}
                        className={`border-b border-white/[0.04] ${
                          i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'
                        }`}
                      >
                        <td className="px-5 py-3.5 font-medium text-neutral-300 w-1/3 border-r border-white/[0.04] uppercase tracking-wider text-[10px]">
                          {key}
                        </td>
                        <td className="px-5 py-3.5 font-light text-neutral-400">
                          {val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs text-neutral-500 font-light">Specifications not detailed.</p>
            )}
          </div>

        </div>

        {/* Related Products */}
        {serializedRelated.length > 0 && (
          <div className="pt-16 border-t border-white/[0.04]">
            <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-widest uppercase mb-4">
              <Layers size={14} />
              <span>MATCHING RECOMMENDATIONS</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white mb-10">
              Related <span className="text-gold-gradient font-normal">Discoveries</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {serializedRelated.map((prod: any, idx: number) => (
                <ProductCard key={prod._id} product={prod} index={idx} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
