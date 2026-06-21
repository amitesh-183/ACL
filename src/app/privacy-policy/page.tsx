import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | AURUM',
  description: 'Learn about how Aurum manages data collection, affiliate redirects, cookies, and newsletter registrations.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Privacy Policy
        </h1>
        <p className="text-neutral-500 text-xs font-light mb-12">
          Effective Date: June 21, 2026
        </p>

        <div className="space-y-8 text-neutral-400 text-sm font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">1. Information We Collect</h2>
            <p>
              We collect minimal data necessary to power our discovery experience. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Newsletter Emails:</strong> Voluntary registrations to receive editorial selections.</li>
              <li><strong>Usage Analytics:</strong> Anonymized clicks and search queries to measure product popularity.</li>
              <li><strong>Technical Metadata:</strong> System variables like device screen size and browsers to maintain performance benchmarks.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">2. Affiliate and Merchant Tracking</h2>
            <p>
              AURUM routes outbound buying links through partner affiliate networks (e.g., Amazon Associates). When you click redirect links like <code className="text-accent bg-white/[0.02] px-1 rounded">/buy/[slug]</code>, merchants place a tracking cookie on your browser. This cookie records that your referral originated from our site to pay our board commissions. This does not transmit private buyer details to our database.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">3. Third-party Networks</h2>
            <p>
              We integrate third-party assets like Cloudinary for loading product image nodes and Vercel for hosting databases. These networks may cache assets or collect standard server connection logs (IP addresses) for cybersecurity and page loading speed optimizations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-white uppercase tracking-wide">4. Contact Data Controls</h2>
            <p>
              If you have registered an email with our newsletter or submitted inquiries through our contact forms, you have the right to request full erasure of your details from our records. Email curation@aurumdiscovery.com to request deletion.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
