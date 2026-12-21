import { motion } from 'framer-motion';

export default function ProjectOverviewCard({
  heading = 'Project Overview',
  completion = 78,
  label = 'Overall completion',
  completedTasks = 39,
  totalTasks = 50,
  className = '',
}) {
  return (
    <motion.article
      aria-label={heading}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`flex min-h-[172px] w-full flex-col justify-between rounded-[16px] border border-[#DAD6D3] border-t-[3px] border-t-coral bg-white p-5 text-left shadow-[0_20px_50px_rgba(41,41,41,0.10),0_4px_14px_rgba(41,41,41,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(41,41,41,0.13)] ${className}`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-[14.5px] font-bold tracking-[-0.01em] text-ink">
          {heading}
        </h3>
        <span className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-ink">
          {completion}%
        </span>
      </div>

      <div className="mt-2">
        <p className="text-[12.5px] font-medium text-muted">{label}</p>
        <div
          className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#ECE9E5]"
          role="progressbar"
          aria-valuenow={completion}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        >
          <motion.div
            className="h-full rounded-full bg-coral"
            initial={{ width: 0 }}
            animate={{ width: `${completion}%` }}
            transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#F0EEEB] pt-2.5 text-[12px]">
        <span className="text-muted">
          Tasks completed –{' '}
          <strong className="font-semibold text-ink">
            {completedTasks} / {totalTasks}
          </strong>
        </span>
        <span className="font-medium text-olive">+{totalTasks - completedTasks} left</span>
      </div>
    </motion.article>
  );
}
