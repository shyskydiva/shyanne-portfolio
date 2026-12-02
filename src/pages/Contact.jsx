import { useState } from 'react';
import PageHero from '../components/PageHero';
import { ChevronDownIcon, CloudIcon, GitHubIcon, LinkedInIcon, MailIcon, SendIcon } from '../components/Icons';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { site } from '../data/content';
import './Contact.css';

/* The three link cards under the hero — built from the links in content.js */
const LINKS = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: <MailIcon /> },
  { label: 'LinkedIn', value: site.linkedin.replace('https://www.linkedin.com', ''), href: site.linkedin, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', value: site.github.replace('https://github.com/', ''), href: site.github, icon: <GitHubIcon />, external: true },
];

// Must match TOPICS in public/api/contact.php
const TOPICS = ['A full-time role', 'A project collaboration', 'Just saying hi', 'Something else'];

/* Contact: hero + link cards on the left, the "Send a little cloud" form on the right */
export default function Contact() {
  useDocumentTitle('Contact');

  // 'idle' → 'sending' → 'sent' or 'error'
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser's full-page form submit
    const form = event.currentTarget;
    setStatus('sending');

    try {
      const response = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))), // { name, email, topic, message }
      });
      if (!response.ok) throw new Error(`Server responded ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const form = (
    <section className="card contact-form" aria-labelledby="form-title">
      <h2 id="form-title" className="section-title contact-form__title">
        Send a little cloud <CloudIcon />
      </h2>

      {/* Native required / type="email" checks run before handleSubmit */}
      <form className="form" onSubmit={handleSubmit}>
        {/* Spam trap: hidden from people and screen readers, but bots fill it in,
            and contact.php quietly drops any message where it isn't empty */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="website">Leave this empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="name">Your name</label>
          <input className="input" id="name" name="name" autoComplete="name" placeholder="Jordan Lee" required />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="topic">What’s it about?</label>
          <div className="select">
            <select className="input" id="topic" name="topic" defaultValue={TOPICS[0]}>
              {TOPICS.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
            <ChevronDownIcon />
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="message">Message</label>
          <textarea className="input" id="message" name="message" placeholder="Hi Shyanne!" required />
        </div>

        <button type="submit" className="btn btn--block" disabled={status === 'sending'}>
          {status === 'sending' ? 'sending…' : 'send it off'} <SendIcon />
        </button>

        {/* role="status" reads the result out to screen readers */}
        <p className="contact-form__status" role="status">
          {status === 'sent' && 'Your little cloud is on its way! I’ll get back to you soon.'}
          {status === 'error' && (
            <>Something went wrong sending that. You can email me directly at <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.</>
          )}
        </p>
      </form>
    </section>
  );

  return (
    <PageHero
      kicker="say hello"
      kickerIcon={<CloudIcon />}
      title={<>Let’s<br /><span className="highlight">float</span> some<br />ideas</>}
      lead="I'm looking for full-time full-stack, software developer and UX roles starting May 2027. Send a note and I'll get back to you soon."
      aside={form}
    >
      <ul className="contact-links">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              className="card card--compact contact-link"
              href={link.href}
              // external links open in a new tab; rel="noreferrer" is a security best practice
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="contact-link__icon" aria-hidden="true">{link.icon}</span>
              <span className="contact-link__text">
                <span className="contact-link__label">{link.label}</span>
                <span className="item-title">{link.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </PageHero>
  );
}
