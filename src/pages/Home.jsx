import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import PageHero from '../components/PageHero';
import ProjectCard from '../components/ProjectCard';
import { ArrowDownIcon, CloudIcon, SparkleIcon } from '../components/Icons';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { currentRole, highlights, projects } from '../data/content';
import './Home.css';

/* Home: hero → current role + experience cards → featured projects */

const featured = projects.filter((p) => p.featured);
export default function Home() {
  useDocumentTitle(); // no page name on Home → "Portfolio · Shyanne Cortes"

  return (
    <>
      <PageHero
        kicker="head in the clouds, code on the ground"
        title={<>Shyanne<br /><span className="highlight">Cortes</span></>}
        lead="Web & Mobile Computing student at RIT building full-stack web apps. Graduating May 2027 and open to full-stack, software developer and UX roles."
        aside={<Avatar variant="home" src="/images/chibi.webp" alt="Chibi illustration of Shyanne" />}
      >
        <div className="hero__actions">
          {/* Scrolls down to the Featured Projects section (id="featured") on this page */}
          <a href="#featured" className="btn">
            float to my projects <ArrowDownIcon />
          </a>
        </div>
      </PageHero>

      {/* ---------- Current role + Experience & Leadership ---------- */}
      <section className="section card-grid home-cards" aria-label="Experience">
        <article className="card home-card">
          <h2 className="label"><CloudIcon /> Current role</h2>
          <p className="card-title">{currentRole.title}</p>
          <p className="meta">{currentRole.summary}</p>

          {/* One segment per month; filled = months done */}
          <div
            className="progress"
            role="progressbar"
            aria-label="Co-op progress, in months"
            aria-valuemin={0}
            aria-valuemax={currentRole.total}
            aria-valuenow={currentRole.progress}
          >
            {Array.from({ length: currentRole.total }, (_, i) => (
              <span key={i} className={`progress__step ${i < currentRole.progress ? 'is-done' : ''}`} />
            ))}
          </div>
          <p className="meta">{currentRole.dates}</p>
        </article>

        <article className="card home-card">
          <h2 className="label"><SparkleIcon /> Experience &amp; Leadership</h2>
          <ul className="highlights">
            {highlights.map((item) => (
              <li key={item.text} className="highlights__item meta">
                <SparkleIcon />
                <span>{item.text}</span>
                <span className="highlights__date">{item.date}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* ---------- Featured projects ("float to my projects" scrolls here) ---------- */}
      <section id="featured" className="section" aria-labelledby="featured-title">
        <div className="section-header">
          <h2 id="featured-title" className="section-title">Featured Projects</h2>
          <Link to="/projects" className="text-link">see all projects →</Link>
        </div>
        <ul className="project-grid">
          {featured.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} variant="compact" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
