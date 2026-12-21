import { useEffect } from 'react';
import {
  canAdministerUserAccount,
  isProtectedPortalAccount,
} from '../../data/userAccessData';
import StatusBadge from '../dashboard/StatusBadge';
import EmployeeAvatar from '../employees/EmployeeAvatar';
import { IconClose, IconLock } from '../icons/NavIcons';

/**
 * Right-side drawer inspecting a user's portal account, linkage, protection policy,
 * invitation/first-login state, and permitted credential actions.
 */
export default function UserAccountDetailsDrawer({
  account,
  actorRole,
  onClose,
  onRequestAction,
}) {
  useEffect(() => {
    if (!account) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [account, onClose]);

  if (!account) return null;

  const isProtected = isProtectedPortalAccount(account);
  const canResend = canAdministerUserAccount(actorRole, account, 'resend-invite');
  const canReset = canAdministerUserAccount(actorRole, account, 'reset-password');
  const canToggleStatus = canAdministerUserAccount(actorRole, account, 'toggle-status');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Account details for ${account.fullName}`}
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/40" />

      <div className="relative z-10 flex h-full w-full sm:max-w-[460px] flex-col bg-white border-l border-[#E4E1E0]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E4E1E0] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <EmployeeAvatar
              name={account.fullName}
              initials={account.initials}
              avatarUrl={account.avatarUrl}
              size="md"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h2 className="truncate text-[17px] font-semibold text-[#292929]">
                  {account.fullName}
                </h2>
                {isProtected && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E4E1E0] bg-[#F8F8F6] px-2 py-0.5 text-[10px] font-semibold text-[#52524E]">
                    <IconLock className="w-[10px] h-[10px]" />
                    Protected
                  </span>
                )}
              </div>
              <p className="truncate text-[12px] text-[#666662]">
                {account.id} · {account.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account details drawer"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4E1E0] bg-[#F8F8F6] text-[#292929] hover:border-[#292929] cursor-pointer"
          >
            <IconClose className="w-[15px] h-[15px]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label={account.role} />
            <StatusBadge label={account.accountStatus} />
            {account.isInitialSuperAdmin && (
              <span className="rounded-full bg-[#292929] px-2.5 py-0.5 text-[10px] font-medium text-[#F5D66F]">
                Initial Root Account
              </span>
            )}
          </div>

          {isProtected && (
            <div className="rounded-[12px] border border-[#E7C658] bg-[#F5D66F]/20 px-3.5 py-2.5 text-[11px] text-[#292929]">
              <strong>Protected Account Rule:</strong> Super Admin and Admin accounts are mutually
              protected and cannot be modified, deactivated, deleted, or credential-reset from
              another admin account.
            </div>
          )}

          {/* Account & Portal Routing Info */}
          <div className="rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6]/70 p-4 space-y-2.5 text-[12px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#666662]">
              Identity & Portal Routing
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-3">
              <div>
                <p className="text-[10px] text-[#8A8A85]">Contact Number</p>
                <p className="font-medium text-[#292929]">{account.contactNumber || '—'}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#8A8A85]">Target Portal</p>
                <p className="font-medium text-[#292929]">{account.portalLabel}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#8A8A85]">Post-Auth Redirect</p>
                <p className="font-mono text-[11px] font-medium text-[#292929]">
                  {account.portalRedirectPath}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#8A8A85]">Linked Directory Record</p>
                <p className="font-medium text-[#292929]">
                  {account.linkedEmployeeId || account.linkedClientId || '—'}
                </p>
              </div>
              {account.role === 'Client' ? (
                <div className="col-span-2">
                  <p className="text-[10px] text-[#8A8A85]">Approved Client Organization</p>
                  <p className="font-medium text-[#292929]">
                    {account.clientCompanyName || account.designation}
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-[10px] text-[#8A8A85]">Department</p>
                    <p className="font-medium text-[#292929]">{account.department || '—'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#8A8A85]">Assigned Team</p>
                    <p className="font-medium text-[#292929]">{account.teamName || 'Cross-team'}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Credential & First-Login Lifecycle */}
          <div className="rounded-[14px] border border-[#E4E1E0] bg-white p-4 space-y-2.5 text-[12px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#666662]">
              Credential & Invitation Lifecycle
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#666662]">Invitation Status</span>
                <span className="font-medium text-[#292929] text-right">
                  {account.invitationState}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#666662]">First-Login Password Reset</span>
                <span className="font-medium text-[#292929]">
                  {account.mustChangePassword ? 'Required before portal entry' : 'Completed'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#666662]">Last Invitation Sent</span>
                <span className="font-medium text-[#292929]">{account.lastInviteSentAt || '—'}</span>
              </div>
              {account.lastPasswordResetAt && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#666662]">Last Reset Requested</span>
                  <span className="font-medium text-[#292929]">{account.lastPasswordResetAt}</span>
                </div>
              )}
            </div>

            <p className="mt-2 rounded-[10px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 py-2 text-[11px] text-[#52524E]">
              Temporary passwords and reset tokens are generated and emailed exclusively by the
              backend and are never stored, displayed, or logged in the frontend.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[#E4E1E0] px-5 py-3.5 bg-white space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {canResend && (
              <button
                type="button"
                onClick={() => onRequestAction({ type: 'resend-invite', account })}
                className="h-[34px] rounded-[20px] border border-[#E4E1E0] bg-[#F8F8F6] px-3.5 text-[12px] font-medium text-[#292929] hover:border-[#292929] cursor-pointer"
              >
                Resend Invitation
              </button>
            )}
            {canReset && (
              <button
                type="button"
                onClick={() => onRequestAction({ type: 'reset-password', account })}
                className="h-[34px] rounded-[20px] border border-[#B8C9DA] bg-[#CBD9E6]/45 px-3.5 text-[12px] font-medium text-[#1F3448] hover:border-[#1F3448] cursor-pointer"
              >
                Trigger Password Reset
              </button>
            )}
            {canToggleStatus && (
              <button
                type="button"
                onClick={() => onRequestAction({ type: 'toggle-status', account })}
                className={[
                  'h-[34px] rounded-[20px] border px-3.5 text-[12px] font-medium cursor-pointer',
                  account.accountStatus === 'Inactive'
                    ? 'border-[#C3DEC9] bg-[#D7E8DC]/60 text-[#1F4A2E] hover:border-[#1F4A2E]'
                    : 'border-[#E9C1C1] bg-[#FBE4E4]/65 text-[#8E2A2A] hover:border-[#8E2A2A]',
                ].join(' ')}
              >
                {account.accountStatus === 'Inactive' ? 'Activate Account' : 'Deactivate Account'}
              </button>
            )}
            {isProtected && (
              <span className="text-[11px] text-[#666662]">
                Administrative actions disabled for protected account.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
