const TONE_CLASSES = {
  blue: 'bg-[#CBD9E6] border-[#B8C9DA]',
  lavender: 'bg-[#E5D9E9] border-[#D5C5DB]',
  yellow: 'bg-[#F5D66F] border-[#E7C658]',
  beige: 'bg-[#E7DDC5] border-[#D7CCB1]',
  green: 'bg-[#D7E8DC] border-[#BDD7C5]',
  rose: 'bg-[#FBE4E4] border-[#E9C1C1]',
  orange: 'bg-[#FCE1C8] border-[#ECC5A1]',
};

/**
 * Reusable KPI overview card (14px radius, pastel background, 26px bold KPI number).
 */
export default function KpiCard({
  title,
  value,
  subtitle,
  icon,
  tone = 'blue',
  onClick,
}) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.blue;
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={[
        'group flex h-full w-full flex-col justify-between rounded-[14px] border p-4 text-left transition-transform duration-150',
        toneClass,
        onClick
          ? 'cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]'
          : '',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-2.5">
        <span className="text-[14px] font-semibold leading-snug text-[#292929]">
          {title}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-white/75 text-[#292929] transition-colors duration-150 group-hover:bg-white">
          {icon}
        </span>
      </div>

      <div className="mt-3">
        <div className="text-[26px] font-bold leading-none tracking-[-0.02em] text-[#292929]">
          {value}
        </div>
        {subtitle && (
          <p className="mt-2 text-[12px] font-normal leading-snug text-[#3D3D3A]">
            {subtitle}
          </p>
        )}
      </div>
    </Wrapper>
  );
}
