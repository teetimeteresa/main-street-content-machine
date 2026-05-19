'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/free-generator', label: 'Free Ideas' },
  { href: '/quiz', label: 'Quiz' },
  { href: '/blog', label: 'Resources' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const linkClasses =
  'rounded-full px-3 py-2 text-sm font-semibold text-navy-600 transition hover:bg-amber-50 hover:text-amber-700';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <nav className="py-3" aria-label="Main">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 rounded-md">
          <span className="text-2xl" aria-hidden>
            🏪
          </span>
          <span className="text-base font-extrabold tracking-tight text-navy-900 sm:text-lg">
            Main Street <span className="text-amber-700">Content Machine</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${linkClasses} ${pathname === item.href ? 'bg-amber-100 text-amber-800' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className={linkClasses}>
            Login
          </Link>
          <Link
            href="/pricing"
            className="rounded-full bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-200 bg-white text-navy-700 transition hover:border-amber-300 hover:text-amber-700 lg:hidden"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="animate-scale-in mt-3 space-y-2 rounded-2xl border border-amber-100 bg-white p-3 shadow-lg lg:hidden">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-4 py-3 text-sm font-semibold text-navy-700 transition hover:bg-amber-50 ${
                pathname === item.href ? 'bg-amber-50 text-amber-700' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-1 grid grid-cols-2 gap-2 border-t border-amber-100 pt-3">
            <Link href="/login" className="rounded-xl border border-amber-200 px-4 py-2.5 text-center text-sm font-semibold text-navy-700">
              Login
            </Link>
            <Link href="/pricing" className="rounded-xl bg-amber-600 px-4 py-2.5 text-center text-sm font-semibold text-white">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
