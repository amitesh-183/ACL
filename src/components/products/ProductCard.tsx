'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    slug: string;
    description: string;
    images: string[];
    currentPrice: number;
    oldPrice: number;
    discount: number;
    rating: number;
    brand: string;
    source: string;
  };
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  // Format price in Indian Rupee
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom luxury easing (easeOutQuart)
        delay: index * 0.05,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="group relative flex flex-col h-full bg-[#111116]/80 rounded-2xl border border-white/[0.04] overflow-hidden hover:border-accent/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)] transition-all duration-500"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-accent text-black text-[10px] font-semibold tracking-wider uppercase">
            {product.discount}% OFF
          </div>
        )}

        {/* Brand / Store tag */}
        <div className="absolute top-4 right-4 z-10 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-neutral-300 text-[10px] tracking-widest uppercase">
          {product.brand}
        </div>

        {/* Product Image */}
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Info Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Rating & Source */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1">
            <Star className="text-accent fill-accent" size={12} />
            <span className="text-xs text-neutral-300 font-medium">{product.rating}</span>
          </div>
          <span className="text-[10px] text-neutral-500 font-light tracking-wider uppercase">
            via {product.source}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-light tracking-tight text-white mb-2 line-clamp-1 group-hover:text-accent transition-colors duration-300">
          <Link href={`/product/${product.slug}`}>
            {product.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-neutral-400 text-xs font-light line-clamp-2 leading-relaxed mb-6">
          {product.description}
        </p>

        {/* Price and CTA Row */}
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            {product.oldPrice > product.currentPrice && (
              <span className="text-[10px] text-neutral-500 line-through tracking-wider font-light mb-0.5">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            <span className="text-sm md:text-base font-medium text-white tracking-wide">
              {formatPrice(product.currentPrice)}
            </span>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white group-hover:bg-accent group-hover:border-accent group-hover:text-black transition-all duration-300"
            aria-label={`View ${product.title}`}
          >
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
