import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Bot,
  Cpu,
  ExternalLink,
  FolderGit2,
  MailCheck,
  ShieldCheck,
  Timer,
} from 'lucide-react';

function PipelineModule({ items, icon: IconComponent, title, subtitle, badge, ariaLabel }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? '');
  const activeItem = items.find((item) => item.id === selectedId) ?? items[0];

  if (!activeItem) return null;

  return (
    <div className="workbench-module">
      <div className="module-head">
        <div>
          <h4>{title}</h4>
          <p>{subtitle}</p>
        </div>
        <span className="module-badge">{badge}</span>
      </div>

      <div className="pipeline-grid" role="tablist" aria-label={ariaLabel}>
        {items.map((item, idx) => {
          const isActive = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`pipeline-step ${isActive ? 'is-active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="step-num">{idx + 1}</span>
              <strong>{item.name}</strong>
            </button>
          );
        })}
      </div>

      <div className="module-inspector">
        <div className="inspector-title">
          <IconComponent size={16} aria-hidden="true" />
          <strong>{activeItem.name}</strong>
          <span>{activeItem.role}</span>
        </div>
        <p>{activeItem.detail}</p>
      </div>
    </div>
  );
}

function BenchmarkVisualizer({ project }) {
  const [metricView, setMetricView] = useState('latency');
  const isLatency = metricView === 'latency';
  const rows = isLatency ? project.metrics.latency1HopMs : project.metrics.ingestRelsPerSec;
  const maxVal = Math.max(...rows.map((r) => r.value));

  return (
    <div className="workbench-module">
      <div className="module-head">
        <div>
          <h4>Matched-resource telemetry (0.5 vCPU, 256 MB RAM)</h4>
          <p>SNAP Epinions dataset with 47,000 nodes and 160,000 relationships.</p>
        </div>
        <div className="segmented-control" role="group" aria-label="Benchmark metric selector">
          <button
            type="button"
            className={isLatency ? 'is-active' : ''}
            onClick={() => setMetricView('latency')}
          >
            1-hop p50 (ms)
          </button>
          <button
            type="button"
            className={!isLatency ? 'is-active' : ''}
            onClick={() => setMetricView('ingest')}
          >
            Ingest (rels/s)
          </button>
        </div>
      </div>

      <div className="telemetry-bars">
        {rows.map((row) => {
          const pct = Math.max(3, Math.round((row.value / maxVal) * 100));
          return (
            <div key={row.db} className="telemetry-row">
              <div className="telemetry-label">
                <strong>{row.db}</strong>
                <span>
                  {isLatency
                    ? `${row.value} ms (p95: ${row.p95} ms)`
                    : `${row.value.toLocaleString()} rels/s (${row.note})`}
                </span>
              </div>
              <div className="telemetry-track" aria-hidden="true">
                <div
                  className="telemetry-fill"
                  style={{ width: `${pct}%`, backgroundColor: row.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="module-note">
        {isLatency
          ? 'Lower is faster. In-memory engines stayed under 1 ms under identical 256 MB Docker limits.'
          : 'Higher is faster. TigerGraph Cloud and ArcadeDB did not finish due to Savanna auth lock-in and 256 MB JVM memory limits.'}
      </p>
    </div>
  );
}

function CogniscanVisualizer({ project }) {
  const [selectedTool, setSelectedTool] = useState(project.tools[0]?.name);
  const activeTool = project.tools.find((t) => t.name === selectedTool) ?? project.tools[0];

  return (
    <div className="workbench-module">
      <div className="module-head">
        <div>
          <h4>Dynamic tool routing</h4>
          <p>Click a tool to inspect how the Groq Llama-3 agent dispatches queries.</p>
        </div>
        <span className="module-badge">Six active tools</span>
      </div>

      <div className="tool-selector-grid">
        {project.tools.map((tool) => (
          <button
            key={tool.name}
            type="button"
            className={`tool-option ${tool.name === activeTool.name ? 'is-active' : ''}`}
            onClick={() => setSelectedTool(tool.name)}
          >
            <strong>{tool.name}</strong>
            <span>{tool.target}</span>
          </button>
        ))}
      </div>

      <div className="module-inspector">
        <div className="inspector-title">
          <Cpu size={16} aria-hidden="true" />
          <strong>{activeTool.name}</strong>
          <span>{activeTool.target}</span>
        </div>
        <p>{activeTool.purpose}</p>
      </div>
    </div>
  );
}

function SequenceModule({ items, icon: IconComponent, title, subtitle, badge }) {
  return (
    <div className="workbench-module">
      <div className="module-head">
        <div>
          <h4>{title}</h4>
          <p>{subtitle}</p>
        </div>
        <span className="module-badge">{badge}</span>
      </div>

      <div className="sequence-grid">
        {items.map((item, idx) => (
          <div key={item.label} className="sequence-item">
            <div className="sequence-item-top">
              <span className="step-num">{item.step ?? idx + 1}</span>
              <IconComponent size={14} aria-hidden="true" />
            </div>
            <strong>{item.label}</strong>
            <p>{item.spec ?? item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisualizer({ project }) {
  switch (project.visualizerType) {
    case 'stockpulse':
      return (
        <PipelineModule
          items={project.pipelineStages}
          icon={Activity}
          title="Eight-node LangGraph replenishment pipeline"
          subtitle="Select a node to inspect how weather covariates, TimesFM 3.0 quantiles, and HITL gates interact."
          badge="pgvector + durable HITL"
          ariaLabel="StockPulse AI 8-node LangGraph pipeline"
        />
      );
    case 'underwriting':
      return (
        <PipelineModule
          items={project.pipelineStages}
          icon={ShieldCheck}
          title="Four-stage intake & triage pipeline"
          subtitle="Select a stage to inspect how SLM grounding and Python rules stay separated."
          badge="Live SSE + Postgres HITL"
          ariaLabel="SLM Underwriting Triage 4-stage pipeline"
        />
      );
    case 'invista':
      return (
        <PipelineModule
          items={project.agentFlow}
          icon={Bot}
          title="Five-stage agent pipeline"
          subtitle="Select an agent step to inspect its role in the reorder decision."
          badge="Human approval gate"
          ariaLabel="INVISTA multi-agent pipeline"
        />
      );
    case 'benchmark':
      return <BenchmarkVisualizer project={project} />;
    case 'cogniscan':
      return <CogniscanVisualizer project={project} />;
    case 'interview':
      return (
        <SequenceModule
          items={project.stages}
          icon={Timer}
          title="Timed interview flow"
          subtitle="Persisted locally via Redux Persist and synced to the interviewer view."
          badge="Dual-tab state"
        />
      );
    case 'email':
      return (
        <SequenceModule
          items={project.pipeline}
          icon={MailCheck}
          title="Inbox processing pipeline"
          subtitle="Guardrails keep fine-tuned GPT-2 generation from triggering auto-reply loops."
          badge="OAuth2 + sender hygiene"
        />
      );
    case 'review':
      return (
        <SequenceModule
          items={project.signals}
          icon={BarChart3}
          title="Analytics pipeline"
          subtitle="Designed to profile large compressed review dumps within tight local memory."
          badge="Amazon Electronics"
        />
      );
    default:
      return null;
  }
}

export function ProjectShowcase({ projects, archiveProjects, selectedId, onSelectId }) {
  const categories = ['All', 'Agentic AI', 'Systems & ML', 'Full-Stack AI'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0] ?? projects[0];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList = category === 'All' ? projects : projects.filter((p) => p.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      onSelectId(nextList[0].id);
    }
  };

  return (
    <section id="work" className="section-block">
      <div className="section-intro">
        <div>
          <h2>Systems &amp; case studies</h2>
          <p>
            Completed AI systems, full-stack products, and infrastructure benchmarks from my GitHub repositories.
          </p>
        </div>

        <div className="filter-group" role="group" aria-label="Filter projects by discipline">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="workbench-shell">
        <div className="workbench-sidebar" role="tablist" aria-label="Completed projects">
          {filteredProjects.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`sidebar-project ${isSelected ? 'is-active' : ''}`}
                onClick={() => onSelectId(project.id)}
              >
                <div className="sidebar-project-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <strong>{project.name}</strong>
                <p>{project.subtitle}</p>
              </button>
            );
          })}
        </div>

        <article className="workbench-detail" role="tabpanel">
          <div className="detail-header">
            <div>
              <div className="detail-meta-row">
                <span>{activeProject.category}</span>
                <span>{activeProject.year}</span>
                {activeProject.live && <span className="live-pill">Live deployment</span>}
              </div>
              <h3>{activeProject.name}</h3>
              <p className="detail-subtitle">{activeProject.subtitle}</p>
            </div>

            <div className="detail-actions">
              {activeProject.live && (
                <a
                  className="action-primary action-sm"
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{activeProject.liveLabel ?? 'Open live demo'}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              <a
                className="action-secondary action-sm"
                href={activeProject.repo}
                target="_blank"
                rel="noreferrer"
              >
                <FolderGit2 size={15} aria-hidden="true" />
                <span>View source</span>
              </a>
            </div>
          </div>

          <div className="detail-prose-grid">
            <div>
              <h4>Why it exists</h4>
              <p>{activeProject.challenge}</p>
            </div>
            <div>
              <h4>How it works</h4>
              <p>{activeProject.architecture}</p>
            </div>
            <div>
              <h4>What it delivers</h4>
              <p>{activeProject.outcome}</p>
            </div>
          </div>

          <ProjectVisualizer key={activeProject.id} project={activeProject} />

          <div className="detail-stack">
            <span>Technologies</span>
            <div className="tag-row">
              {activeProject.stack.map((item) => (
                <span key={item} className="quiet-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>

      <div className="archive-block">
        <h3>More completed builds</h3>
        <div className="archive-row">
          {archiveProjects.map((item) => (
            <a
              key={item.name}
              href={item.repo}
              target="_blank"
              rel="noreferrer"
              className="archive-entry"
            >
              <div className="archive-entry-head">
                <strong>{item.name}</strong>
                <ExternalLink size={14} aria-hidden="true" />
              </div>
              <p>{item.summary}</p>
              <div className="tag-row">
                {item.stack.map((tech) => (
                  <span key={tech} className="quiet-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
