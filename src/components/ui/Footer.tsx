import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const brandLinks = [
    { name: 'Weekly Deals', href: '/deals' },
    { name: 'Collections', href: '/collections' },
    { name: 'About Brand', href: '/about' },
    { name: 'Contact Service', href: '/contact' },
  ];

  const categories = [
    { name: 'Smartphones', href: '/category/smartphones' },
    { name: 'Laptops', href: '/category/laptops' },
    { name: 'Audio System', href: '/category/audio' },
    { name: 'Gaming Rig', href: '/category/gaming' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Use', href: '/terms' },
  ];

  return (
    <footer className="border-t border-white/[0.04] bg-[#07070A] py-16 md:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo Column */}
          <div className="flex flex-col space-y-4 col-span-1 md:col-span-1">
            <Link href="/" className="group flex flex-col items-start">
              <span className="text-xl font-light tracking-[0.35em] text-white">
                A U R U M
              </span>
              <span className="text-[7px] font-medium tracking-[0.55em] text-accent mt-0.5 ml-0.5">
                PRODUCT DISCOVERY
              </span>
            </Link>
            <p className="text-neutral-500 text-xs font-light leading-relaxed max-w-xs mt-2">
              A premium, curator-certified digital library discoverable for fine tastes. Exploring hardware milestones, luxury audio, and top-tier computing instruments.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-white">Platform</span>
            <ul className="space-y-2.5">
              {brandLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-accent text-xs font-light tracking-wider transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-white">Explore Tech</span>
            <ul className="space-y-2.5">
              {categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-accent text-xs font-light tracking-wider transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Newsletter quick column */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-white">Editorial</span>
            <p className="text-neutral-500 text-xs font-light leading-relaxed">
              For affiliate opportunities, product reviews, or editorial submissions, connect with our curation board.
            </p>
            <Link
              href="mailto:curation@aurumdiscovery.com"
              className="text-accent hover:text-accent-hover text-xs font-medium tracking-wider flex items-center space-x-1 transition-colors duration-200"
            >
              <span>curation@aurumdiscovery.com</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {/* Lower row */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-[10px] text-neutral-600 font-light tracking-wider">
            © {currentYear} AURUM. All rights reserved. Selected product images and trademarks belong to their respective merchants. We may earn a commission on authenticated purchases completed through our platform.
          </p>
          <div className="flex space-x-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-600 hover:text-neutral-400 text-[10px] tracking-widest uppercase transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
