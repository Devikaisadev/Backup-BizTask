import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

const AVATAR_PLACEHOLDERS = [
  { bg: '#E5D9E9', initials: 'AR' },
  { bg: '#CBD9E6', initials: 'PS' },
  { bg: '#E7DDC5', initials: 'ML' },
  { bg: '#F5D66F', initials: 'SK' },
];

export default function TeamActivityCard({
  heading = 'Team Activity',
  activeCount = 12,
  label = 'Members active',
  className = '',
}) {
  return (
    <motion.article
      aria-label={heading}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex min-h-[172px] w-full flex-col justify-between rounded-[16px] border border-[#DAD6D3] bg-white p-5 text-left shadow-[0_22px_52px_rgba(41,41,41,0.12),0_4px_14px_rgba(41,41,41,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_rgba(41,41,41,0.15)] ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D2E0CC] bg-[#E7EFE4] text-olive">
          <Users className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h4 className="font-display text-[14px] font-bold text-ink">{heading}</h4>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <div className="font-display text-[30px] font-extrabold leading-none tracking-[-0.02em] text-ink">
            {activeCount}
          </div>
          <p className="mt-1.5 text-[12px] font-medium text-muted">{label}</p>
        </div>

        <div className="flex items-center" aria-label="Active team members">
          {AVATAR_PLACEHOLDERS.map((member, idx) => (
            <motion.div
              key={member.initials}
              initial={{ opacity: 0, scale: 0.6, x: -6 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                delay: 0.72 + idx * 0.08,
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              style={{ backgroundColor: member.bg }}
              className="-ml-2 first:ml-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-ink shadow-sm"
            >
              {member.initials}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
