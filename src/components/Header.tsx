'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Logo } from './Logo';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--border)] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center">
            <Logo size="sm" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/propiedades"
              className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
            >
              Propiedades
            </Link>
            <Link
              href="/contacto"
              className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
            >
              Contacto
            </Link>
          </nav>

          <button
            className="md:hidden p-2 text-[var(--foreground)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-[var(--border)]">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/propiedades"
                className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Propiedades
              </Link>
              <Link
                href="/contacto"
                className="text-[var(--foreground)] hover:text-[var(--primary)] transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Contacto
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
