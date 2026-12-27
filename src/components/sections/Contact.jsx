
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from '../../hooks/useLanguage';

const Contact = () => {
    const [status, setStatus] = useState("READY");
    const [logLines, setLogLines] = useState([]);
    const [finalSuccess, setFinalSuccess] = useState(false);
    const formRef = useRef();
    const { t, isRTL } = useLanguage();

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_sb56fzn";
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_0fafhc9";
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "5ARUwkGWcGbfTxqeO";

    const handleSubmit = (e) => {
        e.preventDefault();

        setStatus("PROVISIONING");
        setLogLines([]);

        const sequence = t.contact.logs.sequence;
        const successText = t.contact.logs.success;
        const errorText = t.contact.logs.error;

        let currentDelay = 0;

        sequence.forEach((line) => {
            currentDelay += line.delay;

            setTimeout(() => {
                setLogLines(prev => [
                    ...prev,
                    { text: line.text, class: "" }
                ]);
            }, currentDelay);
        });

        const formData = new FormData(formRef.current);
        const params = {
            from_name: formData.get("from_name"),
            from_email: formData.get("from_email"),
            reply_to: formData.get("from_email"),
            subject: formData.get("subject"),
            message: formData.get("message"),
            to_name: "Ahmed Hamed",
        };

        emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY })
            .then(() => {
                setTimeout(() => {
                    setLogLines(prev => [
                        ...prev,
                        { text: successText, class: "success" }
                    ]);

                    setTimeout(() => {
                        setFinalSuccess(true);
                        setStatus("DEPLOYED");
                    }, 900);

                }, currentDelay + 1000);
            })
            .catch((error) => {

                // Detailed EmailJS error information
                console.error("EmailJS Error Details:", {
                    status: error?.status,
                    text: error?.text,
                    message: error?.message,
                    error: error
                });

                // Fallback: open the visitor's mail app prefilled to Ahmed,
                // so the message can still be sent if EmailJS rejects
                // (e.g. domain not whitelisted in EmailJS security settings).
                const mailto = `mailto:ahmed.1707.hamed@gmail.com?subject=${encodeURIComponent(params.subject || "Portfolio contact")}&body=${encodeURIComponent(`${params.message}\n\n— ${params.from_name} (${params.from_email})`)}`;
                window.location.href = mailto;

                setTimeout(() => {
                    setLogLines(prev => [
                        ...prev,
                        { text: errorText, class: "error" }
                    ]);

                    setStatus("FAILED");

                    setTimeout(() => {
                        setStatus("READY");
                        setLogLines([]);
                    }, 3000);

                }, currentDelay + 1000);
            });
    };

    return (
        <section id="contact" className="section">
            <div className="container mx-auto px-4 sm:px-8">

                <div className="section-header animate-up text-center mb-16">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                        {t.contact.subtitle}
                    </span>

                    <h2 className="section-title text-2xl sm:text-3xl md:text-5xl font-black mb-4">
                        {t.contact.title}
                    </h2>
                </div>

                <div className="contact-grid grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Left Column: Channels */}
                    <div className="contact-left animate-left">
                        <div className="contact-info-wrapper space-y-8">

                            <div className="channels-section bg-[var(--clr-card-bg)] border border-[var(--clr-card-border)] p-6 sm:p-8 rounded-2xl">

                                <h3 className="contact-sub-title text-[var(--clr-accent)] font-bold flex items-center gap-3 mb-6">
                                    <i className="fas fa-network-wired"></i>
                                    {t.contact.channelsTitle}
                                </h3>

                                <div className="channel-list space-y-6">

                                    {t.contact.channels.map((channel, i) => (
                                        <div
                                            key={i}
                                            className="channel-item flex items-center gap-4 group"
                                        >
                                            <div className="icon-box w-12 h-12 flex-shrink-0 sm:w-14 sm:h-14 rounded-xl bg-[var(--clr-accent-soft)] flex items-center justify-center text-[var(--clr-accent)] text-lg sm:text-xl group-hover:scale-110 transition-all border border-[var(--clr-card-border)]">
                                                <i className={channel.icon}></i>
                                            </div>

                                            <div className="channel-info min-w-0 flex-1">

                                                <span className="channel-label text-[10px] font-mono uppercase tracking-widest text-[var(--clr-text-dim)] block mb-1">
                                                    {channel.label}
                                                </span>

                                                {channel.link ? (
                                                    <a
                                                        href={channel.link}
                                                        {...(channel.link.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                        dir={channel.ltr ? 'ltr' : undefined}
                                                        className={`channel-link font-bold text-[var(--clr-text)] hover:text-[var(--clr-accent)] transition-colors break-all text-sm sm:text-base leading-tight block ${channel.ltr && isRTL ? 'text-right' : ''}`}
                                                    >
                                                        {channel.value}
                                                    </a>
                                                ) : (
                                                    <span className="channel-value font-bold text-[var(--clr-text)] text-sm sm:text-base">
                                                        {channel.value}
                                                    </span>
                                                )}

                                            </div>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Terminal Form */}
                    <div className="contact-right animate-right">

                        <div className="terminal-form-window bg-[var(--clr-terminal-bg)] rounded-2xl border border-[var(--clr-card-border)] overflow-hidden shadow-[0_18px_42px_rgba(33,29,25,0.12)]">

                            <div dir="ltr" className="terminal-header py-4 px-6 bg-[var(--clr-terminal-header)] flex items-center justify-between border-b border-[var(--clr-card-border)]">

                                <div className="terminal-buttons flex gap-2">
                                    <span className="dot w-3 h-3 rounded-full bg-[#a33b2e]"></span>
                                    <span className="dot w-3 h-3 rounded-full bg-[#c49a4a]"></span>
                                    <span className="dot w-3 h-3 rounded-full bg-[#5f7355]"></span>
                                </div>

                                <div className="terminal-title font-mono text-xs text-[var(--clr-text-dim)]">
                                    {t.contact.terminalTitle}
                                </div>

                                <div className="terminal-status font-mono text-[10px] text-[var(--clr-text-dim)]">
                                    {t.contact.statusLabel}

                                    <span className={`status-text ${status === 'DEPLOYED' ? 'text-[#5f7355]' : status === 'FAILED' ? 'text-[#a33b2e]' : 'text-inherit'}`}>
                                        {t.contact.statuses[status]}
                                    </span>
                                </div>

                            </div>

                            <div className="terminal-body p-6 sm:p-8 min-h-[400px] relative">

                                {!finalSuccess ? (

                                    status === "READY" ? (

                                        <form
                                            className="devops-form space-y-6"
                                            ref={formRef}
                                            onSubmit={handleSubmit}
                                        >

                                            <div className="form-row grid grid-cols-1 md:grid-cols-2 gap-6">

                                                <div className="form-group">

                                                    <label className="block text-xs font-mono text-[var(--clr-text-dim)] mb-2">
                                                        <span className="text-[var(--clr-accent)] me-2">$</span>
                                                        {t.contact.form.nameLabel}
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="from_name"
                                                        className="w-full bg-[#fffdf8] border border-[var(--clr-card-border)] text-[var(--clr-ink)] rounded-lg p-3 text-sm focus:border-[var(--clr-accent)] outline-none"
                                                        placeholder={t.contact.form.namePlaceholder}
                                                        required
                                                    />

                                                </div>

                                                <div className="form-group">

                                                    <label className="block text-xs font-mono text-[var(--clr-text-dim)] mb-2">
                                                        <span className="text-[var(--clr-accent)] me-2">$</span>
                                                        {t.contact.form.emailLabel}
                                                    </label>

                                                    <input
                                                        type="email"
                                                        name="from_email"
                                                        dir="ltr"
                                                        className={`w-full bg-[#fffdf8] border border-[var(--clr-card-border)] text-[var(--clr-ink)] rounded-lg p-3 text-sm focus:border-[var(--clr-accent)] outline-none ${isRTL ? 'text-right' : ''}`}
                                                        placeholder={t.contact.form.emailPlaceholder}
                                                        required
                                                    />

                                                </div>

                                            </div>

                                            <div className="form-group">

                                                <label className="block text-xs font-mono text-[var(--clr-text-dim)] mb-2">
                                                    <span className="text-[var(--clr-accent)] me-2">$</span>
                                                    {t.contact.form.subjectLabel}
                                                </label>

                                                <select
                                                    name="subject"
                                                    defaultValue=""
                                                    className="w-full bg-[#fffdf8] border border-[var(--clr-card-border)] text-[var(--clr-ink)] rounded-lg p-3 text-sm focus:border-[var(--clr-accent)] outline-none"
                                                    required
                                                >
                                                    <option value="" disabled>
                                                        {t.contact.form.subjectPlaceholder}
                                                    </option>

                                                    {t.contact.form.subjects.map((subjectOption) => (
                                                        <option
                                                            key={subjectOption.value}
                                                            value={subjectOption.value}
                                                            className="bg-[#fbf8f1] text-[#211d19]"
                                                        >
                                                            {subjectOption.label}
                                                        </option>
                                                    ))}

                                                </select>

                                            </div>

                                            <div className="form-group">

                                                <label className="block text-xs font-mono text-[var(--clr-text-dim)] mb-2">
                                                    <span className="text-[var(--clr-accent)] me-2">$</span>
                                                    {t.contact.form.messageLabel}
                                                </label>

                                                <textarea
                                                    name="message"
                                                    rows="4"
                                                    className="w-full bg-[#fffdf8] border border-[var(--clr-card-border)] text-[var(--clr-ink)] rounded-lg p-3 text-sm focus:border-[var(--clr-accent)] outline-none resize-none"
                                                    placeholder={t.contact.form.messagePlaceholder}
                                                    required
                                                ></textarea>

                                            </div>

                                            <button
                                                type="submit"
                                                className="terminal-submit-btn w-full py-4 bg-[var(--clr-accent)] text-white font-black uppercase text-sm rounded-xl flex items-center justify-center gap-3 hover:bg-[var(--clr-accent-2)] hover:shadow-[0_10px_24px_rgba(33,29,25,0.16)] transition-all"
                                            >
                                                {t.contact.form.submitBtn}
                                                <i className="fas fa-paper-plane"></i>
                                            </button>

                                        </form>

                                    ) : (

                                        <div className="terminal-log-panel font-mono text-xs space-y-2">

                                            {logLines.map((line, i) => (
                                                <div
                                                    key={i}
                                                    className={`log-line ${line.class === 'success' ? 'text-[#5f7355]' : line.class === 'error' ? 'text-[#a33b2e]' : 'text-[var(--clr-text)]'}`}
                                                >
                                                    {line.text}
                                                </div>
                                            ))}

                                            <div className="log-line text-[var(--clr-accent)] animate-pulse">
                                                _
                                            </div>

                                        </div>

                                    )

                                ) : (

                                    <div className="success-message text-center py-12 animate-in">

                                        <i className="fas fa-check-circle text-6xl text-[var(--clr-accent)] mb-6"></i>

                                        <h3 className="text-2xl font-bold mb-2">
                                            {t.contact.successTitle}
                                        </h3>

                                        <p className="text-[var(--clr-text-dim)]">
                                            {t.contact.successSubtitle}
                                        </p>

                                        <button
                                            onClick={() => {
                                                setFinalSuccess(false);
                                                setStatus("READY");
                                                setLogLines([]);
                                            }}
                                            className="mt-8 text-[var(--clr-accent)] underline font-mono text-sm"
                                        >
                                            {t.contact.sendAnother}
                                        </button>

                                    </div>

                                )}

                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Section: Available For */}
                <div className="opportunity-section-full mt-24 pt-24 border-t border-[var(--clr-card-border)] text-center animate-up">

                    <h3 className="contact-sub-title text-[var(--clr-accent)] font-bold flex items-center justify-center gap-3 mb-12">
                        <i className="fas fa-briefcase"></i>
                        {t.contact.availableForTitle}
                    </h3>

                    <div className="opp-cards-full grid grid-cols-1 md:grid-cols-3 gap-8">

                        {t.contact.opportunities.map((opp, i) => (
                            <div
                                key={i}
                                className="opp-card p-6 sm:p-8 bg-[var(--clr-off-white)] border border-[var(--clr-card-border)] rounded-2xl hover:border-[var(--clr-accent)] transition-all group"
                            >

                                <div className="opp-icon text-3xl text-[var(--clr-accent)] mb-4 group-hover:scale-110 transition-transform">
                                    <i className={opp.icon}></i>
                                </div>

                                <h4 className="font-bold mb-2">
                                    {opp.title}
                                </h4>

                                <p className="text-sm text-[var(--clr-text-dim)]">
                                    {opp.desc}
                                </p>

                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
