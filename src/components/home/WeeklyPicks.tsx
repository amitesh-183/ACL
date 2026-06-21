'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/products/ProductCard';

interface WeeklyPicksProps {
  editorsChoice: any[];
  bestValue: any[];
  mostPopular: any[];
}

type TabType = 'editorsChoice' | 'bestValue' | 'mostPopular';

export default function WeeklyPicks({
  editorsChoice,
  bestValue,
  mostPopular,
}: WeeklyPicksProps) {
  const [activeTab, setActiveTab] = useState<TabType>('editorsChoice');

  const tabs = [
    { id: 'editorsChoice', label: "Editor's Choice" },
    { id: 'bestValue', label: 'Best Value' },
    { id: 'mostPopular', label: 'Most Popular' },
  ];

  const getActiveProducts = () => {
    switch (activeTab) {
      case 'editorsChoice':
        return editorsChoice;
      case 'bestValue':
        return bestValue;
      case 'mostPopular':
        return mostPopular;
      default:
        return editorsChoice;
    }
  };

  const activeProducts = getActiveProducts();

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.03]">
      <div className="text-center mb-16">
        <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase block mb-4">
          EDITORIAL SELECTIONS
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-8">
          Weekly <span className="text-gold-gradient font-normal">Picks</span>
        </h2>

        {/* Tab Switcher Buttons */}
        <div className="inline-flex p-1 rounded-full border border-white/5 bg-white/[0.01] backdrop-blur-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`relative px-6 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${
                activeTab === tab.id
                  ? 'text-black font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-white rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid with Entrance Transition */}
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeProducts && activeProducts.length > 0 ? (
              activeProducts.map((product, idx) => (
                <ProductCard key={product._id} product={product} index={idx} />
              ))
            ) : (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-neutral-500 font-light border border-dashed border-white/10 rounded-2xl">
                No entries available in this selection currently.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
