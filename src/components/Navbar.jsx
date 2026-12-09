import { Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Navbar({ profile, resumeUrl }) {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand-name" href="#top">
          {profile.name}
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#background">Background</a>
        </nav>

        <div className="nav-actions">
          <a
            className="nav-icon-btn"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            className="nav-icon-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>
          <a className="nav-cv-btn" href={resumeUrl} download="Srivatsa_V_Baggi_Resume.pdf">
            <Download size={15} />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
