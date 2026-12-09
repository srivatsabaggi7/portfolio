import { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function CredentialsAndFooter({ certifications, profile, resumeUrl }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <section className="section-block">
        <div className="section-intro">
          <h2>Certifications</h2>
          <p>Focused credentials in Model Context Protocol, agentic workflows, and applied cloud ML.</p>
        </div>

        <ul className="cert-ledger">
          {certifications.map((cert) => (
            <li key={cert.name} className="cert-row">
              <strong>{cert.name}</strong>
              <span>{cert.issuer}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="closing-band">
        <div className="closing-inner">
          <div className="closing-copy">
            <h2>Let us build something dependable.</h2>
            <p>
              Based in {profile.location}. Open to conversations on agentic AI systems, ML infrastructure, and
              full-stack product engineering.
            </p>
          </div>

          <div className="closing-actions">
            <a className="closing-btn-light" href={`mailto:${profile.email}`}>
              <Mail size={16} aria-hidden="true" />
              <span>Send email</span>
            </a>

            <button type="button" className="closing-btn-outline" onClick={copyEmail}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? 'Email copied' : profile.email}</span>
            </button>

            <a
              className="closing-btn-outline"
              href={resumeUrl}
              download="Srivatsa_V_Baggi_Resume.pdf"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div className="closing-meta">
          <span>{profile.name}</span>
          <div className="closing-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
