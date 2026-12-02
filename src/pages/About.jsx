import Avatar from '../components/Avatar';
import PageHero from '../components/PageHero';
import { ArrowDownIcon, BookIcon, CloudIcon, MoonIcon, SparkleIcon } from '../components/Icons';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { about, experience, site, skills } from '../data/content';
import './About.css';

// Which icon each fact card shows (the `icon` field in content.js)
const FACT_ICONS = { cloud: <CloudIcon />, book: <BookIcon />, moon: <MoonIcon /> };

/* About: hero → three fact cards → work experience + skills / looking for */
export default function About() {
  useDocumentTitle('About');

  return (
    <>
      {/* About is the one page with the image on the left (Figma) */}
      <PageHero
        kicker="about me"
        title={<>Hi, I’m <span className="highlight">Shyanne</span></>}
        wideTitle
        lead={about.bio}
        aside={<Avatar variant="about" src="/images/chibi2.webp" alt="Chibi illustration of Shyanne coding on a laptop" />}
        asideFirst
      >
        <div className="hero__actions">
          {/* `download` saves the PDF instead of opening it in the tab */}
          <a href={site.resume} className="btn" download>
            download my resume <ArrowDownIcon />
          </a>
        </div>
      </PageHero>

      {/* ---------- Quick facts ---------- */}
      {/* A description list (dl) pairs each title (dt) with its answer (dd) for screen readers */}
      <dl className="section card-grid facts">
        {about.facts.map((fact) => (
          <div key={fact.title} className="card fact">
            <dt className="fact__title">
              {FACT_ICONS[fact.icon]}
              {fact.title}
            </dt>
            <dd className="meta">{fact.text}</dd>
          </div>
        ))}
      </dl>

      {/* ---------- Work experience + Skills / Looking for ---------- */}
      <div className="section about-columns">
        <section className="card about-card" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Work experience</h2>
          <ul className="jobs">
            {experience.map((job) => (
              <li key={`${job.role}-${job.org}`} className="job">
                <SparkleIcon />
                <h3 className="item-title job__role">{job.role}</h3>
                <p className="meta job__dates">{job.dates}</p>
                <p className="job__org">{job.org}</p>
                <p className="card-text job__summary">{job.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card about-card" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">Skills</h2>
          <ul className="tag-list">
            {skills.map((skill) => (
              <li key={skill} className="tag">{skill}</li>
            ))}
          </ul>

          <h2 className="section-title about-card__next">Looking for</h2>
          <p className="card-text">{about.lookingFor}</p>
        </section>
      </div>
    </>
  );
}
