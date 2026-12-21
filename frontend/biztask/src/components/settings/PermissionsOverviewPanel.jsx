import { ROLE_PERMISSIONS_OVERVIEW } from '../../data/settingsNotificationsData';
import StatusBadge from '../dashboard/StatusBadge';
import { IconLock } from '../icons/NavIcons';

/**
 * Read-only Role-Based Access Overview for Super Admin, Admin, Team Lead, Employee, and Client.
 * Disables arbitrary permission editing to avoid client-side privilege escalation.
 */
export default function PermissionsOverviewPanel({ currentRole = 'super_admin' }) {
  const activeRoleLabel = currentRole === 'admin' ? 'Admin' : 'Super Admin';
  return (
    <div className="rounded-[16px] border border-[#E4E1E0] bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E4E1E0] pb-3.5">
        <div>
          <h3 className="text-[16px] font-semibold text-[#292929]">Role Permissions Overview</h3>
          <p className="mt-0.5 text-[12px] text-[#666662]">
            Documented access boundaries across the five BizTask portals.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E1E0] bg-[#F8F8F6] px-3 py-1 text-[11px] font-medium text-[#52524E]">
          <IconLock className="w-[12px] h-[12px]" />
          Backend-Enforced RBAC (Read-Only)
        </span>
      </div>

      <div className="rounded-[12px] border border-[#E7C658] bg-[#F5D66F]/20 px-4 py-3 text-[12px] text-[#292929]">
        <strong>Account Protection Policy:</strong> Super Admin and Admin hold equal operational
        access across BizTask modules. Neither role can modify, deactivate, or delete the
        other&rsquo;s account.
      </div>

      <div className="space-y-3">
        {ROLE_PERMISSIONS_OVERVIEW.map((entry) => (
          <article
            key={entry.role}
            className="rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6]/65 p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge label={entry.badgeLabel} />
                {entry.role === activeRoleLabel && (
                  <span className="rounded-full bg-[#292929] px-2 py-0.5 text-[10px] font-medium text-[#F5D66F]">
                    Active Portal
                  </span>
                )}
                <span className="text-[12px] font-medium text-[#52524E]">
                  {entry.protectionRule}
                </span>
              </div>
              <span className="text-[10px] font-medium text-[#8A8A85]">Locked by policy</span>
            </div>

            <p className="text-[12px] text-[#292929] font-medium">{entry.summary}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#52524E]">
              {entry.capabilities.map((cap, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#292929]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
