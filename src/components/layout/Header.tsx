'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/whereismytime-logo.jpg"
            alt="Where is My Time Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <h2 className="text-2xl font-bold">Where is My Time</h2>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-lg">
          <Link href="/features" className="nav-link">Features</Link>
          <Link href="/plans" className="nav-link">Pricing</Link>
          <Link href="/faq" className="nav-link">Help</Link>
          <a 
            href="https://github.com/whereismytime-app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="nav-link flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">code</span>
            GitHub
          </a>
        </nav>
        
        <Link href="#" className="btn-primary hidden md:block">
          Get Started Free
        </Link>
        
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--background-color)] border-t border-[var(--border-color)]">
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-4">
            <Link href="/features" className="nav-link">Features</Link>
            <Link href="/plans" className="nav-link">Pricing</Link>
            <Link href="/faq" className="nav-link">Help</Link>
            <a 
              href="https://github.com/whereismytime-app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="nav-link flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">code</span>
              GitHub
            </a>
            <Link href="#" className="btn-primary text-center mt-4">
              Get Started Free
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
