export default function FinalCta({ onLoginClick, onNavigate }) {
  return (
    <section className="final-cta-section" id="contact">
      <div className="wrap">
        <div className="final-cta-card">
          <div className="final-cta-copy">
            <p className="kicker kicker-dark">Get Started with BizTask</p>
            <h2>Ready to Bring Your Teams, Tasks, and Clients Together?</h2>
            <p>
              Sign in to access your role-specific BizTask portal or review the platform workflow.
            </p>
          </div>
          <div className="final-cta-actions">
            <a
              href="/login"
              className="btn btn-accent"
              onClick={(e) => {
                e.preventDefault();
                onLoginClick();
              }}
            >
              <span>Login to Portal</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#how"
              className="btn btn-outline-light"
              onClick={(e) => onNavigate(e, '#how')}
            >
              How It Works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
