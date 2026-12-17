'use client';

import { usePreferences } from '@/components/PreferencesProvider';

export default function LanguageToggle() {
  const { locale, setLocale, t } = usePreferences();
  const nextLocale = locale === 'en' ? 'ur' : 'en';
  const label =
    nextLocale === 'ur'
      ? t.language.switchToUrdu
      : t.language.switchToEnglish;

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={label}
      title={label}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-teal/30 px-2 font-mono text-[0.65rem] tracking-wider text-ice transition-colors hover:border-apricot hover:text-apricot"
    >
      {locale === 'en' ? 'اردو' : 'EN'}
    </button>
  );
}
