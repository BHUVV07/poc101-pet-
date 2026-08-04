'use client';

import Link from 'next/link';

export default function ConnectFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-zinc-950 text-white/60 py-8 border-t border-zinc-900 shrink-0">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <Link href="/" className="font-serif text-base font-bold text-white tracking-wide hover:text-primary transition-colors">
            Manasa Vet Ecosystem
          </Link>
          <p className="text-[10px] sm:text-xs">
            Trusted Veterinary Care & Apothecary Supplies Since 1997
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 text-[10px] sm:text-xs font-mono uppercase tracking-wider">
          <Link href="/about" className="hover:text-white transition-colors">
            Our Legacy
          </Link>
          <span className="hidden sm:inline text-zinc-800">|</span>
          <Link href="/blog" className="hover:text-white transition-colors">
            Care Blog
          </Link>
          <span className="hidden sm:inline text-zinc-800">|</span>
          <span className="text-zinc-600 select-none">
            &copy; {currentYear} Manasa Vet Ecosystem
          </span>
        </div>
      </div>
    </footer>
  );
}
