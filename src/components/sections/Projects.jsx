
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
  image: typeof project.image === 'string' ? project.image.trim() : '',
  repo: getProjectRepo(project),
  technologies: normalizeProjectTechnologies(project),
});

// DevSecOps project
const devSecOpsProject = normalizeProject({
  id: 'devsecops-project',
  title: 'End-to-End DevSecOps Pipeline',
  description:
    'Implemented an end-to-end DevSecOps pipeline integrating CI/CD automation, security scanning, Docker containerization, Kubernetes deployment, GitOps with Argo CD, and monitoring using Prometheus and Grafana.',
  image: '/assets/projects/Neon%20DevSecOps%20Kubernetes%20Pipeline.png',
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
  const { t } = useLanguage();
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
      className="section relative bg-[#020617] py-20 text-white"
    >
      <div className="container relative z-10 mx-auto px-8">
        <div className="section-header animate-up mb-16 text-center">
          <span className="section-subtitle mb-2 block font-mono text-sm font-bold uppercase tracking-widest text-cyan-400">
            {t.projects.subtitle}
          </span>

          <h2 className="section-title mb-4 text-4xl font-black tracking-tight text-white drop-shadow-md md:text-5xl">
            {t.projects.title}
          </h2>
        </div>

        <div className="projects-grid grid grid-cols-1 gap-8 animate-up md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-70">
              <span className="mb-4 animate-pulse text-4xl text-cyan-500">
                ...
              </span>

              <p className="font-mono text-sm uppercase tracking-widest text-cyan-400">
                {t.projects.loadingText}
              </p>
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-70">
              <p className="font-mono text-sm uppercase tracking-widest text-cyan-400">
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
      </div>

      <ProjectModal
        project={activeProject}
        onClose={handleCloseProject}
      />
    </section>
  );
};

export default Projects;
