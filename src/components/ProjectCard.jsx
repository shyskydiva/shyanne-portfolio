import './ProjectCard.css';

/* One reusable card for a project. Built on the global .card styles.
   - variant="compact" (Home): small image on the left; label, title, tags on the right
   - variant="full" (Projects): image on top; label + date, title, description, tags, links
   - headingLevel: 3 under a section h2 (Home), 2 straight under the page h1 (Projects)
   Props are like function arguments for components. */
export default function ProjectCard({ project, variant = 'compact', headingLevel = 3 }) {
  const { title, label, when, thumb, desc, tags, links } = project; // "destructuring" pulls fields out of the object
  const isFull = variant === 'full';
  const Heading = `h${headingLevel}`; // a tag name in a variable can be used as a component

  return (
    <article className={`card project-card project-card--${variant} ${isFull ? '' : 'card--compact'}`}>
      {/* Screenshot, or the sky gradient as a placeholder until there is one */}
      <div className="project-card__thumb">
        {thumb && <img src={thumb} alt={`Screenshot of ${title}`} loading="lazy" />}
      </div>

      <div className="project-card__body">
        <p className="project-card__meta">
          <span className="project-card__label">{label}</span>
          {isFull && <span className="meta">{when}</span>}
        </p>
        <Heading className="card-title">{title}</Heading>

        {isFull && <p className="card-text">{desc}</p>}

        <ul className="tag-list" aria-label="Built with">
          {tags.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>

        {isFull && (
          <div className="project-card__links">
            {links.map((link) => (
              <a
                key={link.label}
                className="text-link text-link--small"
                href={link.href}
                // external links open in a new tab; rel="noreferrer" is a security best practice
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
