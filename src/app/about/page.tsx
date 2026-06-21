import { Sparkles, Compass, Shield, Award } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Curation Board | AURUM',
  description: 'Learn about the Aurum Editorial Board, our rigorous vetting procedures, and our commitment to showcasing products worth buying.',
};

export default function AboutPage() {
  const values = [
    {
      icon: <Compass className="text-accent" size={24} />,
      title: 'Aesthetic Selectivity',
      description: 'We ignore generic standard products. Every inclusion in our showrooms is chosen for structural design maturity, premium packaging, and superior utility.',
    },
    {
      icon: <Shield className="text-accent" size={24} />,
      title: 'Verified Affiliation',
      description: 'We do not run spam ads. Every link directs directly to authentic merchant networks (Amazon, Croma, Nykaa, etc.) with pre-vetted pricing pipelines.',
    },
    {
      icon: <Award className="text-accent" size={24} />,
      title: 'Performance Audits',
      description: 'Our testing board compiles actual specifications, pros, cons, and user metrics from hundreds of sources, ensuring accurate purchase recommendations.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="border-b border-white/[0.04] pb-12 mb-16 max-w-3xl">
          <div className="flex items-center space-x-2 text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            <Sparkles size={12} />
            <span>OUR MISSION STATE</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
            Vetting the <span className="text-gold-gradient font-normal">Extraordinary</span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed">
            AURUM is a premium product discovery register born out of frustration with noisy, ad-cluttered e-commerce aggregators. We build structured showcase boards representing items genuinely worth buying.
          </p>
        </div>

        {/* Brand Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
              The noise-filtering standard
            </h2>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              Standard shopping sites rely on algorthmic keyword manipulation to push low-value merchandise. The average customer reads hours of questionable reviews only to receive cheap plastics.
            </p>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              AURUM acts as a design buffer. We index hardware milestones, reference monitors, premium apparel, and robotic appliances. By collecting and validating every spec sheet and customer sentiment, we build lists you can act on instantly.
            </p>
          </div>
          <div className="lg:col-span-6 p-8 md:p-12 rounded-2xl glass border border-white/5 relative bg-[#111116]/40 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-[60px]" />
            <span className="text-[10px] tracking-[0.25em] text-accent font-semibold block mb-4 uppercase">STATEMENT OF TRANSPARENCY</span>
            <p className="text-xs text-neutral-300 font-light leading-relaxed mb-4">
              We operate as a curator board supported by affiliate partnerships. When you navigate through our platform to complete a purchase, we may earn an affiliate commission from the respective merchant.
            </p>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Crucially: This commission comes at absolutely zero extra cost to you, and does not bias our inclusions. If a device fails our physical design standard, it is completely banned from our listings.
            </p>
          </div>
        </div>

        {/* Pillars / Values Grid */}
        <div>
          <h2 className="text-xl uppercase tracking-[0.2em] font-medium text-white mb-10 text-center">
            The Aurum Registry Pillars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="p-8 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                <div className="mb-6 w-12 h-12 rounded-full bg-accent/5 flex items-center justify-center border border-accent/15">
                  {v.icon}
                </div>
                <h3 className="text-lg font-light tracking-wide text-white mb-3">
                  {v.title}
                </h3>
                <p className="text-neutral-400 text-xs font-light leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
