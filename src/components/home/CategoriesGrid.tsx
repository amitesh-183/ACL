'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

interface CategoriesGridProps {
  categories: Category[];
}

export default function CategoriesGrid({ categories }: CategoriesGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section id="categories-section" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.03]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase block mb-4">
            REGISTRY DEPOTS
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Browse by <span className="text-gold-gradient font-normal">Department</span>
          </h2>
        </div>
        <p className="text-neutral-400 text-sm font-light max-w-md mt-4 md:mt-0 leading-relaxed">
          Refined navigation matching your specific pursuit. Each category holds authenticated instruments vetted for exceptional performance.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {categories.map((category) => (
          <motion.div
            key={category._id}
            variants={itemVariants}
            className="group relative h-[380px] rounded-2xl overflow-hidden border border-white/[0.04] bg-neutral-950 flex flex-col justify-end p-6 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)] transition-all duration-500"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center w-full h-full opacity-60 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Dark Ambient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            {/* Typography Content */}
            <div className="relative z-10">
              <h3 className="text-xl font-light tracking-wide text-white mb-2 group-hover:text-accent transition-colors duration-300">
                {category.name}
              </h3>
              <p className="text-neutral-400 text-xs font-light leading-relaxed mb-6 opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                {category.description}
              </p>
              
              <Link
                href={`/category/${category.slug}`}
                className="flex items-center space-x-2 text-xs font-medium uppercase tracking-widest text-white hover:text-accent transition-colors"
              >
                <span>Enter Showroom</span>
                <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
