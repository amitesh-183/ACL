import Link from 'next/link';
import { Layers, ArrowRight, Sparkles } from 'lucide-react';
import { productService } from '@/services/productService';
import { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Curated Compilations & Registries | AURUM',
  description: 'Explore our master-crafted compilations of premium tech, workplace systems, and lifestyle accessories reviewed by the Aurum Editorial Board.',
};

export default async function CollectionsPage() {
  const collections = await productService.getCollections();
  const serializedCollections = JSON.parse(JSON.stringify(collections));

  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="border-b border-white/[0.04] pb-12 mb-16 max-w-3xl">
          <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 animate-fadeIn">
            <Sparkles size={12} />
            <span>EXPERT REGISTRIES</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
            Curated <span className="text-gold-gradient font-normal">Compilations</span>
          </h1>
          
          <p className="text-neutral-400 text-base font-light leading-relaxed">
            Our editors track, test, and package premium devices into thematic catalogs to help you find the absolute best options for your work, audio, gaming, and lifestyle requirements.
          </p>
        </div>

        {/* Collections List */}
        {serializedCollections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serializedCollections.map((collection: any) => (
              <div
                key={collection._id}
                className="group relative flex flex-col justify-between p-8 rounded-2xl border border-white/[0.04] bg-[#111116]/40 hover:border-accent/20 hover:bg-[#161622]/30 transition-all duration-500"
              >
                <div>
                  <div className="flex items-center space-x-2 text-accent mb-4 text-xs font-semibold tracking-widest uppercase">
                    <Layers size={12} />
                    <span>{collection.products.length} PRODUCTS</span>
                  </div>
                  
                  <h2 className="text-2xl font-light tracking-tight text-white mb-3 group-hover:text-accent transition-colors duration-300">
                    <Link href={`/collections/${collection.slug}`}>
                      {collection.title}
                    </Link>
                  </h2>
                  
                  <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8">
                    {collection.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/[0.04]">
                  <div className="flex items-center space-x-2">
                    {collection.products.slice(0, 3).map((prod: any) => (
                      <span key={prod._id} className="text-[10px] text-neutral-500 font-light bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-full">
                        {prod.brand}
                      </span>
                    ))}
                    {collection.products.length > 3 && (
                      <span className="text-[9px] text-accent font-semibold px-2 py-0.5 bg-accent/5 rounded-full">
                        +{collection.products.length - 3} MORE
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/collections/${collection.slug}`}
                    className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-white group-hover:text-accent transition-colors"
                  >
                    <span>Open compilation</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-24 border border-white/[0.04] rounded-2xl bg-[#111116]/30">
            <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">No collections</span>
            <p className="text-neutral-400 text-sm font-light">We are building curated list guides at this moment.</p>
          </div>
        )}

      </div>
    </div>
  );
}
