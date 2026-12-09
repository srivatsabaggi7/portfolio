import { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  selectArchiveProjects,
  selectCertifications,
  selectCoreSkills,
  selectExperience,
  selectPrinciples,
  selectProfile,
  selectProjects,
} from './store';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { ExperienceJourney } from './components/ExperienceJourney';
import { CredentialsAndFooter } from './components/CredentialsAndFooter';

function App() {
  const profile = useSelector(selectProfile);
  const coreSkills = useSelector(selectCoreSkills);
  const principles = useSelector(selectPrinciples);
  const projects = useSelector(selectProjects);
  const archiveProjects = useSelector(selectArchiveProjects);
  const experience = useSelector(selectExperience);
  const certifications = useSelector(selectCertifications);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id ?? 'invista');

  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf?v=2026-12-09`;

  const handleJumpToProject = (projectId) => {
    setSelectedProjectId(projectId);
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="site-frame">
      <Navbar profile={profile} resumeUrl={resumeUrl} />
      <main className="site-main">
        <Hero
          profile={profile}
          coreSkills={coreSkills}
          projects={projects}
          onSelectProject={handleJumpToProject}
        />
        <ProjectShowcase
          projects={projects}
          archiveProjects={archiveProjects}
          selectedId={selectedProjectId}
          onSelectId={setSelectedProjectId}
        />
        <ArchitectureBlueprint principles={principles} />
        <ExperienceJourney experience={experience} />
        <CredentialsAndFooter
          certifications={certifications}
          profile={profile}
          resumeUrl={resumeUrl}
        />
      </main>
    </div>
  );
}

export default App;
