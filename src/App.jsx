import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  Database,
  Download,
  GitBranch,
  Layers3,
  Link2,
  Mail,
  Play,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { selectExperience, selectProjects, selectSkills } from './store';
import heroImage from './assets/hero.jpeg';

const icons = {
  BrainCircuit,
  Code2,
  Database,
  Layers3,
};

const capabilityCopy = {
  'AI & Machine Learning': {
    kicker: 'Agentic workflows',
    summary:
      'I build agentic workflows, LLM pipelines, and ML services that connect predictive logic to product decisions.',
  },
  'Web Architecture': {
    kicker: 'Product systems',
    summary:
      'I build MERN and FastAPI applications with clean state, authentication, dashboards, and production-ready UI.',
  },
  'Data & Cloud': {
    kicker: 'MLOps delivery',
    summary:
      'I connect Azure, Databricks, SQL validation, and DevOps practices so AI systems can survive production constraints.',
  },
  'Languages & Databases': {
    kicker: 'Implementation base',
    summary:
      'I move comfortably across Python, TypeScript/JavaScript, SQL, and document/data stores used in full-stack AI products.',
  },
};

function App() {
  const skills = useSelector(selectSkills);
  const experience = useSelector(selectExperience);
  const projects = useSelector(selectProjects);
  const [activeSkill, setActiveSkill] = useState(skills[0]?.category ?? '');
  const [activeProject, setActiveProject] = useState(0);
  const resumeURL = `${import.meta.env.BASE_URL}resume.pdf?v=2026-06-19`;

  const selectedSkill = useMemo(
    () => skills.find((skill) => skill.category === activeSkill) ?? skills[0],
    [activeSkill, skills],
  );
  const selectedProject = projects[activeProject] ?? projects[0];
  const SkillIcon = icons[selectedSkill?.icon] ?? BrainCircuit;

  return (
    <div className="app-shell">
      <div className="spotlight" aria-hidden="true" />

      <nav className="top-nav" aria-label="Primary navigation">
        <a className="brand-lockup" href="#top" aria-label="Srivatsa V Baggi home">
          <span className="brand-mark">SB</span>
          <span>Srivatsa V Baggi</span>
        </a>
        <div className="nav-links">
          <a href="#capabilities">Capabilities</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </div>
        <div className="nav-actions">
          <a href="https://github.com/srivatsabaggi7" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitBranch size={18} />
          </a>
          <a
            href="https://linkedin.com/in/srivatsa-baggi-94157a216"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Link2 size={18} />
          </a>
          <a className="nav-resume" href={resumeURL} download>
            <Download size={17} />
            Resume
          </a>
        </div>
      </nav>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="availability-pill">
              <span className="pulse-dot" />
              AI/ML engineer turning complex systems into usable products
            </div>
            <h1>Hi, I’m Srivatsa. I build AI products that feel clear, useful, and production-ready.</h1>
            <p>
              I work across agentic AI, MERN dashboards, model-serving APIs, and Azure-backed MLOps so teams can move
              from a promising idea to something people can actually trust and use.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="mailto:srivatsabaggi7@gmail.com">
                <Mail size={18} />
                Let's talk
              </a>
              <a className="secondary-button" href="#projects">
                <Play size={18} />
                See projects
              </a>
              <a className="ghost-button" href={resumeURL} download>
                <Download size={18} />
                Download resume
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Portfolio introduction panel">
            <div className="portrait-frame">
              <img src={heroImage} alt="Srivatsa Baggi" />
              <div className="portrait-badge">
                <ShieldCheck size={16} />
                Open to AI product and software engineering roles
              </div>
            </div>
            <div className="visitor-card">
              <span>What I bring</span>
              <h2>AI depth with full-stack delivery.</h2>
              <p>
                I can design the agent workflow, expose it through a clean interface, and think through deployment,
                validation, and user trust.
              </p>
              <div className="visitor-card-grid">
                <div>
                  <strong>Agentic AI</strong>
                  <span>LLM workflows, tool use, validation loops</span>
                </div>
                <div>
                  <strong>Product UI</strong>
                  <span>Dashboards, auth, state, user flows</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="signal-grid" aria-label="Career highlights">
          <div>
            <strong>AI</strong>
            <span>Agents, LLMs, forecasting, ML microservices</span>
          </div>
          <div>
            <strong>MERN</strong>
            <span>React, Node, Express, Redux Toolkit</span>
          </div>
          <div>
            <strong>Cloud</strong>
            <span>Azure, AWS (Fundamentals), GCP (Fundamentals) </span>
          </div>
        </section>

        <section id="capabilities" className="section-block">
          <div className="section-kicker">
            <Zap size={18} />
            Technical command center
          </div>
          <div className="section-heading-row">
            <h2>How I can help a team build.</h2>
            <p>
              I’m strongest where AI systems need to become dependable product experiences, not just notebooks or
              demos.
            </p>
          </div>

          <div className="capability-layout">
            <div className="capability-tabs" role="tablist" aria-label="Capability groups">
              {skills.map((skill) => {
                const Icon = icons[skill.icon] ?? Layers3;
                const isActive = skill.category === activeSkill;
                return (
                  <button
                    key={skill.category}
                    className={isActive ? 'active' : ''}
                    onClick={() => setActiveSkill(skill.category)}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <Icon size={20} />
                    <span>{skill.category}</span>
                    <ChevronRight size={18} />
                  </button>
                );
              })}
            </div>

            <div className="capability-panel" role="tabpanel">
              <div className="panel-icon">
                <SkillIcon size={34} />
              </div>
              <span>{capabilityCopy[selectedSkill.category]?.kicker}</span>
              <h3>{selectedSkill.category}</h3>
              <p>{capabilityCopy[selectedSkill.category]?.summary}</p>
              <div className="tech-cloud">
                {selectedSkill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-block">
          <div className="section-kicker">
            <Rocket size={18} />
            Featured builds
          </div>
          <div className="section-heading-row">
            <h2>Projects that show the kind of problems I like solving.</h2>
            <p>
              Each build connects intelligence, interface, and decision support in a practical workflow.
            </p>
          </div>

          <div className="project-stage">
            <div className="project-picker" aria-label="Featured projects">
              {projects.map((project, index) => (
                <button
                  key={project.name}
                  className={index === activeProject ? 'active' : ''}
                  onClick={() => setActiveProject(index)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {project.name}
                </button>
              ))}
            </div>

            <article className="project-feature">
              <div className="project-feature-top">
                <BrainCircuit size={32} />
                <a href={selectedProject.link} target="_blank" rel="noreferrer">
                  Repo
                  <ArrowUpRight size={18} />
                </a>
              </div>
              <h3>{selectedProject.name}</h3>
              <p>{selectedProject.description}</p>
              <div className="project-impact">
                {selectedProject.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <span>{highlight.label}</span>
                    <strong>{highlight.value}</strong>
                  </div>
                ))}
              </div>
              <div className="tech-cloud compact">
                {selectedProject.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="experience" className="section-block">
          <div className="section-kicker">
            <BriefcaseBusiness size={18} />
            Experience timeline
          </div>
          <div className="section-heading-row">
            <h2>Recent work that shaped how I build.</h2>
            <p>Enterprise AI automation, model-serving services, dashboards, cloud validation, and delivery discipline.</p>
          </div>

          <div className="timeline">
            {experience.map((job) => (
              <article key={`${job.company}-${job.role}`} className="timeline-card">
                <div className="timeline-marker" />
                <div className="timeline-meta">
                  <span>{job.duration}</span>
                  <strong>{job.location}</strong>
                </div>
                <div className="timeline-body">
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-band">
          <div>
            <span>Open to collaborations, product roles, and AI systems work.</span>
            <h2>Let's build something that feels useful the first time someone opens it.</h2>
          </div>
          <a className="primary-button" href="mailto:srivatsabaggi7@gmail.com">
            <Mail size={18} />
            Email me
          </a>
        </section>
      </main>
    </div>
  );
}

export default App;
