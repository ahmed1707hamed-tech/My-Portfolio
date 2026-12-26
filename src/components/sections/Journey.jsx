
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const ExperienceCard = ({ experience, index, isRTL }) => (
    <article
        className={`experience-card card p-6 sm:p-8 border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] rounded-3xl group relative overflow-hidden h-full ${
            index % 2 === 0
                ? 'experience-reveal-left'
                : 'experience-reveal-right'
        }`}
    >
        <div className={`absolute top-0 end-0 w-36 h-36 bg-[var(--clr-accent)] opacity-[0.03] rounded-full -translate-y-1/2 ${isRTL ? '-translate-x-1/2' : 'translate-x-1/2'} group-hover:opacity-10 transition-opacity`} />

        <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                    <span className="text-[var(--clr-accent)] font-mono font-bold text-xs uppercase tracking-widest">
                        {experience.role}
                    </span>

                    <h3 dir="ltr" className={`text-2xl sm:text-3xl font-black mt-2 group-hover:text-white transition-colors ${isRTL ? 'text-right' : 'text-left'}`}>
                        {experience.company}
                    </h3>
                </div>

                {experience.current && (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        {experience.status}
                    </span>
                )}
            </div>

            <p className="text-sm text-[var(--clr-text-dim)] mb-6">
                {experience.period}
            </p>

            <p className="text-sm leading-relaxed text-[var(--clr-text-dim)] mb-6">
                {experience.description}
            </p>

            <ul className="space-y-3 mb-8">
                {experience.responsibilities.map((item, itemIndex) => (
                    <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--clr-text-dim)]"
                    >
                        <span className="text-[var(--clr-accent)] mt-1 shrink-0">
                            {isRTL ? '◃' : '▹'}
                        </span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>

            <div className="flex flex-wrap gap-2">
                {experience.tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--clr-text-dim)] group-hover:border-[rgba(0,210,255,0.2)] transition-all"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    </article>
);

