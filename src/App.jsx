import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { GitBranch, Link2, Mail, Code2, Database, BrainCircuit, ExternalLink, ChevronRight, Zap, MessageCircle } from 'lucide-react';
import { selectSkills, selectExperience, selectProjects } from './store';
import heroImage from './assets/hero.jpeg';

function App() {
  const skills = useSelector(selectSkills);
  const experience = useSelector(selectExperience);
  const projects = useSelector(selectProjects);
  const resumeURL = `${import.meta.env.BASE_URL}resume.pdf?v=2026-05-30`;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.remove('in-view');
        }
      });
    }, { threshold: 0.12 });

    const nodes = document.querySelectorAll('.bento-card, .section-heading, .hero-heading, .hero-photo');
    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'AI-ML Engineering',
      description: 'Autonomous agents, LLM orchestration, and intelligent workflows.',
      icon: <BrainCircuit size={32} className="icon-scale text-[#121212]" />
    },
    {
      title: 'Web Development',
      description: 'Full-stack MERN applications with scalable architecture.',
      icon: <Code2 size={32} className="icon-scale text-[#121212]" />
    },
    {
      title: 'Conversational Agents',
      description: 'AI-powered chat systems and real-time interaction platforms.',
      icon: <MessageCircle size={32} className="icon-scale text-[#121212]" />
    },
    {
      title: 'Digital Marketing',
      description: 'Data-driven automation and intelligent analytics systems.',
      icon: <Zap size={32} className="icon-scale text-[#5B7C99]" />
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#161618', color: '#F3F4F6' }} className="font-sans">
      
      {/* Navigation */}
      <nav style={{ position: 'fixed', width: '100%', zIndex: 50, top: 0, backgroundColor: 'rgba(22, 22, 24, 0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(196, 169, 130, 0.15)', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '12px 24px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}>
          <div style={{ justifySelf: 'start', fontWeight: 700, color: '#F3F4F6', fontSize: '16px' }}>
            Srivatsa
          </div>
          <div style={{ justifySelf: 'center', display: 'flex', gap: '32px', fontSize: '14px', fontWeight: '600', letterSpacing: '0.5px' }}>
            <a href="#about" style={{ color: '#F3F4F6', textDecoration: 'none', transition: 'color 0.3s ease-in-out' }} onMouseEnter={(e) => e.target.style.color = '#5B7C99'} onMouseLeave={(e) => e.target.style.color = '#F3F4F6'}>About</a>
            <a href="#experience" style={{ color: '#F3F4F6', textDecoration: 'none', transition: 'color 0.3s ease-in-out' }} onMouseEnter={(e) => e.target.style.color = '#5B7C99'} onMouseLeave={(e) => e.target.style.color = '#F3F4F6'}>Experience</a>
            <a href="#projects" style={{ color: '#F3F4F6', textDecoration: 'none', transition: 'color 0.3s ease-in-out' }} onMouseEnter={(e) => e.target.style.color = '#5B7C99'} onMouseLeave={(e) => e.target.style.color = '#F3F4F6'}>Work</a>
          </div>
          <div style={{ justifySelf: 'end', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <a href="https://linkedin.com/in/srivatsa-baggi-94157a216" target="_blank" rel="noopener noreferrer" style={{ color: '#C4A982', textDecoration: 'none', fontWeight: 700, padding: '8px 12px', borderRadius: '8px', border: '1px solid transparent', transition: 'all 0.3s ease-in-out' }} onMouseEnter={(e) => { e.target.style.borderColor = 'rgba(196, 169, 130, 0.3)'; e.target.style.backgroundColor = 'rgba(196, 169, 130, 0.05)'; }} onMouseLeave={(e) => { e.target.style.borderColor = 'transparent'; e.target.style.backgroundColor = 'transparent'; }}>
              LinkedIn
            </a>
            <a href="https://github.com/srivatsabaggi7" target="_blank" rel="noopener noreferrer" style={{ color: '#5B7C99', textDecoration: 'none', fontWeight: 700, padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(91, 124, 153, 0.3)', transition: 'all 0.3s ease-in-out' }} onMouseEnter={(e) => { e.target.style.borderColor = 'rgba(91, 124, 153, 0.6)'; e.target.style.backgroundColor = 'rgba(91, 124, 153, 0.08)'; }} onMouseLeave={(e) => { e.target.style.borderColor = 'rgba(91, 124, 153, 0.3)'; e.target.style.backgroundColor = 'transparent'; }}>
              GitHub
            </a>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '128px 24px 96px' }}>
        
        {/* Hero Section */}
        <section style={{ marginBottom: '128px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr minmax(280px, 360px)', gap: '48px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h1 className="hero-heading" style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: '800', letterSpacing: '-0.02em', lineHeight: '1.05', marginBottom: '12px' }}>
                  Srivatsa V Baggi
                </h1>
                <h2 className="hero-heading" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)', fontWeight: '600', color: '#A1A1AA', lineHeight: '1.4', marginBottom: '12px', maxWidth: '900px' }}>
                  Product Engineer & AI Systems Architect — I design and deliver AI-driven products and resilient web platforms that create measurable business value.
                </h2>
              </div>
              <p style={{ maxWidth: '800px', fontSize: '18px', color: '#A1A1AA', lineHeight: '1.8' }}>
                I design, build, and launch modern experiences with scalable MERN stacks, autonomous workflows, and cloud-native automation. Specialized in agentic AI and full-stack product architecture.
              </p>
              <div style={{ display: 'flex', gap: '16px', paddingTop: '16px', flexWrap: 'wrap' }}>
                <a href="mailto:srivatsabaggi7@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#121212', color: '#FFFFFF', padding: '12px 24px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.3s', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.boxShadow = '4px 4px 0px #121212'} onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
                  <Mail size={18} className="icon-scale" />Let's talk about your product
                </a>
                <a href={resumeURL} download target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', color: '#121212', padding: '12px 24px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.3s', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.borderColor = '#121212'} onMouseLeave={(e) => e.target.style.borderColor = '#E5E5E5'}>
                  <ExternalLink size={16} className="icon-scale" /> Resume — Download
                </a>
                <a href="https://github.com/srivatsabaggi7" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', color: '#121212', padding: '12px 24px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.3s', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.borderColor = '#121212'} onMouseLeave={(e) => e.target.style.borderColor = '#E5E5E5'}>
                  View Work — GitHub
                </a>
              </div>
            </div>
            <div style={{ border: '1px solid #E5E5E5', borderRadius: '24px', overflow: 'hidden', padding: '8px', backgroundColor: '#FFFFFF', boxShadow: '0 28px 80px rgba(18, 18, 18, 0.08)' }}>
              <img src={heroImage} alt="Portrait of Srivatsa Baggi" className="hero-photo" />
            </div>
          </div>
        </section>

        {/* Services - Bento Grid */}
        <section id="about" style={{ marginBottom: '128px' }}>
          <div style={{ marginBottom: '48px' }}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 'bold', letterSpacing: '-0.02em', marginBottom: '16px' }}>Services</h2>
            <p style={{ fontSize: '18px', color: '#6C757D', maxWidth: '600px' }}>Specialized capabilities across AI-first engineering and modern web systems.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {services.map((service, idx) => (
              <div key={idx} className="bento-card" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '12px', padding: '32px', transition: 'all 0.5s cubic-bezier(.2,.9,.2,1)', cursor: 'pointer', display: 'flex', flexDirection: 'column', transitionDelay: `${idx * 80}ms` }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '4px 4px 0px #121212'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ marginBottom: '24px' }}>{service.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', letterSpacing: '-0.01em', marginBottom: '12px' }}>{service.title}</h3>
                <p style={{ fontSize: '14px', color: '#6C757D', lineHeight: '1.6' }}>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills - Bento Grid */}
        <section style={{ marginBottom: '128px' }}>
          <div style={{ marginBottom: '48px' }}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 'bold', letterSpacing: '-0.02em', marginBottom: '16px' }}>Technical Arsenal</h2>
            <p style={{ fontSize: '18px', color: '#6C757D', maxWidth: '600px' }}>Technologies and frameworks powering modern, scalable solutions.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bento-card" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '12px', padding: '32px', transition: 'all 0.5s cubic-bezier(.2,.9,.2,1)', cursor: 'pointer', display: 'flex', flexDirection: 'column', transitionDelay: `${idx * 60}ms` }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '4px 4px 0px #121212'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <h4 style={{ fontSize: '18px', fontWeight: 'bold', letterSpacing: '-0.01em', marginBottom: '24px' }}>{skillGroup.category}</h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {skillGroup.items.map((item, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#6C757D' }}>
                      <div style={{ width: '6px', height: '6px', backgroundColor: '#121212', borderRadius: '50%', flexShrink: 0 }}></div> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience - Timeline Section */}
        <section id="experience" style={{ marginBottom: '128px' }}>
          <div style={{ marginBottom: '48px' }}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 'bold', letterSpacing: '-0.02em', marginBottom: '16px' }}>Experience</h2>
            <p style={{ fontSize: '18px', color: '#6C757D', maxWidth: '600px' }}>Professional background in full-stack development and AI engineering.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '900px' }}>
            {experience.map((job, idx) => (
              <div key={idx} className="bento-card" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '12px', padding: '32px', transition: 'all 0.5s cubic-bezier(.2,.9,.2,1)', cursor: 'pointer', transitionDelay: `${idx * 80}ms` }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '4px 4px 0px #121212'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  <div>
                    <h4 style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '-0.01em' }}>{job.role}</h4>
                    <p style={{ fontSize: '14px', color: '#6C757D' }}>@ {job.company} • {job.location}</p>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#121212' }}>{job.duration}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {job.points.map((point, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', color: '#6C757D', lineHeight: '1.6' }}>
                      <span style={{ color: '#121212', fontWeight: 'bold', flexShrink: 0 }}>▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects - Bento Grid */}
        <section id="projects" style={{ marginBottom: '48px' }}>
          <div style={{ marginBottom: '48px' }}>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 'bold', letterSpacing: '-0.02em', marginBottom: '16px' }}>Featured Projects</h2>
            <p style={{ fontSize: '18px', color: '#6C757D', maxWidth: '600px' }}>Architected and engineered autonomous systems and full-stack applications.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {projects.map((project, idx) => (
              <div key={idx} className="bento-card" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '12px', padding: '32px', transition: 'all 0.5s cubic-bezier(.2,.9,.2,1)', cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transitionDelay: `${idx * 80}ms` }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '4px 4px 0px #121212'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <BrainCircuit size={28} color="#121212" className="icon-scale" />
                    <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: '#6C757D', cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s', display: 'inline-flex', alignItems: 'center', gap: '8px' }} onMouseEnter={(e) => e.target.style.color = '#121212'} onMouseLeave={(e) => e.target.style.color = '#6C757D'}>
                      <ExternalLink size={20} className="icon-scale" />
                      <span style={{ fontSize: '13px', color: '#6C757D' }}>Repo</span>
                    </a>
                  </div>
                  <h4 style={{ fontSize: '18px', fontWeight: 'bold', letterSpacing: '-0.01em', marginBottom: '12px' }}>{project.name}</h4>
                  <p style={{ fontSize: '14px', color: '#6C757D', lineHeight: '1.6', marginBottom: '24px' }}>
                    {project.description}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{ fontSize: '12px', fontWeight: '600', color: '#121212', backgroundColor: '#F8F9FA', border: '1px solid #E5E5E5', padding: '6px 12px', borderRadius: '6px' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #E5E5E5', padding: '48px 24px', marginTop: '64px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#121212', marginBottom: '12px' }}>Let's connect</p>
              <div style={{ display: 'flex', gap: '24px' }}>
                <a href="https://github.com/srivatsabaggi7" target="_blank" rel="noreferrer" style={{ color: '#6C757D', cursor: 'pointer', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = '#121212'} onMouseLeave={(e) => e.target.style.color = '#6C757D'}>
                  <GitBranch size={22} />
                </a>
                <a href="https://linkedin.com/in/srivatsa-baggi-94157a216" target="_blank" rel="noreferrer" style={{ color: '#6C757D', cursor: 'pointer', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = '#121212'} onMouseLeave={(e) => e.target.style.color = '#6C757D'}>
                  <Link2 size={22} />
                </a>
              </div>
            </div>
            <p style={{ fontSize: '14px', color: '#6C757D' }}>
              Built with React & Tailwind CSS. © 2026 Srivatsa V Baggi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
