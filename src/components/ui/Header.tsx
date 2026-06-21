'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Shield, ArrowUpRight } from 'lucide-react';
import { checkAuthAction } from '@/actions/admin';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check if user is admin
    checkAuthAction().then((res) => {
      setIsAdmin(res);
    });
  }, [pathname]);

  const navLinks = [
    { name: 'Weekly Deals', href: '/deals' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 glass border-b border-white/[0.06]'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex flex-col items-start">
          <span className="text-xl md:text-2xl font-light tracking-[0.35em] text-white transition-colors duration-300 group-hover:text-accent">
            A U R U M
          </span>
          <span className="text-[8px] font-medium tracking-[0.55em] text-accent mt-0.5 ml-0.5">
            PRODUCT DISCOVERY
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors duration-300 hover:text-accent ${
                pathname === link.href ? 'text-accent font-medium' : 'text-neutral-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button / Admin Link */}
        <div className="hidden md:flex items-center space-x-4">
          {isAdmin ? (
            <Link
              href="/admin"
              className="flex items-center space-x-1.5 px-4 py-2 border border-accent/30 rounded-full bg-accent/5 text-accent text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all duration-300"
            >
              <Shield size={12} />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link
              href="/admin"
              className="flex items-center space-x-1 px-4 py-2 border border-white/10 rounded-full text-xs uppercase tracking-widest text-white hover:border-accent hover:text-accent transition-all duration-300"
            >
              <span>Admin Log In</span>
              <ArrowUpRight size={12} className="ml-0.5" />
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-accent transition-colors duration-300"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 top-[72px] z-40 bg-background/98 backdrop-blur-xl border-t border-white/[0.04] md:hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)] space-y-8 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg tracking-widest uppercase transition-colors duration-300 hover:text-accent ${
                pathname === link.href ? 'text-accent' : 'text-neutral-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-8 w-full max-w-xs border-t border-white/5 flex flex-col items-center">
            {isAdmin ? (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center space-x-1.5 w-full py-3 border border-accent rounded-full bg-accent text-black text-sm uppercase tracking-widest font-semibold hover:bg-accent-hover transition-colors"
              >
                <Shield size={14} />
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center space-x-1 w-full py-3 border border-white/10 rounded-full text-sm uppercase tracking-widest text-white hover:border-accent hover:text-accent transition-colors"
              >
                <span>Admin Login</span>
                <ArrowUpRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
