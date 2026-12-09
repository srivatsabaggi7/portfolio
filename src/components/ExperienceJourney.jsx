export function ExperienceJourney({ experience }) {
  return (
    <section id="background" className="section-block">
      <div className="section-intro">
        <h2>Background</h2>
        <p>
          Industry roles and academic grounding across Azure data engineering, enterprise AI automation, and
          full-stack ML delivery.
        </p>
      </div>

      <ol className="timeline-ledger">
        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`} className="ledger-entry">
            <div className="ledger-time">
              <span className="ledger-period">{item.period}</span>
              <span className="ledger-place">{item.location}</span>
            </div>
            <div className="ledger-content">
              <div className="ledger-heading">
                <h3>{item.role}</h3>
                <span>{item.company}</span>
              </div>
              <p>{item.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
