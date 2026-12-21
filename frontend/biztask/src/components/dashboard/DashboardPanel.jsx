/**
 * Reusable main panel container across all five BizTask portals.
 * Applies 20px border radius, white surface, and 17px section heading scale.
 */
export default function DashboardPanel({
  title,
  subtitle,
  action,
  children,
  className = '',
}) {
  return (
    <section
      className={[
        'flex flex-col rounded-[20px] border border-[#E4E1E0] bg-white p-4 sm:p-5 min-w-0',
        className,
      ].join(' ')}
    >
      {(title || action) && (
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
          <div className="min-w-0">
            {title && (
              <h2 className="text-[17px] font-semibold leading-snug text-[#292929]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-[12px] font-normal text-[#666662]">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className="flex-1 min-w-0">{children}</div>
    </section>
  );
}
