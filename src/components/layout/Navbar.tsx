'use client';

import { useTranslations } from 'next-intl';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { useEffect, useState } from 'react';

const NAV_SECTIONS = ['projects', 'about', 'skills', 'contact'] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-bg/80 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <a
          href="#top"
          className="text-sm font-semibold text-text tracking-tight hover:text-brand transition-colors"
        >
          Fran
        </a>

        <div className="flex items-center gap-1">
          <div className="hidden sm:flex items-center gap-1 mr-2">
            {NAV_SECTIONS.map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className="px-3 py-1.5 text-sm text-muted hover:text-text transition-colors rounded-md hover:bg-surface"
              >
                {t(key)}
              </a>
            ))}
          </div>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
