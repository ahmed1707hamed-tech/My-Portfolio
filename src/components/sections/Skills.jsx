import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const Skills = () => {
    const { t } = useLanguage();
    const skillCards = t.skills.skillCards;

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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCards.map((card, idx) => (
                        <div
                            key={idx}
                            className="skill-card card border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] backdrop-blur-md p-6 rounded-xl hover:border-[var(--clr-accent)] transition-all duration-300"
                        >
                            <div className="skill-card-header flex items-center gap-4 mb-5">
                                <div className="skill-card-icon w-12 h-12 flex items-center justify-center bg-[rgba(0,210,255,0.1)] rounded-lg text-2xl text-[var(--clr-accent)]">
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
            </div>
        </section>
    );
};

export default Skills;
