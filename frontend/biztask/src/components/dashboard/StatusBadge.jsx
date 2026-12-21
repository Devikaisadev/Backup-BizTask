const BADGE_STYLES = {
  // Task workflow statuses (7 stages)
  Pending: 'bg-[#E4E1E0] text-[#292929]',
  'In Progress': 'bg-[#F5D66F]/70 text-[#292929]',
  // Reviews & daily reports statuses
  'Pending Internal Review': 'bg-[#E5D9E9] text-[#3C2847]',
  'Internally Approved': 'bg-[#CBD9E6] text-[#1F3448]',
  Missing: 'bg-[#FBE4E4] text-[#8E2A2A]',
  Submitted: 'bg-[#CBD9E6]/85 text-[#1F3448]',
  'Internal Review': 'bg-[#E5D9E9] text-[#3C2847]',
  'Changes Requested': 'bg-[#F5E0D3] text-[#7A3519]',
  'Client Review': 'bg-[#E7DDC5] text-[#3F3522]',
  Completed: 'bg-[#D7E8DC] text-[#1F4A2E]',
  'In Review': 'bg-[#E5D9E9] text-[#3C2847]',
  Assigned: 'bg-[#E4E1E0] text-[#292929]',

  // Priorities
  High: 'bg-[#292929] text-[#F5D66F]',
  Medium: 'bg-[#E7DDC5] text-[#292929]',
  Low: 'bg-[#E4E1E0]/80 text-[#52524E]',

  // Meeting types, statuses & deadline alerts
  'Client Meeting': 'bg-[#CBD9E6]/75 text-[#1F3448]',
  'Team Meeting': 'bg-[#E5D9E9]/85 text-[#3C2847]',
  'Internal Review Meeting': 'bg-[#E7DDC5]/90 text-[#3F3522]',
  Internal: 'bg-[#E7DDC5]/90 text-[#3F3522]',
  // Activity log outcomes & system roles
  Success: 'bg-[#D7E8DC] text-[#1F4A2E]',
  Updated: 'bg-[#CBD9E6] text-[#1F3448]',
  Warning: 'bg-[#FCE1C8] text-[#9A4A12]',
  'Security Alert': 'bg-[#FBE4E4] text-[#8E2A2A]',
  System: 'bg-[#E4E1E0] text-[#292929]',
  Client: 'bg-[#CBD9E6]/85 text-[#1F3448]',
  Scheduled: 'bg-[#CBD9E6] text-[#1F3448]',
  Rescheduled: 'bg-[#F5D66F]/85 text-[#292929]',
  'Due Soon': 'bg-[#F5D66F] text-[#292929]',
  'On Track': 'bg-[#E4E1E0]/75 text-[#454542]',
  Overdue: 'bg-[#FBE4E4] text-[#8E2A2A]',

  // Employee & user account statuses & roles
  Active: 'bg-[#D7E8DC] text-[#1F4A2E]',
  Inactive: 'bg-[#E4E1E0] text-[#52524E]',
  'Invitation Pending': 'bg-[#F5D66F]/85 text-[#292929]',
  'Password Change Required': 'bg-[#FCE1C8] text-[#9A4A12]',
  'Super Admin': 'bg-[#292929] text-[#F5D66F]',
  Admin: 'bg-[#CBD9E6] text-[#1F3448]',
  'Team Lead': 'bg-[#E5D9E9] text-[#3C2847]',
  Employee: 'bg-[#E7DDC5]/80 text-[#3F3522]',
  Protected: 'bg-[#F8F8F6] text-[#52524E] border border-[#E4E1E0]',

  // Attendance & leave statuses
  Present: 'bg-[#D7E8DC] text-[#1F4A2E]',
  WFH: 'bg-[#CBD9E6] text-[#1F3448]',
  'Half-Day': 'bg-[#FCE1C8] text-[#9A4A12]',
  Leave: 'bg-[#F5D66F]/85 text-[#292929]',
  Absent: 'bg-[#FBE4E4] text-[#8E2A2A]',
  'Weekly Off': 'bg-[#E4E1E0] text-[#52524E]',
  'Not Checked In': 'bg-[#F8F8F6] text-[#52524E] border border-[#E4E1E0]',
  Unrecorded: 'bg-[#F8F8F6] text-[#6E6E6B] border border-[#E4E1E0]',
  Upcoming: 'bg-[#F8F8F6] text-[#8A8A85] border border-[#E4E1E0]',
  'Not Required': 'bg-[#E4E1E0]/75 text-[#52524E]',

  // Client onboarding, projects & invoices
  Approved: 'bg-[#D7E8DC] text-[#1F4A2E]',
  Rejected: 'bg-[#FBE4E4] text-[#8E2A2A]',
  Planning: 'bg-[#E5D9E9] text-[#3C2847]',
  Paid: 'bg-[#D7E8DC] text-[#1F4A2E]',
  Issued: 'bg-[#CBD9E6] text-[#1F3448]',
  Unpaid: 'bg-[#FCE1C8] text-[#9A4A12]',
  'Partially Paid': 'bg-[#F5D66F]/80 text-[#292929]',
  Draft: 'bg-[#E4E1E0] text-[#52524E]',
  Cancelled: 'bg-[#E4E1E0] text-[#6E6E6B]',

  // Sales pipeline stages
  New: 'bg-[#CBD9E6] text-[#1F3448]',
  Contacted: 'bg-[#E5D9E9] text-[#3C2847]',
  Interested: 'bg-[#F5D66F]/85 text-[#292929]',
  Converted: 'bg-[#D7E8DC] text-[#1F4A2E]',
  Lost: 'bg-[#E4E1E0] text-[#52524E]',

  // Content calendar statuses
  Published: 'bg-[#D7E8DC] text-[#1F4A2E]',
};

/**
 * Reusable semantic status/priority/category pill badge.
 */
export default function StatusBadge({ label, variant, className = '' }) {
  const resolvedStyle =
    BADGE_STYLES[variant || label] || 'bg-[#E4E1E0] text-[#292929]';

  return (
    <span
      className={[
        'inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-[1.3]',
        resolvedStyle,
        className,
      ].join(' ')}
    >
      {label}
    </span>
  );
}
