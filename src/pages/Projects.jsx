import { useState } from 'react';
import PageHero from '../components/PageHero';
import ProjectCard from '../components/ProjectCard';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { projects } from '../data/content';
import './Projects.css';

/* Filter buttons — `cat` matches the cat field on each project in content.js */
const FILTERS = [
  { cat: 'all', label: 'All' },
  { cat: 'solo', label: 'Solo projects' },
  { cat: 'team', label: 'Team builds' },
];

/* Projects: hero → filter buttons → every project as a full card */
export default function Projects() {
  useDocumentTitle('Projects');
  const [filter, setFilter] = useState('all');

  // Recalculated on every render — cheap, and always matches the current filter
  const shown = filter === 'all' ? projects : projects.filter((p) => p.cat === filter);

  return (
    <>
      <PageHero
        kicker="things i’ve built"
        title="Projects"
        lead="Team builds and solo projects. Pick a filter to narrow it down."
      />

      <section className="section" aria-label="Projects">
        {/* aria-pressed tells screen readers which filter is on (and styles it in global.css) */}
        <div className="toggle-group" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.cat}
              type="button"
              className="btn btn--toggle"
              aria-pressed={filter === f.cat}
              onClick={() => setFilter(f.cat)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Announces the new count to screen readers when the filter changes */}
        <p className="visually-hidden" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </p>

        {shown.length > 0 ? (
          <ul className="project-grid projects-list">
            {shown.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} variant="full" headingLevel={2} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="card projects-empty">No team builds here yet — check back soon.</p>
        )}
      </section>
    </>
  );
}
