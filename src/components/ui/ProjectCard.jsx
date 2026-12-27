import React, { memo, useCallback, useMemo } from 'react';
import { normalizeProjectTechnologies } from '../../utils/projectTechnologies';
import { getLocalizedProjectDescription } from '../../utils/projectLocalization';
import { useLanguage } from '../../hooks/useLanguage';
import TechTags from './TechTags';

const FALLBACK_IMAGE = '/portfolio-preview.png';

const isValidImageSource = (value) => {
  if (typeof value !== 'string') {
    return false;
  }

  return value.trim().length > 0;
};

const ProjectCard = ({ project, onClickDetails }) => {
  const { language, t } = useLanguage();
  const imageSrc = isValidImageSource(project?.image) ? project.image.trim() : FALLBACK_IMAGE;
  const technologies = useMemo(() => normalizeProjectTechnologies(project), [project]);
  const localizedDescription = useMemo(
    () => getLocalizedProjectDescription(project, language, t),
    [project, language, t]
  );

  const handleOpenDetails = useCallback(() => {
    if (project) {
      onClickDetails(project);
    }
  }, [onClickDetails, project]);

  const handleImageError = useCallback((event) => {
    if (event.currentTarget.src !== FALLBACK_IMAGE) {
      event.currentTarget.src = FALLBACK_IMAGE;
    }
  }, []);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--clr-card-border)] bg-[var(--clr-card-bg)] shadow-[0_16px_36px_rgba(0,0,0,0.20)] transition duration-300 hover:-translate-y-1 hover:border-[var(--clr-accent)] hover:shadow-[0_20px_42px_rgba(0,0,0,0.26)]">
      <div className="project-image-wrap relative h-56 overflow-hidden">
        <img
          src={imageSrc}
          alt={project?.title || t.projects.untitled}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="project-image h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <h3 dir="ltr" className="text-xl font-black tracking-tight text-[var(--clr-text)] text-start">
            {project?.title || t.projects.untitled}
          </h3>

          <TechTags technologies={technologies} maxVisible={3} className="mt-4" />

          <p className="mt-5 line-clamp-4 text-sm leading-7 text-[var(--clr-text-dim)]">
            {localizedDescription}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleOpenDetails}
            className="inline-flex items-center justify-center rounded-xl bg-[var(--clr-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--clr-accent-2)]"
          >
            {t.projects.viewDetails}
          </button>

          {project?.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--clr-card-border)] px-4 py-2.5 text-sm font-semibold text-[var(--clr-text)] transition hover:border-[var(--clr-accent)] hover:text-[var(--clr-accent)]"
            >
              {t.projects.repository}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default memo(ProjectCard);
