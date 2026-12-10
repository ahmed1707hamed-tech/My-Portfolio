/**
 * Returns the localized project description while preserving project titles
 * and technology tags in English.
 */
export const getLocalizedProjectDescription = (project, language, t) => {
  if (!project) {
    return t?.projects?.noDescription || 'No description available.';
  }

  if (language === 'ar') {
    const customArabic = project.description_ar || project.descriptionAr || project.desc_ar;
    if (typeof customArabic === 'string' && customArabic.trim().length > 0) {
      return customArabic.trim();
    }

    const rawRepo =
      (typeof project.repo === 'string' && project.repo.trim()) ||
      (typeof project.github === 'string' && project.github.trim()) ||
      '';
    const normalizedRepo = rawRepo.toLowerCase();

    if (normalizedRepo && t?.projects?.knownDescriptions?.[normalizedRepo]) {
      return t.projects.knownDescriptions[normalizedRepo];
    }

    if (project.title && t?.projects?.knownDescriptionsByTitle?.[project.title]) {
      return t.projects.knownDescriptionsByTitle[project.title];
    }
  }

  return project.description || project.desc || t?.projects?.noDescription || 'No description available.';
};
