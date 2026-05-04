import { useTranslations } from 'next-intl';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section
      id="top"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="max-w-2xl">
        <p className="text-sm text-muted mb-4 tracking-widest uppercase">
          {t('greeting')}
        </p>

        <h1 className="text-4xl sm:text-5xl font-bold text-text tracking-tight mb-2 leading-tight">
          {t('name')}{' '}
          <span className="text-brand">{t('nickname')}</span>
        </h1>

        <p className="text-muted text-sm sm:text-base mt-4 mb-2">
          {t('role')}
        </p>

        <p className="text-text/70 text-base sm:text-lg mt-3 mb-10 max-w-md mx-auto leading-relaxed">
          {t('tagline')}
        </p>

        <div className="flex items-center justify-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:bg-brand-dark transition-colors"
          >
            {t('cta')}
          </a>
          <a
            href="https://github.com/psu6810110229"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-muted hover:text-text hover:border-text transition-colors"
          >
            {t('github')}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-1 text-muted opacity-50">
        <span className="text-xs tracking-widest uppercase">scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}
