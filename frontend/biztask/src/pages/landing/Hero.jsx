import { useEffect, useState } from 'react';
import {
  DASHBOARD_VIEWS,
  INITIAL_ACTIVITY,
  INITIAL_PROJECTS,
  TASK_BARS,
} from '../../data/landingData';

const HEADLINE_WORDS = ['Where', 'People,', 'Projects', 'and', 'Progress'];

const HERO_PHOTOS = [
  { src: '/hero-crm-1.jpg', alt: 'Team collaborating over a CRM workspace on a laptop' },
  { src: '/hero-crm-2.jpg', alt: 'Client and project lead reviewing milestones together' },
  { src: '/hero-crm-3.jpg', alt: 'Modern bright office workspace for connected teams' },
  { src: '/hero-crm-4.jpg', alt: 'Clean desk workspace with laptop and planning tools' },
  { src: '/hero-crm-5.jpg', alt: 'Minimalist dual-screen workstation for CRM analytics' },
];

const SIDE_GROUPS = [
  { heading: 'OVERVIEW', items: ['Dashboard'] },
  { heading: 'WORKSPACE', items: ['Projects', 'Tasks', 'Team Members', 'Clients'] },
  {
    heading: 'MANAGEMENT',
    items: ['Reviews & Deliverables', 'Meetings & Notes', 'Reports & Analytics'],
  },
  { heading: 'SETTINGS', items: ['Settings'] },
];

const SLIDE_DURATION_MS = 4600;

export default function Hero({ onNavigate, onLoginClick }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const dashboardView = DASHBOARD_VIEWS.Dashboard;

  return (
    <section className="hero" id="top" style={{ paddingBottom: 0 }}>
      <div className="hero-stage">
        <div className="hero-bg-media" aria-hidden="true">
          {HERO_PHOTOS.map((photo, idx) => (
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              className="hero-bg-img"
              style={{
                opacity: idx === slideIndex ? 1 : 0,
                transform: idx === slideIndex ? 'scale(1)' : 'scale(1.04)',
                transition: 'opacity 1.1s ease-in-out, transform 4.8s ease-out',
              }}
            />
          ))}
          <div className="hero-bg-scrim" />
          <div className="hero-bg-bottom-fade" />
        </div>

        <div className="wrap hero-stage-inner">
          <div className="hero-copy">
            <h1>
              {HEADLINE_WORDS.map((word) => (
                <span key={word}>
                  <span className="hero-word-mask">
                    <span className="hero-word">{word}</span>
                  </span>{' '}
                </span>
              ))}
              <span className="hero-word-mask">
                <span className="hero-mark-wrap">
                  <span className="hero-mark-bar" aria-hidden="true" />
                  <span className="hero-mark-text">Come Together.</span>
                </span>
              </span>
            </h1>

            <p>
              From managing everyday tasks to delivering complex projects, BizTask brings your
              entire team together across five dedicated portals to work smarter and stay aligned.
            </p>

            <div className="cta">
              <a
                className="btn btn-primary hero-cta-primary"
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  onLoginClick();
                }}
              >
                <span>Login to Portal</span>
                <span className="cta-arrow" aria-hidden="true" style={{ display: 'inline-flex' }}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
              </a>

              <a
                className="btn btn-ghost"
                href="#how"
                onClick={(e) => onNavigate(e, '#how')}
              >
                <span>How It Works</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="hero-slide-dots" aria-label="Hero background slide progress">
              {HERO_PHOTOS.map((photo, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    className={`hero-slide-pill${isActive ? ' active' : ''}`}
                    aria-label={`Show CRM background ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                  >
                    {isActive && <span className="hero-slide-fill" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="dash-section">
        <div id="dashboard-preview" className="wrap dash-wrap dash-static" aria-hidden="true">
          <div className="browser">
            <div className="bar">
              <div className="bar-dots">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="topnav">
              <img src="/biztask-logo.png" alt="" />
              <nav>
                <span>Dashboard</span>
                <span>Projects</span>
                <span>Tasks</span>
                <span>Team</span>
                <span>Clients</span>
                <span>Reports</span>
              </nav>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ display: 'inline-flex', color: 'var(--muted)' }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4" />
                  </svg>
                </span>
                <div className="user">
                  <div className="av">AR</div>Alex Rivera
                </div>
              </div>
            </div>

            <div className="body">
              <aside className="side">
                {SIDE_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <h6>{group.heading}</h6>
                    {group.items.map((item) => (
                      <div key={item} className={`side-item${item === 'Dashboard' ? ' on' : ''}`}>
                        <i />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </aside>

              <div className="main">
                <div className="welcome">
                  <div>
                    <div className="date">Friday, 18 December 2026</div>
                    <h3>{dashboardView.greeting}</h3>
                    <p>{dashboardView.subtitle}</p>
                  </div>
                  <span className="qa">+ New Task</span>
                </div>

                <div className="kpis">
                  {dashboardView.kpis.map((kpi) => (
                    <div key={kpi.label} className="kpi">
                      <span>{kpi.label}</span>
                      <b>{kpi.value}</b>
                      <em style={{ color: kpi.color }}>{kpi.delta}</em>
                    </div>
                  ))}
                </div>

                <div className="row">
                  <div className="panel">
                    <h4>Project Overview</h4>
                    {INITIAL_PROJECTS.map((proj) => (
                      <div key={proj.name} className="proj">
                        <b>{proj.name}</b>
                        <span>{proj.team}</span>
                        <div className="pb">
                          <i style={{ width: `${proj.progress}%`, background: proj.color }} />
                        </div>
                        <span className="tag" style={{ background: proj.color }}>
                          {proj.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="panel">
                    <h4>Task Distribution</h4>
                    <div className="bars">
                      {TASK_BARS.map((bar) => (
                        <div key={bar.label} className="bar-col">
                          <div
                            className="bar-fill"
                            style={{ height: `${bar.height}%`, background: bar.color }}
                          />
                          <small>{bar.label}</small>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="panel feed">
                    <h4>Recent Activity</h4>
                    {INITIAL_ACTIVITY.map((ev) => (
                      <div key={`${ev.actor}-${ev.action}`} className="ev">
                        <span className="dot" style={{ background: ev.color }} />
                        <span>
                          <b>{ev.actor}</b> {ev.action}
                        </span>
                        <time>{ev.time}</time>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
