'use client';

import { useState } from 'react';
import { Mail, MessageSquare, ArrowRight, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setSubmitted(true);
    // Gold confetti burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#FFFFFF'],
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="border-b border-white/[0.04] pb-12 mb-16 max-w-3xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase block mb-4 animate-fadeIn">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
            Contact <span className="text-gold-gradient font-normal">Curation Board</span>
          </h1>
          <p className="text-neutral-400 text-base font-light leading-relaxed">
            Have a premium product that warrants a design review? Looking for custom sponsorship/affiliate collaborations? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct channels (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-xl uppercase tracking-[0.2em] font-medium text-white mb-4">
              Direct Channels
            </h2>
            
            <div className="space-y-6">
              {/* Channel 1 */}
              <div className="p-6 rounded-xl border border-white/[0.03] bg-white/[0.01] flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center border border-accent/15 text-accent flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-1">
                    Editorial & Curation
                  </h3>
                  <a href="mailto:curation@aurumdiscovery.com" className="text-sm font-light text-white hover:text-accent transition-colors">
                    curation@aurumdiscovery.com
                  </a>
                  <p className="text-[10px] text-neutral-500 font-light mt-1.5 leading-relaxed">
                    Submit devices for bench testing, catalog updates, or layout corrections.
                  </p>
                </div>
              </div>

              {/* Channel 2 */}
              <div className="p-6 rounded-xl border border-white/[0.03] bg-white/[0.01] flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center border border-accent/15 text-accent flex-shrink-0">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-1">
                    Partnership Board
                  </h3>
                  <a href="mailto:partners@aurumdiscovery.com" className="text-sm font-light text-white hover:text-accent transition-colors">
                    partners@aurumdiscovery.com
                  </a>
                  <p className="text-[10px] text-neutral-500 font-light mt-1.5 leading-relaxed">
                    Discuss brand visibility options, affiliate routing APIs, or exclusive discount collaborations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form (7 columns) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="glass-gold p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-accent/15 rounded-full flex items-center justify-center text-accent">
                  <Check size={28} />
                </div>
                <h3 className="text-lg font-light tracking-wide text-white">Transmission Successful</h3>
                <p className="text-neutral-400 text-xs font-light max-w-xs leading-relaxed">
                  Thank you. Your message has been logged. Our board representative will respond within 48 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 border border-white/10 hover:border-accent hover:text-accent text-[10px] uppercase tracking-widest rounded-full transition-all duration-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-xl uppercase tracking-[0.2em] font-medium text-white mb-6">
                  Secure Inquiry Form
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent/40 transition-colors"
                      placeholder="e.g. Charles Eames"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent/40 transition-colors"
                      placeholder="e.g. charles@design.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-2">
                    Inquiry Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent/40 transition-colors resize-none"
                    placeholder="Describe your design submission or partnership proposal in detail..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-accent transition-colors duration-300"
                >
                  <Send size={12} className="mr-2" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
