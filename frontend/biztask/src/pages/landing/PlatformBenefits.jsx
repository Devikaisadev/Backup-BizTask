import { PLATFORM_BENEFITS } from '../../data/landingData';

export default function PlatformBenefits() {
  return (
    <section className="benefits-section" id="benefits">
      <div className="wrap">
        <div className="section-head-center">
          <p className="kicker">Platform Benefits</p>
          <h2>Built for Clarity, Accountability, and Scale</h2>
          <p>
            One shared architecture designed to keep leadership, team leads, employees, and clients
            aligned without duplicating tools.
          </p>
        </div>

        <div className="benefits-grid">
          {PLATFORM_BENEFITS.map((item, idx) => (
            <article key={item.title} className="benefit-card">
              <span className="benefit-num" style={{ background: item.accent }}>
                0{idx + 1}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
