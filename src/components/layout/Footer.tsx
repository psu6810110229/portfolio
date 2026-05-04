import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-border py-8 mt-24">
      <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <span>{t('built')}</span>
        <span>{t('copy')}</span>
      </div>
    </footer>
  );
}
