import { useState } from 'react';
import { motion } from 'framer-motion';
import { DONUT_SEGMENTS, HOW_STEPS } from '../../data/biztaskData';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeSlice, setActiveSlice] = useState(0);

  const handleStepSelect = (idx) => {
    setActiveStep(idx);
    setActiveSlice(HOW_STEPS[idx].metricIndex);
  };

  const currentSegment = DONUT_SEGMENTS[activeSlice];

  return (
    <section className="bg-white py-20 md:py-[120px]" id="how">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-[45fr_55fr] md:gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-body text-[13px] font-semibold tracking-[0.16em] text-muted uppercase">
            How it works
          </p>
          <h2 className="mt-6 mb-4 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
            Get Organized in Just a Few Simple Steps
          </h2>
          <p className="max-w-[460px] text-[17px] text-muted">
            Everything you need to get your workspace running smoothly. Set up your team, organize
            your workflow and bring your business operations together.
          </p>

          <ol className="mt-10 list-none">
            {HOW_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <motion.li
                  key={step.num}
                  className={`relative flex cursor-pointer gap-5 rounded-xl border-t border-line px-4 py-[22px] transition-colors last:border-b ${
                    isActive ? 'bg-[#FAF9F6]' : ''
                  }`}
                  onClick={() => handleStepSelect(idx)}
                  onMouseEnter={() => handleStepSelect(idx)}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    className={`grid h-11 w-11 flex-none place-items-center rounded-full font-display text-[13px] font-bold transition-transform duration-200 ${
                      isActive ? 'scale-[1.08] shadow-[0_6px_16px_rgba(41,41,41,0.1)]' : ''
                    }`}
                    style={{ background: step.color }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h3 className="mb-1.5 font-display text-[18px] font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-muted">{step.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>

        <motion.div
          className="relative rounded-[24px] bg-gradient-to-br from-lav to-blue p-7 md:p-14"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="rounded-[16px] bg-white p-8 shadow-[0_20px_50px_rgba(41,41,41,0.08)]"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-display text-[17px] font-bold text-ink">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5M12 7v5l3 2" />
                </svg>
                Incremental Sales
              </div>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-muted"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </div>

            <div className="grid grid-cols-1 items-center justify-items-center gap-7 md:grid-cols-[auto_1fr] md:justify-items-stretch">
              <div className="relative grid h-[200px] w-[200px] place-items-center">
                <svg
                  width="200"
                  height="200"
                  viewBox="0 0 42 42"
                  style={{ transform: 'rotate(-90deg)' }}
                >
                  {DONUT_SEGMENTS.map((seg, idx) => {
                    const isSelected = activeSlice === idx;
                    return (
                      <motion.circle
                        key={seg.label}
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke={seg.color}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setActiveSlice(idx)}
                        onMouseEnter={() => setActiveSlice(idx)}
                        initial={{ pathLength: 0, strokeWidth: 6 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        animate={{
                          strokeWidth: isSelected ? 7.4 : 5.5,
                          opacity: isSelected ? 1 : 0.68,
                        }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    );
                  })}
                </svg>
                <div className="pointer-events-none absolute text-center">
                  <motion.strong
                    key={currentSegment.pct}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="block font-display text-[24px] font-extrabold text-ink"
                  >
                    {currentSegment.pct}
                  </motion.strong>
                  <span className="mt-0.5 block max-w-[96px] text-[11px] leading-[1.25] text-muted">
                    {currentSegment.shortValue} Products
                  </span>
                </div>
              </div>

              <ul className="grid list-none gap-3">
                {DONUT_SEGMENTS.map((seg, idx) => {
                  const isSelected = activeSlice === idx;
                  return (
                    <motion.li
                      key={seg.label}
                      className={`flex cursor-pointer items-start gap-3 rounded-[10px] px-2.5 py-2 text-[12px] tracking-[0.04em] text-muted transition-colors hover:bg-bg ${
                        isSelected ? 'bg-bg' : ''
                      }`}
                      onClick={() => setActiveSlice(idx)}
                      onMouseEnter={() => setActiveSlice(idx)}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.18 }}
                    >
                      <i
                        className="mt-1 h-2.5 w-2.5 flex-none rounded-full"
                        style={{ background: seg.color }}
                      />
                      <div>
                        {seg.label} {seg.pct}
                        <b className="mt-0.5 block font-display text-[16px] font-bold tracking-normal text-ink">
                          {seg.value}
                        </b>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
