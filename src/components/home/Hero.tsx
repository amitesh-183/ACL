'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Luxury easeOutQuart
      },
    },
  };

  const handleScrollToCategories = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('categories-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-6 md:px-12 border-b border-white/[0.03]">
      {/* Premium Gradient Mesh Background */}
      <div className="absolute inset-0 z-0 bg-[#0B0B0F]">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/4 w-[60%] h-[40%] bg-accent/5 rounded-full blur-[160px] animate-mesh-1" />
        {/* Ambient Right Glow */}
        <div className="absolute bottom-1/4 right-1/4 w-[40%] h-[40%] bg-white/[0.02] rounded-full blur-[140px] animate-mesh-2" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Accent Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full glass border border-white/10 mb-8 text-neutral-300 text-xs font-light tracking-[0.2em] uppercase"
          >
            <Sparkles size={12} className="text-accent" />
            <span>AUTHENTICATED LUXURY SELECTIONS</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-8xl font-light tracking-tight text-white mb-8 max-w-4xl leading-[1.05]"
          >
            Find Products <br className="hidden sm:inline" />
            <span className="text-gold-gradient font-normal tracking-tight">Worth Buying</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-neutral-400 max-w-2xl mx-auto mb-12 text-base sm:text-lg md:text-xl font-light leading-relaxed tracking-wide"
          >
            Skip the noise of infinite listings. Explore a hyper-curated registry of premium tech, audiophile gear, and lifestyle statements authenticated by experts.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/deals"
              className="group relative flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white text-black font-medium text-sm rounded-full tracking-widest uppercase hover:bg-accent transition-all duration-300"
            >
              <span>Explore Deals</span>
              <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href="#categories-section"
              onClick={handleScrollToCategories}
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white/[0.02] border border-white/10 text-white font-light text-sm rounded-full tracking-widest uppercase hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
            >
              Browse Categories
            </a>
          </motion.div>

          {/* Trusted indicators */}
          <motion.div
            variants={itemVariants}
            className="mt-20 pt-8 border-t border-white/[0.04] w-full max-w-3xl flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <span className="text-[10px] text-neutral-500 font-light tracking-[0.2em] uppercase">CURATED MERCHANT CATALOGS</span>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-40">
              <span className="text-xs tracking-widest text-white uppercase font-light">AMAZON</span>
              <span className="text-xs tracking-widest text-white uppercase font-light">FLIPKART</span>
              <span className="text-xs tracking-widest text-white uppercase font-light">CROMA</span>
              <span className="text-xs tracking-widest text-white uppercase font-light">MYNTRA</span>
              <span className="text-xs tracking-widest text-white uppercase font-light">RELIANCE</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
