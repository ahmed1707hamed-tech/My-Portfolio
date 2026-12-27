
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import ProjectModal from '../ui/ProjectModal';
import ProjectCard from '../ui/ProjectCard';
import { db } from '../../services/firebase';
import { projects as fallbackProjects } from '../../data/projectsData';
import { normalizeProjectTechnologies } from '../../utils/projectTechnologies';
import { useLanguage } from '../../hooks/useLanguage';

const getProjectRepo = (project) => {
  if (typeof project?.repo === 'string' && project.repo.trim().length > 0) {
    return project.repo.trim();
  }

  if (typeof project?.github === 'string' && project.github.trim().length > 0) {
    return project.github.trim();
  }

  return '';
};

const getProjectKey = (project, index) =>
  project.id ?? getProjectRepo(project) ?? `${project.title ?? 'project'}-${index}`;

const normalizeProject = (project, index) => ({
  ...project,
  id: getProjectKey(project, index),
  title: project.title || 'Untitled Project',
  description: project.description || project.desc || 'No description available.',
  image: (() => { const raw = typeof project.image === 'string' ? project.image.trim() : ''; const map = {'telemedicine': 'https://drive.google.com/thumbnail?id=1fxiYpNCtv_DUPd5BXkBkGW62mEqCXuu5&sz=w1000', 'smart_inventory_devops': 'https://drive.google.com/thumbnail?id=1U0rh2lDPonW0dkxwnob3GNnMHt6AGR5-&sz=w1000', 'intelligent-traffic-dashboard': 'https://drive.google.com/thumbnail?id=11FywlcQoNFjjyZIA1NQg8xWKWisqXvkT&sz=w1000', 'cicd_pipeline': 'https://drive.google.com/thumbnail?id=10rvsZQKo6_ApNrpHIHzL4xrgQHvqxDwC&sz=w1000', 'serverless_api': 'https://drive.google.com/thumbnail?id=1YIWC1HOIR9zfJ4TTG6Hm-5RyDTKOwP-d&sz=w1000', 'neon-devsecops-kubernetes-pipeline': 'https://drive.google.com/thumbnail?id=1uEkk3uSMWEfMmN4Zn0eqMoxyV55EHIHj&sz=w1000'}; const key = raw.split('/').pop()?.replace(/\.(png|webp)$/,'').replace(/%20/g,'-').toLowerCase(); return map[key] || raw; })(),
  repo: getProjectRepo(project),
  technologies: normalizeProjectTechnologies(project),
});

// DevSecOps project
const devSecOpsProject = normalizeProject({
  id: 'devsecops-project',
  title: 'End-to-End DevSecOps Pipeline',
  description:
    'Implemented an end-to-end DevSecOps pipeline integrating CI/CD automation, security scanning, Docker containerization, Kubernetes deployment, GitOps with Argo CD, and monitoring using Prometheus and Grafana.',
  image: 'https://drive.google.com/thumbnail?id=1uEkk3uSMWEfMmN4Zn0eqMoxyV55EHIHj&sz=w1000',
  repo: 'https://github.com/ahmed1707hamed-tech/devsecOps_project',
  technologies: [
    'Python',
    'FastAPI',
    'Docker',
    'Kubernetes',
    'GitHub Actions',
    'Trivy',
    'Gitleaks',
    'Helm',
    'Argo CD',
    'Prometheus',
    'Grafana',
    'Terraform',
    'Ansible',
  ],
}, 'devsecops-project');

