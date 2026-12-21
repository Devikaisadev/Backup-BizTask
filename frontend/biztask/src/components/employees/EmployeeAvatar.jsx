import { buildInitials } from '../../data/employeeManagementData';

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[12px]',
  lg: 'h-14 w-14 text-[16px]',
};

/**
 * Consistent avatar component with optional photo preview and initials fallback.
 */
export default function EmployeeAvatar({
  name,
  initials,
  avatarUrl,
  size = 'sm',
}) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm;
  const displayInitials = initials || buildInitials(name);

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={[
          sizeClass,
          'shrink-0 rounded-full object-cover border border-[#E4E1E0]',
        ].join(' ')}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={[
        sizeClass,
        'flex shrink-0 items-center justify-center rounded-full bg-[#292929] font-semibold text-[#F5D66F]',
      ].join(' ')}
    >
      {displayInitials}
    </span>
  );
}
