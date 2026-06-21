'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';

interface Collection {
  _id: string;
  title: string;
  slug: string;
  description: string;
  products: any[];
}

interface CollectionsShowcaseProps {
  collections: Collection[];
}

export default function CollectionsShowcase({ collections }: CollectionsShowcaseProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.03]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase block mb-4">
            HAND-CRAFTED COMPILATIONS
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Curated <span className="text-gold-gradient font-normal">Collections</span>
          </h2>
        </div>
        <p className="text-neutral-400 text-sm font-light max-w-md mt-4 md:mt-0 leading-relaxed">
          Product registries tailored for specific goals. Hand-chosen, compared, and compiled into elegant luxury guides for seamless selection.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {collections.slice(0, 2).map((collection) => (
          <motion.div
            key={collection._id}
            variants={itemVariants}
            className="group relative flex flex-col justify-between p-8 rounded-2xl border border-white/[0.04] bg-[#111116]/40 hover:border-accent/20 hover:bg-[#161622]/30 transition-all duration-500"
          >
            {/* Header info */}
            <div>
              <div className="flex items-center space-x-2 text-accent mb-4 text-xs font-semibold tracking-widest uppercase">
                <Layers size={12} />
                <span>{collection.products.length} PRODUCTS</span>
              </div>
              
              <h3 className="text-2xl font-light tracking-tight text-white mb-3 group-hover:text-accent transition-colors duration-300">
                <Link href={`/collections/${collection.slug}`}>
                  {collection.title}
                </Link>
              </h3>
              
              <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8 max-w-lg">
                {collection.description}
              </p>
            </div>

            {/* Thumbnail previews */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/[0.04]">
              <div className="flex -space-x-4 overflow-hidden">
                {collection.products.slice(0, 3).map((prod) => (
                  <div
                    key={prod._id}
                    className="relative w-12 h-12 rounded-full border-2 border-[#0B0B0F] overflow-hidden bg-neutral-950"
                  >
                    <Image
                      src={prod.images[0]}
                      alt={prod.title}
                      fill
                      sizes="48px"
                      className="object-cover object-center"
                    />
                  </div>
                ))}
                {collection.products.length > 3 && (
                  <div className="w-12 h-12 rounded-full border-2 border-[#0B0B0F] bg-neutral-900 flex items-center justify-center text-[10px] text-accent font-semibold">
                    +{collection.products.length - 3}
                  </div>
                )}
              </div>

              <Link
                href={`/collections/${collection.slug}`}
                className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-white group-hover:text-accent transition-colors"
              >
                <span>Browse Registry</span>
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
