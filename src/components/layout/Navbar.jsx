import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import LanguageSwitcher from '../ui/LanguageSwitcher';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const { t, isRTL } = useLanguage();

    const navLinks = [
        { name: t.nav.home, href: '#hero', id: 'hero', icon: 'fas fa-home' },
        { name: t.nav.about, href: '#about', id: 'about', icon: 'fas fa-user' },
        { name: t.nav.skills, href: '#skills', id: 'skills', icon: 'fas fa-tools' },
        { name: t.nav.projects, href: '#projects', id: 'projects', icon: 'fas fa-project-diagram' },
        { name: t.nav.certifications, href: '#certifications', id: 'certifications', icon: 'fas fa-certificate' },
    ];

    const handleNavClick = (id) => {
        setActiveSection(id);
        if (isMenuOpen) toggleMenu();
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY % 2 === 0) { // Throttled check
                setIsScrolled(window.scrollY > 50);
                
                // Fallback for Home if scrolled to Top
                if (window.scrollY < 100) {
                    setActiveSection('hero');
                }
            }
        };

        const observerOptions = {
            threshold: [0.3], // Single threshold for better performance
            rootMargin: '-15% 0px -65% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => observer.observe(section));

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (!isMenuOpen) {
            document.body.classList.add('menu-open');
            document.body.style.overflow = 'hidden';
        } else {
            document.body.classList.remove('menu-open');
            document.body.style.overflow = 'auto';
        }
    };

    return (
        <>
            <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-700 ${isScrolled ? 'pt-4' : 'pt-8'}`}>
                <div className={`mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled ? 'max-w-[1240px] px-8' : 'page-container px-4'}`}>
                    <nav className={`flex items-center justify-between px-6 py-2.5 rounded-full border transition-all duration-700 ${isScrolled ? 'bg-[rgba(244,239,230,0.94)] border-[rgba(33,29,25,0.14)] backdrop-blur-xl shadow-[0_12px_32px_rgba(33,29,25,0.12)]' : 'bg-transparent border-transparent'}`}>
                        {/* Logo */}
                        <a href="#" className="logo flex items-center gap-2 group shrink-0" onClick={() => handleNavClick('hero')}>
                            <span dir="ltr" className={`font-black tracking-tighter text-[var(--clr-ink)] transition-all duration-500 ${isScrolled ? 'text-xl' : 'text-2xl'}`}>
                                <span className="text-[var(--clr-accent)]">&lt;</span>A<span className="hidden md:inline">HMED</span><span className="text-[var(--clr-accent)]">/</span>H<span className="hidden md:inline">AMED</span><span className="text-[var(--clr-accent)]">&gt;</span>
                            </span>
                        </a>

                        {/* Navigation Links */}
                        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
                            {navLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a 
                                        href={link.href} 
                                        onClick={() => handleNavClick(link.id)}
                                        className={`flex items-center gap-2.5 px-4 py-2 rounded-full font-black transition-all duration-300 ${isRTL ? 'text-xs' : 'text-[11px] uppercase tracking-[0.12em]'} ${activeSection === link.id ? 'bg-[var(--clr-accent)] text-white shadow-[0_8px_20px_rgba(33,29,25,0.14)]' : 'text-[#6f655b] hover:text-[var(--clr-ink)] hover:bg-[rgba(33,29,25,0.06)]'}`}
                                    >
                                        <i className={`${link.icon} ${activeSection === link.id ? 'opacity-100 scale-110' : 'opacity-70'}`}></i>
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                            <a href="https://drive.google.com/file/d/1ggVtPGgkRmijiQto141_aOWbL9u7JgX7/view?usp=sharing" target="_blank" rel="noopener noreferrer" className={`hidden xl:flex items-center gap-2 px-4 py-2.5 font-black rounded-full border border-[var(--clr-accent)] text-[var(--clr-accent)] hover:bg-[var(--clr-accent)] hover:text-white transition-all ${isRTL ? 'text-xs' : 'text-[11px] uppercase tracking-widest'}`}>
                                <i className="fas fa-file-download text-xs"></i>
                                <span>{t.hero.downloadCv}</span>
                            </a>
                            <LanguageSwitcher />

                            <button 
                                onClick={toggleMenu}
                                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none z-[1001] bg-[rgba(33,29,25,0.05)] rounded-full hover:bg-[rgba(33,29,25,0.10)] transition-all"
                                aria-label={t.nav.toggleMenu}
                            >
                                <span className={`w-5 h-0.5 bg-[var(--clr-ink)] transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                                <span className={`w-5 h-0.5 bg-[var(--clr-ink)] transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                                <span className={`w-5 h-0.5 bg-[var(--clr-ink)] transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                            </button>
                            
                            <a 
                                href="#contact" 
                                onClick={() => handleNavClick('contact')}
                                className={`hidden md:flex items-center gap-2.5 px-4 md:px-6 py-2.5 font-black rounded-full transition-all duration-500 ${isRTL ? 'text-xs' : 'text-[11px] uppercase tracking-widest'} ${activeSection === 'contact' ? 'bg-[var(--clr-ink)] text-[#f4efe6] ring-2 ring-[var(--clr-ink)]' : 'bg-[var(--clr-accent)] text-white'}`}
                            >
                                <i className="fas fa-paper-plane text-xs"></i>
                                <span className="hidden md:inline">{t.nav.contact}</span>
                            </a>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 z-[999] bg-[#211d19]/98 backdrop-blur-xl transition-all duration-700 lg:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                <div className="mobile-menu-content h-full flex flex-col justify-between p-12 py-32 relative z-10">
                    <ul className="flex flex-col gap-6">
                        {[...navLinks, { name: t.nav.contact, href: '#contact', id: 'contact', icon: 'fas fa-paper-plane' }].map((link, idx) => (
                            <li key={idx}>
                                <a 
                                    href={link.href}
                                    onClick={() => handleNavClick(link.id)}
                                    className={`flex items-center gap-5 text-3xl font-black transition-all duration-500 ${isRTL ? '' : 'uppercase tracking-tighter'} ${activeSection === link.id ? 'text-[#c97852]' : 'text-[#f4efe6]'}`}
                                >
                                    <i className={`${link.icon} text-2xl opacity-70`}></i>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    
                    <a href="https://drive.google.com/file/d/1ggVtPGgkRmijiQto141_aOWbL9u7JgX7/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-2xl font-black text-[#f4efe6] hover:text-[#c97852] transition-all">
                        <i className="fas fa-file-download text-xl opacity-70"></i>
                        {t.hero.downloadCv}
                    </a>
                    <div className="mobile-menu-footer border-t border-[rgba(244,239,230,0.16)] pt-12">
                        <p className={`text-[#c9beb0] font-black mb-6 ${isRTL ? 'text-xs' : 'uppercase text-[10px] tracking-[0.2em]'}`}>{t.nav.letsConnect}</p>
                        <div className="flex gap-8">
                            <a href="https://github.com/ahmed1707hamed-tech" target="_blank" rel="noreferrer" className="text-3xl text-[#f4efe6] hover:text-[#c97852] transition-all"><i className="fab fa-github"></i></a>
                            <a href="https://www.linkedin.com/in/ahmed-hamed-340570364" target="_blank" rel="noreferrer" className="text-3xl text-[#f4efe6] hover:text-[#c97852] transition-all"><i className="fab fa-linkedin"></i></a>
                            <a href="https://t.me/Eng_Ahmed_7amed" target="_blank" rel="noreferrer" className="text-3xl text-[#f4efe6] hover:text-[#c97852] transition-all"><i className="fab fa-telegram"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
