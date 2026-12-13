import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import heroImage from '../assets/hero.jpeg';

export function Hero({ profile, coreSkills, projects, onSelectProject }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const featured = projects.slice(0, 3);

  return (
    <section id="top" className="hero-section">
      <div className="hero-copy">
        <div className="hero-identity">
          <div className="hero-avatar">
            <img src={heroImage} alt="Srivatsa V Baggi" />
          </div>
          <div className="hero-identity-meta">
            <p className="hero-role-line">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.affiliation}</span>
            </p>
            <p className="hero-location-line">
              <MapPin size={13} aria-hidden="true" />
              <span>{profile.location}</span>
            </p>
          </div>
        </div>

        <h1 className="hero-headline">
          AI systems engineered to verify their own work.
        </h1>

        <p className="hero-summary">
          I build multi-agent workflows, self-validating LLM pipelines, and full-stack ML applications that stay
          observable under real production constraints.
        </p>

        <div className="hero-actions">
          <a className="action-primary" href="#work">
            View case studies
          </a>

          <button type="button" className="action-secondary" onClick={handleCopyEmail}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'Email copied' : 'Copy email'}</span>
          </button>

          <a className="action-link" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon size={16} />
            <span>View GitHub</span>
          </a>
        </div>
      </div>

      <aside className="hero-briefing" aria-label="Experience, skills, and featured work summary">
        <div className="briefing-block">
          <div className="briefing-head">
            <h2>Experience</h2>
            <a href="#background">Full timeline</a>
          </div>
          <ul className="briefing-exp-list">
            <li>
              <div>
                <strong>Mphasis</strong>
                <span>Associate Software Engineer, Jul 2026 – Present</span>
              </div>
              <p>Azure data pipelines, applied agentic AI, and enterprise QA</p>
            </li>
            <li>
              <div>
                <strong>Mphasis (Trainee)</strong>
                <span>Jan – Apr 2026</span>
              </div>
              <p>Multi-agent semantic mapping and self-validating LLM codegen</p>
            </li>
            <li>
              <div>
                <strong>Clara Soft Tech</strong>
                <span>MERN &amp; ML Intern, Jul – Oct 2025</span>
              </div>
              <p>FastAPI + Scikit-learn microservices and React/MongoDB UI</p>
            </li>
          </ul>
        </div>

        <div className="briefing-block">
          <div className="briefing-head">
            <h2>Core skills</h2>
            <a href="#approach">How I build</a>
          </div>
          <dl className="briefing-skills">
            {coreSkills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="briefing-block">
          <div className="briefing-head">
            <h2>Featured systems</h2>
            <a href="#work">All {projects.length} projects</a>
          </div>
          <div className="briefing-projects">
            {featured.map((project) => (
              <button
                key={project.id}
                type="button"
                className="briefing-project-btn"
                onClick={() => onSelectProject(project.id)}
              >
                <span>
                  <strong>{project.name}</strong>
                  <small>{project.category}</small>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
