'use client';

import { useLocale } from 'next-intl';

export function LanguageToggle() {
  const locale = useLocale();

  const toggle = () => {
    const next = locale === 'th' ? 'en' : 'th';
    window.location.href = `/${next}`;
  };

  return (
    <button
      onClick={toggle}
      className="text-sm font-medium text-muted hover:text-text transition-colors px-2 py-1 rounded"
      aria-label="Switch language"
    >
      {locale === 'th' ? 'EN' : 'TH'}
    </button>
  );
}
