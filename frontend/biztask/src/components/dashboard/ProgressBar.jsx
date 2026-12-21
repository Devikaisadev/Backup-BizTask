/**
 * Reusable accessible progress bar component.
 */
export default function ProgressBar({
  value,
  max = 100,
  tone = 'default',
  label,
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  const fillClass =
    tone === 'warning'
      ? 'bg-[#D8B342]'
      : tone === 'blue'
        ? 'bg-[#7FA3C7]'
        : 'bg-[#292929]';

  return (
    <div
      role="progressbar"
      aria-label={label || 'Progress'}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 w-full overflow-hidden rounded-full bg-[#E4E1E0]/75"
    >
      <div
        style={{ width: `${clamped}%` }}
        className={[
          'h-full rounded-full transition-[width] duration-300 ease-out',
          fillClass,
        ].join(' ')}
      />
    </div>
  );
}
