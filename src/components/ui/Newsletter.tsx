'use client';

import { useState } from 'react';
import { Mail, ArrowRight, Loader2, Check } from 'lucide-react';
import { subscribeNewsletterAction } from '@/actions/admin';
import confetti from 'canvas-confetti';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const result = await subscribeNewsletterAction(email);
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        setEmail('');
        
        // Trigger high-end gold confetti burst
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.8 },
          colors: ['#D4AF37', '#FFFFFF', '#AA7C11'],
        });
      } else {
        setStatus('error');
        setMessage(result.message);
      }
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04] bg-gradient-to-b from-transparent to-[#07070a]">
      {/* Decorative Radial Lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-xs font-semibold tracking-[0.25em] text-accent uppercase block mb-4">
          EXCLUSIVE CIRCLE
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Subscribe to <span className="text-gold-gradient font-normal">Aurum Dispatch</span>
        </h2>
        <p className="text-neutral-400 max-w-xl mx-auto mb-10 text-sm md:text-base font-light leading-relaxed">
          Be the first to receive notifications on ultra-limited price reductions, curated weekly selections, and newly authenticated product additions.
        </p>

        {status === 'success' ? (
          <div className="glass-gold max-w-md mx-auto p-6 rounded-2xl flex flex-col items-center justify-center space-y-3 animate-fadeIn">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
              <Check size={24} />
            </div>
            <p className="text-white font-medium">Subscription Confirmed</p>
            <p className="text-neutral-400 text-xs">{message}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="relative flex items-center p-1.5 rounded-full border border-white/10 bg-white/[0.02] focus-within:border-accent/40 focus-within:ring-1 focus-within:ring-accent/10 transition-all duration-300">
              <div className="pl-4 text-neutral-500">
                <Mail size={18} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={status === 'loading'}
                className="w-full bg-transparent border-0 px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:bg-accent hover:text-black transition-all duration-300 disabled:opacity-50"
                aria-label="Subscribe"
              >
                {status === 'loading' ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <ArrowRight size={16} />
                )}
              </button>
            </div>
            {status === 'error' && (
              <p className="text-red-400 text-xs mt-3 animate-fadeIn">{message}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
