import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const Skills = () => {
    const { t, isRTL } = useLanguage();
    const skillCards = t.skills.skillCards;
    const rowRef = useRef(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateArrows = useCallback(() => {
        const row = rowRef.current;
        if (!row) return;
        const max = row.scrollWidth - row.clientWidth;
        const pos = Math.abs(row.scrollLeft);
        setCanPrev(pos > 4);
        setCanNext(pos < max - 4);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener('resize', updateArrows);
        return () => window.removeEventListener('resize', updateArrows);
    }, [updateArrows, isRTL]);

    const scrollSkills = (direction) => {
        const row = rowRef.current;
        if (!row) return;
        const card = row.querySelector('.skill-card');
        const step = card ? card.offsetWidth + 16 : row.clientWidth * 0.82;
        // direction: 1 = next card, -1 = previous card.
        // In RTL the row scrolls toward negative scrollLeft.
        const sign = (isRTL ? -1 : 1) * direction;
        row.scrollBy({ left: sign * step, behavior: 'smooth' });
    };

    return (
        <section id="skills" className="section">
            <div className="container mx-auto px-8">
                <div className="section-header animate-up text-center mb-16">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                        {t.skills.subtitle}
                    </span>
                    <h2 className="section-title text-4xl md:text-5xl font-black mb-4">
                        {t.skills.title}
                    </h2>
                    <p className="section-desc text-[var(--clr-text-dim)] max-w-2xl mx-auto">
                        {t.skills.description}
                    </p>
                </div>

                <div dir={isRTL ? 'rtl' : 'ltr'}>
                    <div
                        ref={rowRef}
                        onScroll={updateArrows}
                        className="skills-row grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {skillCards.map((card, idx) => (
                            <div
                                key={idx}
                                className="skill-card card border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] p-6 rounded-xl hover:border-[var(--clr-accent)] transition-all duration-300"
                            >
                                <div className="skill-card-header flex items-center gap-4 mb-5">
                                    <div className="skill-card-icon w-12 h-12 flex items-center justify-center bg-[var(--clr-accent-soft)] rounded-lg text-2xl text-[var(--clr-accent)]">
                                        <i className={card.icon}></i>
                                    </div>
                                    <div>
                                        <h3 className="skill-card-title text-lg font-bold">{card.title}</h3>
                                        <p className="skill-card-subtitle text-xs text-[var(--clr-text-dim)] uppercase tracking-wider">
                                            {card.count}
                                        </p>
                                    </div>
                                </div>
                                <ul className="flex flex-wrap gap-2">
                                    {card.metrics.map((m, midx) => (
                                        <li
                                            key={midx}
                                            className="text-sm text-[var(--clr-text-dim)] border border-[var(--clr-card-border)] rounded-full px-3 py-1"
                                        >
                                            {m.label}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="swipe-hint">{t.common.swipeHint}</p>
        <div className="skills-arrows">
                        <button
                            type="button"
                            className="skills-arrow"
                            onClick={() => scrollSkills(-1)}
                            disabled={!canPrev}
                            aria-label={isRTL ? 'المهارات السابقة' : 'Previous skills'}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}>
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="skills-arrow"
                            onClick={() => scrollSkills(1)}
                            disabled={!canNext}
                            aria-label={isRTL ? 'المهارات التالية' : 'Next skills'}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}>
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <style>
                {`
                    /* Mobile arrows (hidden on desktop) */
                    .skills-arrows { display: none; }

                    /* Mobile: swipeable horizontal row, like Journey */
                    @media (max-width: 767px) {
                        .skills-row {
                            display: flex;
                            overflow-x: auto;
                            scroll-snap-type: x mandatory;
                            -webkit-overflow-scrolling: touch;
                            gap: 1rem;
                            padding-bottom: 0.75rem;
                            scrollbar-width: none;
                        }
                        .skills-row::-webkit-scrollbar { display: none; }
                        .skills-row .skill-card {
                            flex: 0 0 82%;
                            scroll-snap-align: start;
                        }
                        .skills-arrows {
                            display: flex;
                            justify-content: center;
                            gap: 1rem;
                            margin-top: 0.5rem;
                        }
                        .skills-arrow {
                            width: 48px;
                            height: 48px;
                            border-radius: 9999px;
                            display: grid;
                            place-items: center;
                            color: var(--clr-accent);
                            background: var(--clr-card-bg);
                            border: 1px solid var(--clr-card-border);
                            box-shadow: 0 8px 20px rgba(33, 29, 25, 0.12);
                            cursor: pointer;
                            transition: opacity 0.25s ease, border-color 0.25s ease, transform 0.15s ease;
                            -webkit-tap-highlight-color: transparent;
                        }
                        .skills-arrow:active:not(:disabled) { transform: scale(0.92); }
                        .skills-arrow:not(:disabled) { border-color: rgba(169, 81, 50, 0.45); }
                        .skills-arrow:disabled {
                            opacity: 0.3;
                            cursor: default;
                        }
                    }
                `}
            </style>
        </section>
    );
};

export default Skills;
