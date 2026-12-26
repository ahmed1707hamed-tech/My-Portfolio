import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { PORTFOLIO_CERTIFICATES, getCertificateOpenUrl } from '../../utils/certificateHelpers';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad = (n) => String(n).padStart(2, '0');

const Certifications = () => {
    const { t } = useLanguage();
    const c = t.certifications;
    const certs = PORTFOLIO_CERTIFICATES;
    const flips = certs.length + 1; // cover + each certificate sheet
    const sectionRef = useRef(null);
    const rafRef = useRef(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            rafRef.current = null;
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = el.offsetHeight - window.innerHeight;
            const p = total > 0 ? clamp(-rect.top / total, 0, 1) * flips : 0;
            setProgress((prev) => (Math.abs(prev - p) > 0.001 ? p : prev));
        };
        const onScroll = () => { if (!rafRef.current) rafRef.current = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [flips]);

    const scrollToState = useCallback((state) => {
        const el = sectionRef.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (clamp(state, 0, flips) / flips) * total, behavior: 'smooth' });
    }, [flips]);

    const state = Math.round(progress);
    const counter = state === 0 ? c.coverLabel : state >= flips ? c.archiveEnd : `${pad(state)} / ${pad(certs.length)}`;

    const sheetStyle = (i) => {
        const p = clamp(progress - i, 0, 1);
        return {
            transform: `rotateY(${-180 * p}deg)`,
            zIndex: p < 0.5 ? flips - i : i + 1,
            '--shade': Math.sin(p * Math.PI) * 0.38,
        };
    };

    const coverFront = (
        <div className="cb-face cb-cover">
            <div className="cb-cover-top"><span>{c.coverTop}</span><span>{certs.length} {c.verifiedWord}</span></div>
            <div className="cb-cover-mid">
                <h3>{c.coverTitle}</h3>
                <p>{c.coverSubtitle}</p>
            </div>
            <div className="cb-cover-bottom"><span>{certs.length} {c.credentialsWord}</span><span>{c.scrollOpen} ↓</span></div>
        </div>
    );

    const indexBack = (
        <div className="cb-face cb-page cb-backface">
            <div className="cb-page-head"><span>{c.indexTitle}</span><span>{pad(certs.length)}</span></div>
            <div className="cb-index">
                {certs.map((cert, i) => (
                    <button key={cert.id} type="button" className="cb-index-row" onClick={() => scrollToState(i + 1)}>
                        <span className="cb-index-num">{pad(i + 1)}</span>
                        <span className="cb-index-title">{cert.title}</span>
                        <span className="cb-index-date">{cert.date || ''}</span>
                    </button>
                ))}
            </div>
            <div className="cb-page-foot">Ahmed Hamed</div>
        </div>
    );

    const certFront = (cert, i) => (
        <div className="cb-face cb-page">
            <div className="cb-page-head">
                <span className="cb-verified">✓ {c.verifiedWord}</span>
                <span>{pad(i + 1)} / {pad(certs.length)}</span>
            </div>
            <div className="cb-imgcard">
                <img src={cert.image} alt={cert.title} loading="lazy" draggable="false" />
            </div>
            <h3 className="cb-cert-title" title={cert.title}>{cert.title}</h3>
            <p className="cb-cert-issuer">{cert.issuer}</p>
            <a className="cb-pill cb-pill-solid" href={getCertificateOpenUrl(cert)} target="_blank" rel="noopener noreferrer">
                {c.viewCertificate} ↗
            </a>
        </div>
    );

    const notesBack = (cert, i) => (
        <div className="cb-face cb-page cb-backface">
            <div className="cb-page-head"><span>{c.notesTitle}</span><span>{pad(i + 1)}</span></div>
            <div className="cb-notes">
                <span className="cb-notes-label">{c.issuedBy}</span>
                <p className="cb-notes-issuer">{cert.issuer}</p>
                <h3 className="cb-notes-title" title={cert.title}>{cert.title}</h3>
                {cert.date && <span className="cb-date-pill">{cert.date}</span>}
                <a className="cb-pill cb-pill-outline" href={getCertificateOpenUrl(cert)} target="_blank" rel="noopener noreferrer">
                    {c.fullPreview} ↗
                </a>
            </div>
            <div className="cb-page-foot">Ahmed Hamed</div>
        </div>
    );

    return (
        <section id="certifications" ref={sectionRef} className="cb-section">
            <div className="cb-sticky">
                <div className="section-header text-center cb-header">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">{c.subtitle}</span>
                    <h2 className="section-title text-4xl md:text-5xl font-black">{c.title}</h2>
                </div>

                <div className="cb-book" dir="ltr">
                    <div className="cb-base cb-base-left" />
                    <div className="cb-base cb-base-right cb-end">
                        <span className="cb-end-mark">✦</span>
                        <h3>{c.endTitle}</h3>
                        <p>{certs.length} {c.credentialsWord}</p>
                        <button type="button" className="cb-pill cb-pill-solid" onClick={() => scrollToState(0)}>{c.returnCover}</button>
                    </div>
                    {Array.from({ length: flips }).map((_, i) => (
                        <div key={i} className="cb-sheet" style={sheetStyle(i)}>
                            {i === 0 ? coverFront : certFront(certs[i - 1], i - 1)}
                            {i === 0 ? indexBack : notesBack(certs[i - 1], i - 1)}
                            <div className="cb-shade" />
                        </div>
                    ))}
                    <div className="cb-gutter" />
                </div>

                <div className="cb-progress"><div style={{ width: `${(progress / flips) * 100}%` }} /></div>

                <div className="cb-controls" dir="ltr">
                    <button type="button" className="cb-ctrl cb-ctrl-outline" disabled={state === 0}
                        onClick={() => scrollToState(state - 1)} aria-label={c.prevAria}>← {c.prevWord}</button>
                    <span className="cb-counter">{counter}</span>
                    <button type="button" className="cb-ctrl cb-ctrl-solid" disabled={state >= flips}
                        onClick={() => scrollToState(state + 1)} aria-label={c.nextAria}>{c.nextWord} →</button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .cb-section{position:relative;height:560vh}
                .cb-sticky{position:sticky;top:0;height:100vh;height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:70px 12px 24px;box-sizing:border-box;overflow:hidden}
                .cb-header{margin-bottom:2px}
                .cb-book{position:relative;width:min(940px,96vw);height:min(528px,53vw);min-height:340px;perspective:2200px;filter:drop-shadow(0 34px 44px rgba(0,0,0,.55))}
                .cb-base{position:absolute;top:0;width:50%;height:100%;background:#f7f5f0}
                .cb-base-left{left:0;border-radius:10px 2px 2px 10px;box-shadow:inset -18px 0 28px rgba(0,0,0,.10),-3px 3px 0 #e8e4da,-6px 6px 0 #dcd7cb}
                .cb-base-right{right:0;border-radius:2px 10px 10px 2px;box-shadow:inset 18px 0 28px rgba(0,0,0,.10),3px 3px 0 #e8e4da,6px 6px 0 #dcd7cb}
                .cb-gutter{position:absolute;top:0;bottom:0;left:50%;width:56px;transform:translateX(-50%);z-index:40;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(0,0,0,.20) 46%,rgba(0,0,0,.34) 50%,rgba(0,0,0,.20) 54%,transparent)}
                .cb-sheet{position:absolute;top:0;left:50%;width:50%;height:100%;transform-origin:left center;transform-style:preserve-3d;will-change:transform}
                .cb-face{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box;display:flex;flex-direction:column}
                .cb-shade{position:absolute;inset:0;background:#000;opacity:var(--shade,0);pointer-events:none;transform:translateZ(1px)}
                .cb-cover{background:linear-gradient(150deg,#17181a,#0a0a0b 65%);color:#fff;border-radius:3px 12px 12px 3px;padding:clamp(16px,3.4vw,38px);box-shadow:inset 14px 0 0 -8px #e9e5da,inset 22px 0 24px rgba(0,0,0,.55)}
                .cb-cover-top,.cb-cover-bottom{display:flex;justify-content:space-between;gap:10px;font-family:ui-monospace,monospace;font-size:clamp(8px,1.15vw,11px);letter-spacing:.18em;text-transform:uppercase;color:#b9bcc2}
                .cb-cover-mid{margin:auto 0}
                .cb-cover-mid h3{font-size:clamp(24px,4.6vw,52px);line-height:1.05;font-weight:800;letter-spacing:-.02em;margin:0 0 14px}
                .cb-cover-mid p{color:#a7abb3;font-size:clamp(11px,1.6vw,16px);line-height:1.55;margin:0;max-width:34ch}
                .cb-page{background:linear-gradient(100deg,#efede7,#fbfaf7 18%,#f7f5f0);color:#16181c;border-radius:3px 10px 10px 3px;padding:clamp(14px,2.8vw,32px);box-shadow:inset 16px 0 26px rgba(0,0,0,.10)}
                .cb-backface{transform:rotateY(180deg);border-radius:10px 3px 3px 10px;background:linear-gradient(260deg,#efede7,#fbfaf7 18%,#f7f5f0);box-shadow:inset -16px 0 26px rgba(0,0,0,.10)}
                .cb-page-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-family:ui-monospace,monospace;font-size:clamp(8px,1.15vw,11px);letter-spacing:.16em;text-transform:uppercase;color:#7a7e87;margin-bottom:clamp(10px,2vw,20px)}
                .cb-verified{background:#e7f6ec;color:#177245;border:1px solid #bfe6cd;padding:3px 10px;border-radius:999px;font-weight:700}
                .cb-imgcard{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #e3e0d7;border-radius:10px;box-shadow:0 10px 24px rgba(20,22,28,.10);padding:8px;margin-bottom:clamp(10px,2vw,18px)}
                .cb-imgcard img{max-width:100%;max-height:100%;object-fit:contain;user-select:none}
                .cb-cert-title{font-size:clamp(13px,2.4vw,26px);font-weight:800;line-height:1.15;margin:0 0 5px;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
                .cb-cert-issuer{color:#6d717a;font-size:clamp(10px,1.5vw,15px);margin:0 0 14px}
                .cb-pill{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;font-size:clamp(10px,1.4vw,14px);font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #16181c}
                .cb-pill-solid{background:#16181c;color:#fff}
                .cb-pill-outline{background:transparent;color:#16181c}
                .cb-index{display:flex;flex-direction:column}
                .cb-index-row{display:flex;align-items:baseline;gap:12px;width:100%;text-align:left;background:none;border:none;border-bottom:1px solid #e0dcd1;padding:clamp(9px,1.8vw,16px) 2px;cursor:pointer;color:#16181c}
                .cb-index-row:hover{background:rgba(0,0,0,.035)}
                .cb-index-num{font-family:ui-monospace,monospace;font-size:clamp(9px,1.2vw,12px);color:#9a9ea7}
                .cb-index-title{flex:1;min-width:0;font-weight:700;font-size:clamp(11px,1.8vw,18px);line-height:1.25;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
                .cb-index-date{font-family:ui-monospace,monospace;font-size:clamp(8px,1.1vw,11px);color:#9a9ea7;white-space:nowrap}
                .cb-page-foot{margin-top:auto;padding-top:14px;font-family:ui-monospace,monospace;font-size:clamp(8px,1.1vw,11px);letter-spacing:.16em;text-transform:uppercase;color:#a2a6ae}
                .cb-notes{margin:auto 0;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
                .cb-notes-label{font-family:ui-monospace,monospace;font-size:clamp(8px,1.15vw,11px);letter-spacing:.18em;color:#9a9ea7}
                .cb-notes-issuer{color:#6d717a;font-size:clamp(11px,1.6vw,16px);margin:0}
                .cb-notes-title{font-size:clamp(16px,3.2vw,36px);font-weight:800;line-height:1.12;margin:0;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
                .cb-date-pill{border:1px solid #d8d3c6;border-radius:999px;padding:4px 12px;font-family:ui-monospace,monospace;font-size:clamp(9px,1.2vw,12px);color:#6d717a}
                .cb-end{align-items:center;justify-content:center;text-align:center;color:#16181c;padding:24px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px}
                .cb-end-mark{font-size:26px;color:#b6b0a0}
                .cb-end h3{font-size:clamp(18px,3vw,34px);font-weight:800;margin:0}
                .cb-end p{color:#7a7e87;margin:0 0 8px;font-family:ui-monospace,monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
                .cb-end .cb-pill{align-self:center}
                .cb-progress{width:min(940px,96vw);height:2px;background:rgba(255,255,255,.14);border-radius:2px;overflow:hidden}
                .cb-progress div{height:100%;background:var(--clr-accent);transition:width .08s linear}
                .cb-controls{width:min(940px,96vw);display:flex;align-items:center;justify-content:space-between;gap:12px}
                .cb-ctrl{padding:10px 22px;border-radius:999px;font-weight:700;font-size:14px;cursor:pointer;border:1px solid rgba(255,255,255,.35)}
                .cb-ctrl-outline{background:transparent;color:#fff}
                .cb-ctrl-solid{background:#fff;color:#111;border-color:#fff}
                .cb-ctrl:disabled{opacity:.3;cursor:not-allowed}
                .cb-counter{font-family:ui-monospace,monospace;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--clr-text-dim)}
                @media(max-width:767px){
                    .cb-section{height:520vh}
                    .cb-sticky{gap:12px;padding:52px 10px 16px}
                    .cb-header h2{font-size:30px}
                    /* Single full-width page on phones (no tiny two-page spread) */
                    .cb-book{width:min(92vw,430px);height:min(560px,calc(100dvh - 235px));min-height:460px;perspective:1600px}
                    .cb-base-left{display:none}
                    .cb-base-right{left:0;right:auto;width:100%;border-radius:12px;box-shadow:3px 3px 0 #e8e4da,6px 6px 0 #dcd7cb}
                    .cb-gutter{display:none}
                    .cb-sheet{left:0;width:100%}
                    .cb-cover{border-radius:12px;padding:28px 24px;box-shadow:inset 10px 0 0 -6px #e9e5da,inset 18px 0 22px rgba(0,0,0,.55)}
                    .cb-cover-top,.cb-cover-bottom{font-size:10px}
                    .cb-cover-mid h3{font-size:40px}
                    .cb-cover-mid p{font-size:15px}
                    .cb-page,.cb-backface{border-radius:12px;padding:24px 22px;background:linear-gradient(100deg,#f0eee8,#fbfaf7 14%,#f7f5f0);box-shadow:inset 12px 0 20px rgba(0,0,0,.08)}
                    .cb-page-head{font-size:10px;margin-bottom:16px}
                    .cb-imgcard{padding:10px;margin-bottom:16px}
                    .cb-cert-title{font-size:22px}
                    .cb-cert-issuer{font-size:14px;margin-bottom:16px}
                    .cb-pill{font-size:14px;padding:10px 20px}
                    .cb-index-row{padding:15px 2px}
                    .cb-index-num{font-size:11px}
                    .cb-index-title{font-size:16px}
                    .cb-index-date{font-size:10px}
                    .cb-notes-title{font-size:30px}
                    .cb-notes-issuer{font-size:15px}
                    .cb-notes-label{font-size:10px}
                    .cb-date-pill{font-size:11px}
                    .cb-end h3{font-size:30px}
                    .cb-progress,.cb-controls{width:min(92vw,430px)}
                    .cb-ctrl{padding:10px 20px;font-size:14px}
                }
                @media(prefers-reduced-motion:reduce){.cb-progress div{transition:none}}
            ` }} />
        </section>
    );
};

export default Certifications;