const Projects = () => {
  const { t, isRTL } = useLanguage();
  const rowRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    const pos = Math.abs(row.scrollLeft);
    setCanPrev(pos > 4);
    setCanNext(pos < max - 4);
  }, []);

  const scrollProjects = (direction) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector('article');
    const step = card ? card.offsetWidth + 16 : row.clientWidth * 0.85;
    const sign = (isRTL ? -1 : 1) * direction;
    row.scrollBy({ left: sign * step, behavior: 'smooth' });
  };
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const projectsQuery = query(
      collection(db, 'projects'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      projectsQuery,
      (snapshot) => {
        if (!isMounted) {
          return;
        }

        const nextProjects = snapshot.docs.map((projectDoc, index) =>
          normalizeProject(
            {
              id: projectDoc.id,
              ...projectDoc.data(),
            },
            index
          )
        );

        setProjects(nextProjects);
        setLoading(false);
      },
      (error) => {
        console.error('Failed to subscribe to projects:', error);

        if (!isMounted) {
          return;
        }

        setProjects(fallbackProjects.map(normalizeProject));
        setLoading(false);
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const visibleProjects = useMemo(() => {
    if (loading) {
      return [];
    }

    const sourceProjects = projects.length > 0
      ? projects
      : fallbackProjects.map(normalizeProject);

    // Check whether the DevSecOps project already exists.
    const alreadyExists = sourceProjects.some(
      (project) =>
        getProjectRepo(project).toLowerCase() ===
        devSecOpsProject.repo.toLowerCase()
    );

    // Always use the local image for this project.
    const updatedProjects = sourceProjects.map((project) => {
      if (
        getProjectRepo(project).toLowerCase() ===
        devSecOpsProject.repo.toLowerCase()
      ) {
        return {
          ...project,
          image: devSecOpsProject.image,
        };
      }

      return project;
    });

    // Add the project only if it does not already exist.
    return alreadyExists
      ? updatedProjects
      : [...updatedProjects, devSecOpsProject];
  }, [loading, projects]);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows, isRTL, visibleProjects.length]);

  const handleOpenProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const activeProject = useMemo(() => {
    if (!selectedProject) {
      return null;
    }

    return (
      visibleProjects.find((project) => project.id === selectedProject.id) ??
      normalizeProject(selectedProject)
    );
  }, [selectedProject, visibleProjects]);

  return (
    <section
      id="projects"
      className="section relative py-20"
    >
      <div className="container relative z-10 mx-auto px-8">
        <div className="section-header animate-up mb-16 text-center">
          <span className="section-subtitle mb-2 block font-mono text-sm font-bold uppercase tracking-widest text-[var(--clr-accent)]">
            {t.projects.subtitle}
          </span>

          <h2 className="section-title mb-4 text-4xl font-black tracking-tight text-[var(--clr-text)] md:text-5xl">
            {t.projects.title}
          </h2>
        </div>

        <div dir={isRTL ? 'rtl' : 'ltr'}>
        <div ref={rowRef} onScroll={updateArrows} className="projects-grid grid grid-cols-1 gap-8 animate-up md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-70">
              <span className="mb-4 animate-pulse text-4xl text-[var(--clr-accent)]">
                ...
              </span>

              <p className="font-mono text-sm uppercase tracking-widest text-[var(--clr-accent)]">
                {t.projects.loadingText}
              </p>
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-70">
              <p className="font-mono text-sm uppercase tracking-widest text-[var(--clr-accent)]">
                {t.projects.emptyText}
              </p>
            </div>
          ) : (
            visibleProjects.map((project, index) => (
              <ProjectCard
                key={getProjectKey(project, index)}
                project={project}
                onClickDetails={handleOpenProject}
              />
            ))
          )}
        </div>

        <p className="swipe-hint">{t.common.swipeHint}</p>
        <div className="projects-arrows">
          <button type="button" className="projects-arrow" onClick={() => scrollProjects(-1)} disabled={!canPrev} aria-label={isRTL ? 'المشاريع السابقة' : 'Previous projects'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" className="projects-arrow" onClick={() => scrollProjects(1)} disabled={!canNext} aria-label={isRTL ? 'المشاريع التالية' : 'Next projects'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }}><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
        </div>
      </div>

      <style>{`
        .projects-arrows { display: none; }
        @media (max-width: 767px) {
          .projects-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 1rem;
            padding-bottom: 0.75rem;
            scrollbar-width: none;
          }
          .projects-grid::-webkit-scrollbar { display: none; }
          .projects-grid > article {
            flex: 0 0 85%;
            scroll-snap-align: start;
          }
          .projects-arrows {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-top: 0.5rem;
          }
          .projects-arrow {
            width: 48px; height: 48px; border-radius: 9999px;
            display: grid; place-items: center;
            color: var(--clr-accent); background: var(--clr-charcoal);
            border: 1px solid rgba(201,120,82,0.45);
            box-shadow: 0 8px 24px rgba(0,0,0,0.35);
            cursor: pointer;
            transition: opacity 0.25s ease, transform 0.15s ease;
            -webkit-tap-highlight-color: transparent;
          }
          .projects-arrow:active:not(:disabled) { transform: scale(0.92); }
          .projects-arrow:disabled { opacity: 0.3; cursor: default; }
        }
      `}</style>

      <ProjectModal
        project={activeProject}
        onClose={handleCloseProject}
      />
    </section>
  );
};

export default Projects;
