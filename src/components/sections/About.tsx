import { useTranslations } from 'next-intl';

export function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs text-brand uppercase tracking-widest mb-2">{t('title')}</p>

        <div className="flex flex-col sm:flex-row gap-12 items-start mt-6">
          <div className="flex-1 space-y-4">
            <p className="text-text leading-relaxed">{t('p1')}</p>
            <p className="text-muted leading-relaxed">{t('p2')}</p>

            <div className="pt-4 border-t border-border space-y-1">
              <p className="text-sm text-muted">{t('university')}</p>
              <p className="text-sm text-muted">{t('year')}</p>
            </div>
          </div>

          {/* Small photo placeholder — replace src with actual image */}
          <div className="flex-shrink-0 flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-full border-2 border-border overflow-hidden bg-surface">
              {/* <Image src="/images/fran.jpg" alt="Fran" width={96} height={96} className="object-cover" /> */}
              <div className="w-full h-full flex items-center justify-center text-2xl text-muted">
                F
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
