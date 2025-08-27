import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black/20 mt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <Image
              src="/whereismytime-logo.jpg"
              alt="Where is My Time Logo"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <h2 className="text-xl font-bold">Where is My Time</h2>
          </div>
          
          <div className="flex gap-6 text-[var(--text-secondary)] mb-6 md:mb-0">
            <Link href="/privacy-policy" className="nav-link text-base">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="nav-link text-base">
              Terms of Service
            </Link>
            <Link href="/contact-us" className="nav-link text-base">
              Contact
            </Link>
            <a 
              href="https://github.com/whereismytime-app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="nav-link text-base flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">code</span>
              Open Source
            </a>
          </div>
          
          <p className="text-sm text-[var(--text-secondary)] text-center">
            © 2024 Where is My Time. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
