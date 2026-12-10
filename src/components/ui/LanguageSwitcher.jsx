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
        className={`inline-flex items-center gap-2 rounded-xl border border-[#1e293b] bg-[#131b2c]/90 px-3.5 py-2 text-xs font-bold text-white transition-all duration-300 hover:border-[#14f195] hover:text-[#14f195] cursor-pointer ${className}`.trim()}
      >
        <i className="fas fa-globe text-[#14f195] text-xs" aria-hidden="true"></i>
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
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[rgba(0,210,255,0.3)] bg-[rgba(0,210,255,0.08)] text-white hover:bg-[var(--clr-accent)] hover:text-black hover:border-[var(--clr-accent)] text-xs font-bold transition-all duration-300 cursor-pointer shrink-0 ${className}`.trim()}
    >
      <i className="fas fa-globe text-xs text-current opacity-85" aria-hidden="true"></i>
      <span>{t.common.switchLanguageLabel}</span>
    </button>
  );
};

export default LanguageSwitcher;
