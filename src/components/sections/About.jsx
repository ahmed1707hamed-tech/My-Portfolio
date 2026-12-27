import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const About = () => {
    const { t } = useLanguage();
    const terminalItems = t.about.terminalItems;

    return (
        <section id="about" className="section">
            <div className="container mx-auto px-8">
                <div className="section-header mb-16 animate-up text-start">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">{t.about.subtitle}</span>
                    <h2 className="section-title text-4xl md:text-5xl font-black">{t.about.title}</h2>
                </div>
                
                <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-stretch">
                    <div className="about-image order-2 md:order-1 h-full">
                        <div dir="ltr" className="modern-terminal terminal-mini animate-up group h-full flex flex-col text-left">
                            <div className="terminal-header bg-[var(--clr-terminal-header)] p-4 flex items-center gap-4 border-b border-[var(--clr-card-border)] shrink-0">
                                <div className="terminal-controls flex gap-2">
                                    <span className="dot red w-3.5 h-3.5 rounded-full bg-[#a33b2e]"></span>
                                    <span className="dot yellow w-3.5 h-3.5 rounded-full bg-[#c49a4a]"></span>
                                    <span className="dot green w-3.5 h-3.5 rounded-full bg-[#5f7355]"></span>
                                </div>
                                <span className="terminal-title font-mono text-xs text-[var(--clr-text-dim)] uppercase tracking-wider">{t.about.terminalTitle}</span>
                            </div>
                            <div className="terminal-body bg-[var(--clr-terminal-bg)] p-6 md:p-8 flex-grow flex items-center overflow-x-hidden">
                                <ul className="terminal-list space-y-4 font-mono text-xs md:text-base w-full">
                                    {terminalItems.map((item, idx) => (
                                        <li key={idx} className="flex gap-3 items-start">
                                            <span className="term-key text-[var(--clr-accent)] shrink-0">{item.key}:</span>
                                            <span className="term-value text-[var(--clr-text)] break-words">{item.value}</span>
                                        </li>
                                    ))}
                                    <li className="pt-2">
                                        <span className="text-[var(--clr-accent)] animate-pulse">_</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
 
                    <div className="about-text order-1 md:order-2 flex flex-col justify-center gap-6 text-start">
                        <p className="lead text-2xl font-bold text-[var(--clr-text)] border-s-4 border-[var(--clr-accent)] ps-6 py-2 bg-[var(--clr-accent-soft)]">{t.about.lead}</p>
                        <p className="text-[var(--clr-text-dim)] leading-relaxed text-lg">
                            {t.about.paragraph1Prefix}
                            <strong className="text-[#5a3421]">{t.about.paragraph1Strong}</strong>
                            {t.about.paragraph1Suffix}
                        </p>
                        <p className="text-[var(--clr-text-dim)] leading-relaxed text-lg">
                            {t.about.paragraph2Prefix}
                            <span className="text-[var(--clr-accent)] italic">{t.about.paragraph2Accent}</span>
                            {t.about.paragraph2Suffix}
                        </p>
                        
                        <div className="about-badges flex flex-wrap gap-4 mt-6">
                            {t.about.badges.map((badge, idx) => (
                                <div key={idx} className="badge flex items-center gap-3 px-5 py-3 rounded-xl bg-[rgba(244,239,230,0.05)] border border-[rgba(201,120,82,0.28)] text-sm font-bold hover:border-[var(--clr-accent)] hover:bg-[var(--clr-accent-soft)] transition-all duration-300">
                                    <i className={`${badge.icon} text-[var(--clr-accent)] text-lg`}></i> {badge.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .modern-terminal {
                    border-radius: 16px;
                    overflow: hidden;
                    border: 1px solid var(--clr-card-border);
                    box-shadow: 0 18px 40px rgba(0,0,0,0.28);
                    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .modern-terminal:hover {
                    border-color: var(--clr-accent);
                    transform: translateY(-10px) scale(1.02);
                    box-shadow: 0 22px 44px rgba(0,0,0,0.32);
                }
                .terminal-body {
                    position: relative;
                }
            ` }} />
        </section>
    );
};

export default About;
