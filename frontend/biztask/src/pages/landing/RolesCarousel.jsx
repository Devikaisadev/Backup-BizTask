import { useCallback, useEffect, useState } from 'react';
import { ROLES } from '../../data/landingData';

function RoleIcon({ id }) {
  switch (id) {
    case 'super-admin':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        </svg>
      );
    case 'admin':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'team-lead':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.6 3.5 5.2" />
        </svg>
      );
    case 'employee':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7" />
        </svg>
      );
    case 'client':
    default:
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 5h16v11H9l-5 4z" />
        </svg>
      );
  }
}

function getCircularOffset(index, activeIndex, total) {
  const half = Math.floor(total / 2);
  return ((index - activeIndex + total + half) % total) - half;
}

export default function RolesCarousel() {
  const [active, setActive] = useState(0);
  const [viewMode, setViewMode] = useState('carousel');
  const [autoPlay, setAutoPlay] = useState(true);
  const [spread, setSpread] = useState(290);

  useEffect(() => {
    const updateSpread = () => {
      if (window.innerWidth < 640) setSpread(150);
      else if (window.innerWidth < 960) setSpread(220);
      else setSpread(290);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread);
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % ROLES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + ROLES.length) % ROLES.length);
  }, []);

  useEffect(() => {
    if (viewMode !== 'carousel' || !autoPlay) return undefined;
    const timer = setInterval(goNext, 2600);
    return () => clearInterval(timer);
  }, [viewMode, autoPlay, goNext]);

  const handleKeyDown = (e) => {
    if (viewMode !== 'carousel') return;
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  return (
    <section
      id="roles"
      className="roles-section"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      style={{ outline: 'none' }}
    >
      <div className="wrap">
        <div className="roles-head">
          <p className="kicker">Five roles in one platform</p>
          <h2>Five Connected Experiences in One Platform.</h2>
          <p>
            Every role has a dedicated space to manage responsibilities, collaborate effectively and
            stay connected to the bigger picture.
          </p>
        </div>

        <div className="roles-controls-bar">
          <div className="role-tabs" role="tablist" aria-label="Select role experience">
            {ROLES.map((role, idx) => {
              const isSelected = active === idx;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`role-tab${isSelected ? ' active' : ''}`}
                  onClick={() => setActive(idx)}
                >
                  {isSelected && <span className="role-tab-bg" aria-hidden="true" />}
                  <span>{role.title}</span>
                </button>
              );
            })}
          </div>

          <div className="carousel-actions">
            {viewMode === 'carousel' && (
              <>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous role"
                  onClick={goPrev}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next role"
                  onClick={goNext}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={autoPlay ? 'Pause autoplay' : 'Start autoplay'}
                  title={autoPlay ? 'Pause autoplay' : 'Resume autoplay'}
                  onClick={() => setAutoPlay((v) => !v)}
                >
                  {autoPlay ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  )}
                </button>
              </>
            )}

            <button
              type="button"
              className="view-toggle"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode((m) => (m === 'carousel' ? 'grid' : 'carousel'))}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              {viewMode === 'carousel' ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                  </svg>{' '}
                  Grid view
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>{' '}
                  Carousel view
                </>
              )}
            </button>
          </div>
        </div>

        {viewMode === 'carousel' ? (
          <div>
            <div className="carousel-stage">
              {ROLES.map((role, idx) => {
                const offset = getCircularOffset(idx, active, ROLES.length);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;

                const xPos =
                  absOffset === 0
                    ? 0
                    : absOffset === 1
                      ? offset * spread
                      : offset * (spread * 0.86);

                const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.75;
                const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.42;
                const rotateY = offset * -11;
                const zIndex = 10 - absOffset * 3;

                return (
                  <article
                    key={role.id}
                    className={`carousel-card${isCenter ? ' is-center' : ''}`}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translateX(${xPos}px) scale(${scale}) perspective(900px) rotateY(${rotateY}deg)`,
                      transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
                    }}
                    onClick={() => {
                      if (!isCenter) setActive(idx);
                    }}
                  >
                    <div>
                      <div className="ic" style={{ background: role.bg }}>
                        <RoleIcon id={role.id} />
                      </div>
                      <h3>{role.title}</h3>
                      <p>{role.description}</p>
                    </div>

                    <div className="role-meta">
                      {role.highlights.map((chip) => (
                        <span key={chip} className="role-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="carousel-dots" aria-label="Carousel pagination">
              {ROLES.map((role, idx) => (
                <button
                  key={role.id}
                  type="button"
                  aria-label={`Focus ${role.title}`}
                  className={`carousel-dot${active === idx ? ' active' : ''}`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="roles">
            {ROLES.map((role, idx) => {
              const isSelected = active === idx;
              return (
                <article
                  key={role.id}
                  className={`role${isSelected ? ' active' : ''}`}
                  onClick={() => setActive(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <div>
                    <div className="ic" style={{ background: role.bg }}>
                      <RoleIcon id={role.id} />
                    </div>
                    <h3>{role.title}</h3>
                    <p>{role.description}</p>
                  </div>

                  <div className="role-meta">
                    {role.highlights.map((chip) => (
                      <span key={chip} className="role-chip">
                        {chip}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
