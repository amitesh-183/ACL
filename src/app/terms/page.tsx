import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use | AURUM',
  description: 'Learn about our editorial conditions, affiliate disclaimers, and guidelines for using the Aurum platform.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Terms of Use
        </h1>
        <p className="text-neutral-500 text-xs font-light mb-12">
          Effective Date: June 21, 2026
        </p>

        <div className="space-y-8 text-neutral-400 text-sm font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">1. Acceptable Use</h2>
            <p>
              By accessing AURUM, you agree to browse our product registry manually. The use of automated scraping tools, crawlers, or bot interfaces to copy our editorial compilations, prices, or specifications is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">2. Merchant Disclaimers</h2>
            <p>
              AURUM does not sell products directly. All transactions are completed on external merchant websites (Amazon, Flipkart, Croma, Reliance Digital, etc.). We do not manage inventory, shipping times, customer service, or refunds. Any issue regarding a purchase must be handled directly with the merchant.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">3. Price and Inventory Volatility</h2>
            <p>
              Pricing, stock availability, and discount structures fluctuate. While our background processes crawl product directories frequently, we cannot guarantee that the prices listed match external merchant prices 100% of the time. The price on the merchant site at checkout is final.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">4. Limitation of Liability</h2>
            <p>
              Under no circumstances shall AURUM, its curators, or directors be held liable for hardware defects, delivery delays, financial damages, or disputes arising from purchases completed on external merchant sites referred by our registry.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
