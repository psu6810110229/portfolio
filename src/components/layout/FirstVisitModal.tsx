'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function FirstVisitModal() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState<'theme' | 'lang'>('theme');
  const [chosenTheme, setChosenTheme] = useState<'light' | 'dark'>('dark');
  const { setTheme } = useTheme();
  const router = useRouter();
  const t = useTranslations('welcome');

  useEffect(() => {
    const visited = localStorage.getItem('fran-visited');
    if (!visited) setShow(true);
  }, []);

  const handleTheme = (value: 'light' | 'dark') => {
    setChosenTheme(value);
    setTheme(value);
    setStep('lang');
  };

  const handleLang = (locale: 'th' | 'en') => {
    localStorage.setItem('fran-visited', '1');
    setShow(false);
    router.push(`/${locale}`);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-sm mx-4 shadow-2xl">
        <p className="text-xs text-muted uppercase tracking-widest mb-1">
          {t('title')}
        </p>

        {step === 'theme' && (
          <>
            <h2 className="text-xl font-semibold text-text mb-6">
              {t('subtitle')}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleTheme('light')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-brand transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-border flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5733D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                  </svg>
                </div>
                <span className="text-sm text-text">{t('light')}</span>
              </button>
              <button
                onClick={() => handleTheme('dark')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-brand transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#131110] border border-[#2C2520] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5733D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                </div>
                <span className="text-sm text-text">{t('dark')}</span>
              </button>
            </div>
          </>
        )}

        {step === 'lang' && (
          <>
            <h2 className="text-xl font-semibold text-text mb-6">
              {t('langTitle')}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleLang('th')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-brand transition-colors"
              >
                <span className="text-2xl">🇹🇭</span>
                <span className="text-sm text-text">ภาษาไทย</span>
              </button>
              <button
                onClick={() => handleLang('en')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-brand transition-colors"
              >
                <span className="text-2xl">🇬🇧</span>
                <span className="text-sm text-text">English</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
