import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import ProjectOverviewCard from './hero/ProjectOverviewCard';
import TaskNotificationCard from './hero/TaskNotificationCard';
import TeamActivityCard from './hero/TeamActivityCard';
import DashboardPreview from './DashboardPreview';

const HEADLINE_WORDS = ['Where', 'People,', 'Projects', 'and', 'Progress'];

export default function Hero({ onNavigate }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F2ED] via-[#F2F0EB] to-[#EFEDE7] pt-10 pb-0 sm:pt-14 lg:pt-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column */}
          <div className="text-left lg:col-span-6">
            <motion.div
              className="inline-flex max-w-full items-center gap-3 rounded-full border border-[#E4E1E0] bg-white py-1.5 pl-1.5 pr-4 text-[14px] font-medium leading-tight text-ink shadow-[0_2px_10px_rgba(41,41,41,0.05)]"
              role="img"
              aria-label="More than 1,000+ satisfied customers"
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center">
                {['#E5D9E9', '#CBD9E6', '#E7DDC5'].map((bg, idx) => (
                  <motion.span
                    key={bg}
                    style={{ backgroundColor: bg }}
                    className="-ml-2 first:ml-0 grid h-[30px] w-[30px] place-items-center overflow-hidden rounded-full border-2 border-white"
                    initial={{ scale: 0, x: -6 }}
                    animate={{ scale: 1, x: 0 }}
                    transition={{
                      delay: 0.14 + idx * 0.08,
                      type: 'spring',
                      stiffness: 320,
                      damping: 20,
                    }}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-ink opacity-60">
                      <circle cx="12" cy="9" r="4" />
                      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
                    </svg>
                  </motion.span>
                ))}
              </div>
              <span>More than 1,000+ satisfied customers</span>
            </motion.div>

            <h1 className="mt-6 max-w-[600px] font-display text-[38px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[50px] lg:text-[58px]">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={word}>
                  <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                    <motion.span
                      className="inline-block"
                      initial={{ opacity: 0, y: '110%' }}
                      animate={{ opacity: 1, y: '0%' }}
                      transition={{
                        delay: 0.18 + idx * 0.065,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>{' '}
                </span>
              ))}
              <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className="relative inline-block px-[0.08em]"
                  initial={{ opacity: 0, y: '110%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{
                    delay: 0.52,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.span
                    className="absolute inset-x-0 bottom-[0.03em] z-0 h-[0.1em] origin-left rounded bg-accent"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      delay: 0.82,
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <span className="relative z-10">Come Together.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="mt-6 max-w-[540px] text-[17px] leading-[1.65] text-muted sm:text-[18px]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.66, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              From managing everyday tasks to delivering complex projects, BizTask brings your
              entire team together to work smarter, stay aligned and achieve more.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap justify-start gap-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.a
                className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-black hover:shadow-[0_8px_24px_rgba(41,41,41,0.18)]"
                href="#roles"
                onClick={(e) => onNavigate(e, '#roles')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Explore BizTask</span>
                <motion.span
                  className="inline-flex items-center"
                  aria-hidden="true"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FontAwesomeIcon icon={faArrowRight} />
                </motion.span>
              </motion.a>

              <motion.a
                className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-ink bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:border-accent hover:bg-accent"
                href="#how"
                onClick={(e) => onNavigate(e, '#how')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>See How It Works</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                >
                  ↓
                </motion.span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Hero Column — Floating Dashboard Composition (no outer box, equal card sizes, static) */}
          <div className="relative lg:col-span-6" aria-label="BizTask workspace preview">
            {/* Soft ambient pastel halo & masked dot-grid behind cards (no box) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-0 rounded-full bg-[radial-gradient(circle_at_52%_48%,rgba(229,217,233,0.62)_0%,rgba(203,217,230,0.48)_44%,rgba(248,248,246,0)_74%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-0 opacity-55 [background-image:radial-gradient(#C9C3BC_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_75%)]"
            />

            <div className="relative z-10 mx-auto flex max-w-[520px] flex-col gap-4 sm:block sm:min-h-[470px] lg:max-w-none lg:min-h-[480px]">
              {/* Element One: Project Overview Card (Upper-Right) */}
              <ProjectOverviewCard className="relative z-10 sm:ml-auto sm:w-[270px] lg:w-[295px]" />

              {/* Element Two: Task Notification Card (Middle-Left Overlap) */}
              <TaskNotificationCard className="relative z-20 sm:absolute sm:left-0 sm:top-[148px] sm:w-[270px] lg:w-[295px]" />

              {/* Element Three: Team Activity Card (Bottom-Right Overlap) */}
              <TeamActivityCard className="relative z-30 sm:absolute sm:right-2 sm:bottom-0 sm:w-[270px] lg:w-[295px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Window Below Hero */}
      <DashboardPreview />
    </section>
  );
}
