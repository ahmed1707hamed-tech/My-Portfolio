import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const LanguageSwitcher = ({ className = '', variant = 'navbar' }) => {
  const { language, toggleLanguage, t } = useLanguage();

  if (variant === 'auth' || variant === 'admin') {
    return (
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={t.common.switchLanguageAria}
        className={`inline-flex items-center gap-2 rounded-xl border border-[var(--clr-card-border)] bg-[var(--clr-off-white)] px-3.5 py-2 text-xs font-bold text-[var(--clr-ink)] transition-all duration-300 hover:border-[var(--clr-accent)] hover:text-[var(--clr-accent)] cursor-pointer ${className}`.trim()}
      >
        <i className="fas fa-globe text-[var(--clr-accent)] text-xs" aria-hidden="true"></i>
        <span>{t.common.switchLanguageLabel}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.common.switchLanguageAria}
      data-testid="language-switcher"
      data-lang={language}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[rgba(169,81,50,0.32)] bg-[var(--clr-accent-soft)] text-[var(--clr-ink)] hover:bg-[var(--clr-accent)] hover:text-white hover:border-[var(--clr-accent)] text-xs font-bold transition-all duration-300 cursor-pointer shrink-0 ${className}`.trim()}
    >
      <i className="fas fa-globe text-xs text-current opacity-85" aria-hidden="true"></i>
      <span>{t.common.switchLanguageLabel}</span>
    </button>
  );
};

export default LanguageSwitcher;
