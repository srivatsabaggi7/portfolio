export function ArchitectureBlueprint({ principles }) {
  return (
    <section id="approach" className="section-block">
      <div className="section-intro">
        <h2>Skills &amp; system architecture</h2>
        <p>
          How I combine agentic workflows, validation loops, full-stack serving, and Azure MLOps to keep models
          dependable in production.
        </p>
      </div>

      <div className="principles-grid">
        {principles.map((item) => (
          <article key={item.id} className="principle-cell">
            <h3>{item.title}</h3>
            <p className="principle-summary">{item.summary}</p>
            <p className="principle-examples">
              <span>Applied in: </span>
              {item.examples}
            </p>
            <div className="tag-row">
              {item.stack.map((tech) => (
                <span key={tech} className="quiet-tag">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
