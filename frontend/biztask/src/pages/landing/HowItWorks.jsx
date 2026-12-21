import { useState } from 'react';
import { DONUT_SEGMENTS, HOW_STEPS } from '../../data/landingData';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeSlice, setActiveSlice] = useState(0);

  const handleStepSelect = (idx) => {
    setActiveStep(idx);
    setActiveSlice(HOW_STEPS[idx].metricIndex);
  };

  const currentSegment = DONUT_SEGMENTS[activeSlice];

  return (
    <section className="how" id="how">
      <div className="wrap split">
        <div>
          <p className="kicker">How it works</p>
          <h2>Get Organized in Just a Few Simple Steps</h2>
          <p className="lead">
            Everything you need to get your workspace running smoothly. Set up your team, organize
            your workflow and bring your business operations together.
          </p>

          <ol className="steps">
            {HOW_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <li
                  key={step.num}
                  className={`step${isActive ? ' active' : ''}`}
                  onClick={() => handleStepSelect(idx)}
                  onMouseEnter={() => handleStepSelect(idx)}
                >
                  <div className="ic" style={{ background: step.color }}>
                    {step.num}
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="viz">
          <div className="card">
            <div className="card-h">
              <div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5M12 7v5l3 2" />
                </svg>
                Operational Overview
              </div>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </div>

            <div className="chart">
              <div className="donut-wrap">
                <svg
                  width="200"
                  height="200"
                  viewBox="0 0 42 42"
                  style={{ transform: 'rotate(-90deg)' }}
                >
                  {DONUT_SEGMENTS.map((seg, idx) => {
                    const isSelected = activeSlice === idx;
                    return (
                      <circle
                        key={seg.label}
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke={seg.color}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        strokeWidth={isSelected ? 7.4 : 5.5}
                        opacity={isSelected ? 1 : 0.68}
                        style={{
                          cursor: 'pointer',
                          transition: 'stroke-width 0.3s ease, opacity 0.3s ease',
                        }}
                        onClick={() => setActiveSlice(idx)}
                        onMouseEnter={() => setActiveSlice(idx)}
                      />
                    );
                  })}
                </svg>
                <div className="donut-center">
                  <strong>{currentSegment.pct}</strong>
                  <span>{currentSegment.shortValue}</span>
                </div>
              </div>

              <ul className="legend">
                {DONUT_SEGMENTS.map((seg, idx) => {
                  const isSelected = activeSlice === idx;
                  return (
                    <li
                      key={seg.label}
                      className={isSelected ? 'active' : ''}
                      onClick={() => setActiveSlice(idx)}
                      onMouseEnter={() => setActiveSlice(idx)}
                    >
                      <i style={{ background: seg.color }} />
                      <div>
                        {seg.label} {seg.pct}
                        <b>{seg.value}</b>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