const Journey = () => {
    const sectionRef = useRef(null);
    const rowRef = useRef(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);
    const { t, isRTL } = useLanguage();
    const experiences = t.experience.items;
    const journeyPhases = t.journey.phases;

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

    const scrollJourney = (direction) => {
        const row = rowRef.current;
        if (!row) return;
        const card = row.querySelector('.journey-card');
        const step = card ? card.offsetWidth + 16 : row.clientWidth * 0.8;
        // direction: 1 = next phase, -1 = previous phase.
        // In RTL the row scrolls toward negative scrollLeft.
        const sign = (isRTL ? -1 : 1) * direction;
        row.scrollBy({ left: sign * step, behavior: 'smooth' });
    };

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        const items = element.querySelectorAll(
            '.journey-card, .experience-card'
        );

        items.forEach((item) => observer.observe(item));

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <>
            {/* PROFESSIONAL EXPERIENCE */}
            <section
                id="experience"
                className="section bg-transparent"
            >
                <div className="container mx-auto px-4 sm:px-8">
                    <div className="section-header animate-up text-center mb-16">
                        <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                            {t.experience.subtitle}
                        </span>

                        <h2 className="section-title text-2xl sm:text-3xl md:text-5xl font-black mb-4">
                            {t.experience.title}
                        </h2>

                        <p className="text-[var(--clr-text-dim)] max-w-2xl mx-auto">
                            {t.experience.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
                        {experiences.map((experience, index) => (
                            <ExperienceCard
                                key={experience.id}
                                experience={experience}
                                index={index}
                                isRTL={isRTL}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* EDUCATION */}
            <section
                id="education"
                className="section bg-transparent"
            >
                <div className="container mx-auto px-4 sm:px-8">
                    <div className="section-header animate-up text-center mb-16">
                        <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                            {t.education.subtitle}
                        </span>

                        <h2 className="section-title text-2xl sm:text-3xl md:text-5xl font-black mb-4">
                            {t.education.title}
                        </h2>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <article className="experience-card card p-6 sm:p-8 border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] rounded-3xl group relative overflow-hidden">
                            <div className="relative flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <span className="text-[var(--clr-accent)] font-mono font-bold text-xs uppercase tracking-widest">
                                        {t.education.university}
                                    </span>

                                    <h3 className="text-2xl sm:text-3xl font-black mt-2 group-hover:text-white transition-colors">
                                        {t.education.degree}
                                    </h3>
                                </div>

                                <span className="text-sm text-[var(--clr-text-dim)]">
                                    {t.education.year}
                                </span>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* DEVOPS JOURNEY — compact horizontal roadmap */}
            <section
                id="journey"
                className="section bg-transparent"
                ref={sectionRef}
            >
                <div className="container mx-auto px-4 sm:px-8">
                    <div className="section-header animate-up text-center mb-10">
                        <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                            {t.journey.subtitle}
                        </span>
                        <h2 className="section-title text-2xl sm:text-3xl md:text-5xl font-black mb-4">
                            {t.journey.title}
                        </h2>
                        <p className="text-[var(--clr-text-dim)] max-w-xl mx-auto">
                            {t.journey.description}
                        </p>
                    </div>

                    <div className="journey-roadmap relative max-w-6xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
                        <div className="journey-track" aria-hidden="true" />
                        <ol className="journey-row" ref={rowRef} onScroll={updateArrows}>
                            {journeyPhases.map((phase, idx) => (
                                <li key={phase.phase} className="journey-card card border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] rounded-3xl group relative overflow-hidden" style={{ transitionDelay: `${idx * 70}ms` }}>
                                    <span className="journey-node" aria-hidden="true">{phase.phase}</span>
                                    <span className="text-[var(--clr-accent)] font-black text-[10px] uppercase tracking-[0.2em] mb-2 block">
                                        {t.journey.phaseLabel} {phase.phase}
                                    </span>
                                    <h3 className="text-lg font-black mb-2 group-hover:text-white transition-colors leading-snug">
                                        {phase.title}
                                    </h3>
                                    <p className="text-[13px] text-[var(--clr-text-dim)] leading-relaxed mb-4">
                                        {phase.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 mt-auto">
                                        {phase.tags.map((tag) => (
                                            <span key={tag} className="px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[var(--clr-text-dim)] group-hover:border-[rgba(0,210,255,0.2)] group-hover:text-white transition-all">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="journey-arrows">
                            <button
                                type="button"
                                className="journey-arrow"
                                onClick={() => scrollJourney(-1)}
                                disabled={!canPrev}
                                aria-label={isRTL ? 'المرحلة السابقة' : 'Previous phase'}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}>
                                    <path d="m15 18-6-6 6-6" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                className="journey-arrow"
                                onClick={() => scrollJourney(1)}
                                disabled={!canNext}
                                aria-label={isRTL ? 'المرحلة التالية' : 'Next phase'}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}>
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <style>
                {`
                    .experience-card,
                    .journey-card {
                        opacity: 0;
                        transform: translateY(20px);
                        transition:
                            opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                            transform 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                            border-color 0.3s ease,
                            box-shadow 0.3s ease;
                    }

                    @media (min-width: 768px) {
                        .experience-reveal-left { transform: translateX(-35px); }
                        .experience-reveal-right { transform: translateX(35px); }
                    }

                    .experience-card.animate-in,
                    .journey-card.animate-in {
                        opacity: 1;
                        transform: translate(0, 0);
                    }

                    /* Horizontal roadmap */
                    .journey-track {
                        position: absolute;
                        top: 22px;
                        inset-inline: 4%;
                        height: 2px;
                        background: linear-gradient(90deg, var(--clr-accent), var(--clr-accent-2));
                        opacity: 0.45;
                        box-shadow: 0 0 12px rgba(0, 210, 255, 0.35);
                    }
                    .journey-row {
                        position: relative;
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 1.25rem;
                        list-style: none;
                        margin: 0;
                        padding: 0;
                    }
                    .journey-card {
                        display: flex;
                        flex-direction: column;
                        padding: 3.4rem 1.25rem 1.25rem;
                        min-height: 100%;
                        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    }
                    .journey-node {
                        position: absolute;
                        top: 0;
                        inset-inline-start: 1.25rem;
                        width: 44px;
                        height: 44px;
                        border-radius: 9999px;
                        display: grid;
                        place-items: center;
                        font-family: monospace;
                        font-weight: 900;
                        font-size: 13px;
                        color: #04121a;
                        background: linear-gradient(135deg, var(--clr-accent), var(--clr-accent-2));
                        box-shadow: 0 0 18px rgba(0, 210, 255, 0.45);
                        border: 3px solid var(--clr-bg, #0b0d12);
                    }
                    .journey-card:hover {
                        border-color: var(--clr-accent);
                        box-shadow: 0 20px 50px rgba(0, 210, 255, 0.1);
                    }

                    /* Mobile arrows (hidden on desktop) */
                    .journey-arrows { display: none; }

                    /* Mobile: swipeable horizontal row, no long vertical timeline */
                    @media (max-width: 767px) {
                        .journey-arrows {
                            display: flex;
                            justify-content: center;
                            gap: 1rem;
                            margin-top: 0.5rem;
                        }
                        .journey-arrow {
                            width: 48px;
                            height: 48px;
                            border-radius: 9999px;
                            display: grid;
                            place-items: center;
                            color: var(--clr-accent);
                            background: var(--clr-card-bg);
                            border: 1px solid var(--clr-card-border);
                            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
                            cursor: pointer;
                            transition: opacity 0.25s ease, border-color 0.25s ease, transform 0.15s ease;
                            -webkit-tap-highlight-color: transparent;
                        }
                        .journey-arrow:active:not(:disabled) { transform: scale(0.92); }
                        .journey-arrow:not(:disabled) { border-color: rgba(0, 210, 255, 0.45); }
                        .journey-arrow:disabled {
                            opacity: 0.3;
                            cursor: default;
                        }
                        .journey-track { inset-inline: 0; }
                        .journey-row {
                            display: flex;
                            overflow-x: auto;
                            scroll-snap-type: x mandatory;
                            -webkit-overflow-scrolling: touch;
                            gap: 1rem;
                            padding-bottom: 0.75rem;
                            scrollbar-width: none;
                        }
                        .journey-row::-webkit-scrollbar { display: none; }
                        .journey-card {
                            flex: 0 0 78%;
                            scroll-snap-align: start;
                        }
                    }

                    .experience-card:hover {
                        border-color: var(--clr-accent);
                        box-shadow: 0 20px 50px rgba(0, 210, 255, 0.1);
                        transform: translateY(-5px);
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .experience-card,
                        .journey-card {
                            opacity: 1;
                            transform: none;
                            transition: none;
                        }
                    }
                `}
            </style>
        </>
    );
};

export default Journey;
