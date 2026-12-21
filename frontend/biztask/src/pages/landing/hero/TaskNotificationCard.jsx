import { motion } from 'framer-motion';
import { Bell, Calendar } from 'lucide-react';

export default function TaskNotificationCard({
  heading = 'Task Update',
  supportingLabel = 'New task assigned.',
  taskTitle = 'Homepage Redesign',
  status = 'In Progress',
  dueDate = 'Dec 22',
  className = '',
}) {
  return (
    <motion.article
      aria-label={heading}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`flex min-h-[172px] w-full flex-col justify-between rounded-[16px] border border-[#DAD6D3] bg-white p-5 text-left shadow-[0_22px_52px_rgba(41,41,41,0.12),0_4px_14px_rgba(41,41,41,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_rgba(41,41,41,0.15)] ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F8CEC4] bg-[#FDE9E4] text-coral">
          <Bell className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-[14px] font-bold text-ink">{heading}</h4>
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-muted">
              <Calendar className="h-3 w-3 text-muted" aria-hidden="true" />
              {dueDate}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-muted">{supportingLabel}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#E4E1E0] bg-[#FAF9F7] px-3 py-2.5">
        <span className="truncate text-[13px] font-semibold text-ink">{taskTitle}</span>
        <span className="shrink-0 rounded-full border border-[#F3DFC5] bg-[#FDF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#B86A28]">
          {status}
        </span>
      </div>
    </motion.article>
  );
}
