
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useLanguage } from '../../hooks/useLanguage';
import {
    PORTFOLIO_CERTIFICATES,
    getCertificateOpenUrl,
} from '../../utils/certificateHelpers';

const Certifications = () => {
    const { t, dir, isRTL } = useLanguage();
    const certs = PORTFOLIO_CERTIFICATES;

    return (
        <section id="certifications" className="section">
            <div className="container mx-auto px-8">
                <div className="section-header animate-up text-center mb-16">
                    <span className="section-subtitle text-[var(--clr-accent)] font-mono uppercase tracking-widest text-sm mb-2 block">
                        {t.certifications.subtitle}
                    </span>
                    <h2 className="section-title text-4xl md:text-5xl font-black mb-4">
                        {t.certifications.title}
                    </h2>
                </div>

                <div className="certs-swiper-container pb-12 pt-4 relative">

                    {/* Previous certificate button */}
                    <button
                        type="button"
                        className="certs-prev absolute start-0 top-1/2 -translate-y-1/2 z-10
                        w-11 h-11 rounded-full bg-[var(--clr-card-bg)]
                        border border-[var(--clr-card-border)]
                        text-[var(--clr-accent)] hover:bg-[var(--clr-accent)]
                        hover:text-black transition-all duration-300
                        flex items-center justify-center cursor-pointer"
                        aria-label={t.certifications.prevAria}
                    >
                        <i className={`fas fa-chevron-${isRTL ? 'right' : 'left'}`}></i>
                    </button>

                    {/* Next certificate button */}
                    <button
                        type="button"
                        className="certs-next absolute end-0 top-1/2 -translate-y-1/2 z-10
                        w-11 h-11 rounded-full bg-[var(--clr-card-bg)]
                        border border-[var(--clr-card-border)]
                        text-[var(--clr-accent)] hover:bg-[var(--clr-accent)]
                        hover:text-black transition-all duration-300
                        flex items-center justify-center cursor-pointer"
                        aria-label={t.certifications.nextAria}
                    >
                        <i className={`fas fa-chevron-${isRTL ? 'left' : 'right'}`}></i>
                    </button>

                    <Swiper
                        key={dir}
                        dir={dir}
                        modules={[Pagination, Autoplay, Navigation]}
                        slidesPerView={1}
                        spaceBetween={20}
                        loop={true}
                        navigation={{
                            prevEl: '.certs-prev',
                            nextEl: '.certs-next'
                        }}
                        pagination={{
                            clickable: true,
                            el: '.certs-pagination'
                        }}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false
                        }}
                        breakpoints={{
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 30
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 40
                            }
                        }}
                        className="certs-swiper !overflow-visible"
                    >
                        {certs.map((cert, idx) => (
                            <SwiperSlide key={idx} className="!h-auto">
                                <div className="cert-card card h-full bg-[var(--clr-card-bg)] border border-[var(--clr-card-border)] p-8 rounded-2xl group hover:border-[var(--clr-accent)] transition-all duration-300 relative overflow-hidden">

                                    <div className="cert-badge absolute top-4 end-4 px-3 py-1 bg-[var(--clr-accent)] text-black text-[10px] font-black uppercase tracking-tighter rounded-full shadow-lg">
                                        {t.certifications.verifyBadge}
                                    </div>

                                    <div className="cert-icon text-4xl text-[var(--clr-accent)] mb-6 transition-transform duration-300 group-hover:scale-110">
                                        <i className={cert.icon}></i>
                                    </div>

                                    <div className="cert-info">
                                        <h3 dir="ltr" className={`cert-title text-xl font-bold mb-2 group-hover:text-[var(--clr-accent)] transition-colors ${isRTL ? 'text-right' : 'text-left'}`}>
                                            {cert.title}
                                        </h3>

                                        <p dir="ltr" className={`cert-issuer text-sm text-[var(--clr-text-dim)] mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                                            {cert.issuer}
                                        </p>

                                        <a
                                            href={getCertificateOpenUrl(cert)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cert-link inline-flex items-center gap-2 text-[var(--clr-accent)] font-bold text-sm hover:gap-3 transition-all underline decoration-2 underline-offset-4"
                                        >
                                            {t.certifications.viewCertificate}
                                            <i className="fas fa-external-link-alt"></i>
                                        </a>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="certs-pagination mt-8 flex justify-center"></div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .certs-swiper-container {
                    padding-left: 55px;
                    padding-right: 55px;
                }

                .certs-prev,
                .certs-next {
                    box-shadow: 0 0 15px rgba(0, 210, 255, 0.08);
                }

                .certs-prev:hover,
                .certs-next:hover {
                    box-shadow: 0 0 20px rgba(0, 210, 255, 0.3);
                }

                .certs-swiper-button-disabled {
                    opacity: 0.35;
                    cursor: not-allowed;
                }

                .certs-pagination .swiper-pagination-bullet {
                    background: var(--clr-text-dim);
                    opacity: 0.3;
                    transition: all 0.3s ease;
                }

                .certs-pagination .swiper-pagination-bullet-active {
                    background: var(--clr-accent);
                    opacity: 1;
                    width: 25px;
                    border-radius: 5px;
                }

                .cert-card::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(circle at top right, rgba(0, 210, 255, 0.05), transparent 70%);
                    pointer-events: none;
                }

                @media (max-width: 640px) {
                    .certs-swiper-container {
                        padding-left: 38px;
                        padding-right: 38px;
                    }

                    .certs-prev,
                    .certs-next {
                        width: 32px;
                        height: 32px;
                    }
                }
            ` }} />
        </section>
    );
};

export default Certifications;
