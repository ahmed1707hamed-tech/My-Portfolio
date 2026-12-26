import React, { useCallback, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import {
    PORTFOLIO_CERTIFICATES,
    getCertificateOpenUrl,
    formatBookCounter,
} from '../../utils/certificateHelpers';

const Certifications = () => {
    const { t, isRTL } = useLanguage();
    const certs = PORTFOLIO_CERTIFICATES;
    const totalPages = certs.length + 1;
    const [page, setPage] = useState(0);
    const touchX = useRef(null);

    const goNext = useCallback(() => setPage((p) => Math.min(p + 1, totalPages - 1)), [totalPages]);
    const goPrev = useCallback(() => setPage((p) => Math.max(p - 1, 0)), []);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') { if (isRTL) goPrev(); else goNext(); }
        if (e.key === 'ArrowLeft') { if (isRTL) goNext(); else goPrev(); }
    };
    const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) < 40) return;
        if ((dx < 0) !== isRTL) goNext(); else goPrev();
    };

    const renderCover = () => (
        <div className="cert-book-page-inner cert-book-cover">
            <div className="cert-book-cover-frame">
                <i className="fas fa-award cert-book-cover-icon"></i>
                <h3 className="text-3xl md:text-4xl font-black mb-3">{t.certifications.title}</h3>
                <p dir="ltr" className="font-mono text-[var(--clr-accent)] tracking-widest uppercase text-sm mb-6">Ahmed Hamed</p>
                <p className="text-[var(--clr-text-dim)] text-sm">{t.certifications.flipHint}</p>
            </div>
        </div>
    );

    const renderCert = (cert) => (
        <div className="cert-book-page-inner">
            <div className="cert-book-imgwrap">
                <img src={cert.image} alt={cert.title} loading="lazy" draggable="false" />
                <span className="cert-badge">{t.certifications.verifyBadge}</span>
            </div>
            <div className="cert-book-info">
                <h3 dir="ltr" className="text-xl md:text-2xl font-bold mb-1">{cert.title}</h3>
                <p dir="ltr" className="text-sm text-[var(--clr-text-dim)] mb-4">{cert.issuer}</p>
                <a href={getCertificateOpenUrl(cert)} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--clr-accent)] font-bold text-sm underline decoration-2 underline-offset-4">
                    {t.certifications.viewCertificate}
                    <i className="fas fa-external-link-alt"></i>
                </a>
            </div>
        </div>
    );

    return (
        <section id="certifications" className="section">
            <div className="container mx-auto px-5 sm:px-8">
                <div className="section-header animate-up text-center mb-12">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                        {t.certifications.subtitle}
                    </span>
                    <h2 className="section-title text-4xl md:text-5xl font-black mb-4">{t.certifications.title}</h2>
                </div>

                <div className="cert-book-wrap">
                    <button type="button" onClick={goPrev} disabled={page === 0}
                        className="cert-book-btn" aria-label={t.certifications.prevAria}>
                        <i className={`fas fa-chevron-${isRTL ? 'right' : 'left'}`}></i>
                    </button>

                    <div className="cert-book" dir="ltr" tabIndex={0} role="group"
                        aria-label={t.certifications.title}
                        onKeyDown={onKeyDown} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                        {Array.from({ length: totalPages }).map((_, i) => {
                            const flipped = i < page;
                            return (
                                <div key={i}
                                    className={`cert-book-page ${flipped ? 'is-flipped' : ''}`}
                                    style={{ zIndex: flipped ? i : totalPages - i }}
                                    aria-hidden={i !== page}>
                                    <div className="cert-book-face cert-book-front">
                                        {i === 0 ? renderCover() : renderCert(certs[i - 1])}
                                    </div>
                                    <div className="cert-book-face cert-book-back">
                                        <i className="fas fa-award"></i>
                                    </div>
                                </div>
                            );
                        })}
                        <div className="cert-book-spine"></div>
                    </div>

                    <button type="button" onClick={goNext} disabled={page === totalPages - 1}
                        className="cert-book-btn" aria-label={t.certifications.nextAria}>
                        <i className={`fas fa-chevron-${isRTL ? 'left' : 'right'}`}></i>
                    </button>
                </div>

                <div className="flex flex-col items-center gap-3 mt-6">
                    <div className="flex gap-2">
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button key={i} type="button" onClick={() => setPage(i)}
                                aria-label={`${i + 1}`}
                                className={`cert-book-dot ${i === page ? 'is-active' : ''}`} />
                        ))}
                    </div>
                    <span dir="ltr" className="font-mono text-sm text-[var(--clr-text-dim)]">
                        {formatBookCounter(page, totalPages)}
                    </span>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .cert-book-wrap{display:flex;align-items:center;justify-content:center;gap:14px;max-width:820px;margin:0 auto}
                .cert-book{position:relative;flex:1;min-width:0;height:min(560px,132vw);perspective:1800px;outline:none;filter:drop-shadow(0 24px 40px rgba(0,0,0,.45))}
                .cert-book:focus-visible{outline:2px solid var(--clr-accent);outline-offset:6px;border-radius:12px}
                .cert-book-spine{position:absolute;top:0;bottom:0;left:0;width:14px;z-index:50;background:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,210,255,.18) 55%,transparent);border-radius:12px 0 0 12px;pointer-events:none}
                .cert-book-page{position:absolute;inset:0;transform-origin:left center;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.3,.7,.3,1)}
                .cert-book-page.is-flipped{transform:rotateY(-180deg)}
                .cert-book-face{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:6px 14px 14px 6px;border:1px solid var(--clr-card-border);background:linear-gradient(135deg,#0d1526,#0a0c10 60%)}
                .cert-book-back{transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;color:rgba(0,210,255,.16);font-size:90px;background:radial-gradient(circle at 30% 30%,rgba(0,210,255,.10),transparent 60%),linear-gradient(225deg,#0d1526,#0a0c10 60%)}
                .cert-book-page-inner{height:100%;display:flex;flex-direction:column;padding:22px 22px 22px 34px;box-sizing:border-box}
                .cert-book-cover{align-items:center;justify-content:center;text-align:center}
                .cert-book-cover-frame{border:1px solid rgba(0,210,255,.35);border-radius:12px;padding:44px 30px;width:100%;box-sizing:border-box;background:radial-gradient(circle at 50% 0%,rgba(0,210,255,.12),transparent 65%)}
                .cert-book-cover-icon{font-size:54px;color:var(--clr-accent);margin-bottom:20px}
                .cert-book-imgwrap{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.04);border-radius:10px;overflow:hidden}
                .cert-book-imgwrap img{max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
                .cert-badge{position:absolute;top:12px;right:12px;padding:4px 12px;background:var(--clr-accent);color:#000;font-size:10px;font-weight:900;text-transform:uppercase;border-radius:999px}
                .cert-book-info{padding-top:18px;text-align:left}
                .cert-book-btn{flex:none;width:44px;height:44px;border-radius:999px;background:var(--clr-card-bg);border:1px solid var(--clr-card-border);color:var(--clr-accent);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .3s ease;box-shadow:0 0 15px rgba(0,210,255,.08)}
                .cert-book-btn:hover:not(:disabled){background:var(--clr-accent);color:#000;box-shadow:0 0 20px rgba(0,210,255,.35)}
                .cert-book-btn:disabled{opacity:.3;cursor:not-allowed}
                .cert-book-dot{width:9px;height:9px;border-radius:999px;border:none;cursor:pointer;background:var(--clr-text-dim);opacity:.3;transition:all .3s ease;padding:0}
                .cert-book-dot.is-active{background:var(--clr-accent);opacity:1;width:26px}
                @media(max-width:640px){.cert-book-wrap{gap:8px}.cert-book-btn{width:34px;height:34px}.cert-book-page-inner{padding:16px 16px 16px 26px}.cert-book-cover-frame{padding:32px 18px}}
                @media(prefers-reduced-motion:reduce){.cert-book-page{transition:none}}
            ` }} />
        </section>
    );
};

export default Certifications;
