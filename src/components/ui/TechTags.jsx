import React, { memo, useMemo } from 'react';
import { normalizeTechnologySource } from '../../utils/projectTechnologies';

const TechTags = ({ technologies = [], maxVisible, className = '' }) => {
  const normalizedTechnologies = useMemo(
    () => normalizeTechnologySource(technologies),
    [technologies]
  );

  const hasLimit = Number.isInteger(maxVisible) && maxVisible > 0;
  const visibleTech = hasLimit
    ? normalizedTechnologies.slice(0, maxVisible)
    : normalizedTechnologies;
  const remaining = hasLimit
    ? Math.max(normalizedTechnologies.length - maxVisible, 0)
    : 0;

  if (visibleTech.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`.trim()}>
      {visibleTech.map((technology) => (
        <span
          key={technology}
          className="rounded-md border border-[rgba(201,120,82,0.45)] bg-[var(--clr-accent-soft)] px-3 py-1 text-xs font-semibold uppercase text-[var(--clr-accent)]"
        >
          {technology}
        </span>
      ))}

      {remaining > 0 ? (
        <span className="rounded-md border border-[rgba(201,120,82,0.45)] bg-[var(--clr-accent-soft)] px-3 py-1 text-xs font-semibold uppercase text-[var(--clr-accent)]">
          +{remaining}
        </span>
      ) : null}
    </div>
  );
};

export default memo(TechTags);
