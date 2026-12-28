import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { normalizeProjectTechnologies } from '../../utils/projectTechnologies';
import { getLocalizedProjectDescription } from '../../utils/projectLocalization';
import { useLanguage } from '../../hooks/useLanguage';
import TechTags from './TechTags';
import { getCaseStudy, caseStudyLabels } from '../../data/caseStudies';

const FALLBACK_IMAGE = '/portfolio-preview.png';

const ProjectModal = ({ project, onClose }) => {
  const modalRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [imageSrc, setImageSrc] = useState(FALLBACK_IMAGE);
  const { language, t, isRTL } = useLanguage();

  useEffect(() => {
    if (!project) {
      setIsVisible(false);
      document.body.style.overflow = '';
      return undefined;
    }

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEsc);
    setIsVisible(true);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEsc);
    };
  }, [onClose, project]);

  useEffect(() => {
    if (!project) {
      setImageSrc(FALLBACK_IMAGE);
      return;
    }

    const nextImage = typeof project.image === 'string' && project.image.trim().length > 0
      ? project.image.trim()
      : FALLBACK_IMAGE;

    setImageSrc(nextImage);
  }, [project]);

  const technologies = useMemo(() => normalizeProjectTechnologies(project), [project]);
  const localizedDescription = useMemo(
    () => getLocalizedProjectDescription(project, language, t),
    [project, language, t]
  );

  const caseStudy = useMemo(() => getCaseStudy(project, language), [project, language]);
  const labels = caseStudyLabels[language] || caseStudyLabels.en;

  const repoLink = useMemo(() => {
    if (typeof project?.repo === 'string' && project.repo.trim().length > 0) {
      return project.repo.trim();
    }

    if (typeof project?.github === 'string' && project.github.trim().length > 0) {
      return project.github.trim();
    }

    return '';
  }, [project]);

  const handleOutsideClick = useCallback((event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      onClose();
    }
  }, [onClose]);

  const handleImageError = useCallback(() => {
    setImageSrc(FALLBACK_IMAGE);
  }, []);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-[rgba(33,29,25,0.72)] p-4 sm:p-6"
      onClick={handleOutsideClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby="project-modal-title"
    >
      <div
        ref={modalRef}
        style={{ '--clr-accent': '#a95132', '--clr-accent-2': '#8f4429', '--clr-accent-soft': 'rgba(169,81,50,0.10)' }}
        className={`relative max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto overscroll-contain sm:max-h-[calc(100dvh-3rem)] rounded-2xl border border-[var(--clr-card-border)] bg-[var(--clr-off-white)] text-[var(--clr-ink)] shadow-[0_28px_70px_rgba(33,29,25,0.28)] transition-all duration-300 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
      >
        <div className="project-image-wrap relative h-64 overflow-hidden sm:h-[250px]">
          <img
            src={imageSrc}
            alt={project.title}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="project-modal-image h-full w-full object-cover"
          />
          <div dir="ltr" className="absolute left-4 top-4 z-10 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#a33b2e]" />
            <span className="h-3 w-3 rounded-full bg-[#c49a4a]" />
            <span className="h-3 w-3 rounded-full bg-[#5f7355]" />
          </div>
          <button
            onClick={onClose}
            aria-label={t.projects.closeModalAria}
            className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(244,239,230,0.35)] bg-[rgba(33,29,25,0.72)] text-[#f4efe6] transition hover:bg-[rgba(33,29,25,0.88)]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
          <h2 id="project-modal-title" dir="ltr" className="text-3xl font-black tracking-tight text-[var(--clr-ink)] sm:text-4xl text-start">
            {project.title}
          </h2>

          <TechTags technologies={technologies} className="mt-4" />

          <div className="mt-8 rounded-[28px] border-s-2 border-[var(--clr-accent)] bg-[var(--clr-paper)] p-6">
            <div dir="ltr" className={`mb-4 font-mono text-xs text-[var(--clr-accent)] opacity-90 ${isRTL ? 'text-right' : 'uppercase tracking-[0.35em]'}`}>
              {t.projects.descriptionHeader}
            </div>
            {caseStudy ? (
              <div className="space-y-5">
                {[
                  [labels.problem, caseStudy.problem],
                  [labels.solution, caseStudy.solution],
                  [labels.result, caseStudy.result],
                ].map(([heading, text]) => (
                  <div key={heading}>
                    <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-[var(--clr-accent)]">{heading}</h3>
                    <p className="text-sm leading-7 text-[#6f655b]">{text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="whitespace-pre-line text-sm leading-7 text-[#6f655b]">
                {localizedDescription}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
            {repoLink ? (
              <a
                href={repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--clr-accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,29,25,0.16)] transition hover:bg-[var(--clr-accent-2)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                {t.projects.repository}
              </a>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl border border-[var(--clr-card-border)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--clr-ink)] transition hover:border-[var(--clr-accent)] hover:text-[var(--clr-accent)]"
            >
              {t.projects.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ProjectModal);
