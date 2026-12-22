import { useEffect, useState } from 'react';
import {
  DATE_FORMAT_OPTIONS,
  TIME_FORMAT_OPTIONS,
  TIMEZONE_OPTIONS,
} from '../../data/settingsNotificationsData';
import { DATE_RANGE_OPTIONS } from '../../data/superAdminDashboardData';

/**
 * General regional & display defaults (Date format, Time format, Time zone, Dashboard period).
 * Preserves BizTask brand consistency without extraneous theme customizers.
 */
export default function PreferencesSettingsPanel({ preferences, onSavePreferences, apiLoading = false }) {
  const normalizePreferences = (value) => ({ ...value, timeZone: TIMEZONE_OPTIONS.find((tz) => tz.id === value.timeZone || tz.label === value.timeZone)?.id || value.timeZone });
  const [form, setForm] = useState(() => normalizePreferences(preferences));
  const [savedMsg, setSavedMsg] = useState('');
  useEffect(() => setForm(normalizePreferences(preferences)), [preferences]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await onSavePreferences(form); setSavedMsg('Preferences saved.'); }
    catch { setSavedMsg('Could not save preferences. Please try again.'); }
    setTimeout(() => setSavedMsg(''), 3500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[16px] border border-[#E4E1E0] bg-white p-5 space-y-5"
    >
      <div className="border-b border-[#E4E1E0] pb-3.5">
        <h3 className="text-[16px] font-semibold text-[#292929]">General Preferences</h3>
        <p className="mt-0.5 text-[12px] text-[#666662]">
          Configure regional formatting and default dashboard date windows.
        </p>
      </div>

      {savedMsg && (
        <div
          role="status"
          className="rounded-[12px] border border-[#C3DEC9] bg-[#D7E8DC]/55 px-3.5 py-2.5 text-[12px] text-[#1F4A2E]"
        >
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pref-theme" className="block text-[12px] font-medium text-[#292929] mb-1">Theme</label>
          <select id="pref-theme" value={form.theme || 'light'} onChange={(e) => setForm((p) => ({ ...p, theme: e.target.value }))} className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select>
        </div>
        <div>
          <label htmlFor="pref-language" className="block text-[12px] font-medium text-[#292929] mb-1">Language</label>
          <select id="pref-language" value={form.language || 'en'} onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))} className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"><option value="en">English</option><option value="hi">Hindi</option></select>
        </div>
        <div>
          <label htmlFor="pref-date-fmt" className="block text-[12px] font-medium text-[#292929] mb-1">
            Date Format
          </label>
          <select
            id="pref-date-fmt"
            value={form.dateFormat}
            onChange={(e) => setForm((p) => ({ ...p, dateFormat: e.target.value }))}
            className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"
          >
            {DATE_FORMAT_OPTIONS.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pref-time-fmt" className="block text-[12px] font-medium text-[#292929] mb-1">
            Time Format
          </label>
          <select
            id="pref-time-fmt"
            value={form.timeFormat}
            onChange={(e) => setForm((p) => ({ ...p, timeFormat: e.target.value }))}
            className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"
          >
            {TIME_FORMAT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pref-timezone" className="block text-[12px] font-medium text-[#292929] mb-1">
            Time Zone
          </label>
          <select
            id="pref-timezone"
            value={form.timeZone}
            onChange={(e) => setForm((p) => ({ ...p, timeZone: e.target.value }))}
            className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"
          >
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={typeof tz === 'string' ? tz : tz.id} value={typeof tz === 'string' ? tz : tz.id}>
                {typeof tz === 'string' ? tz : tz.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pref-dash-range" className="block text-[12px] font-medium text-[#292929] mb-1">
            Default Dashboard Period
          </label>
          <select
            id="pref-dash-range"
            value={form.defaultDashboardPeriod}
            onChange={(e) => setForm((p) => ({ ...p, defaultDashboardPeriod: e.target.value }))}
            className="h-[40px] w-full rounded-[12px] border border-[#E4E1E0] bg-white px-3 text-[13px]"
          >
            {DATE_RANGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#E4E1E0] pt-3">
        <label className="flex items-center gap-2 text-[12px] text-[#292929]"><input type="checkbox" checked={form.privacy?.showOnlineStatus ?? true} onChange={(e) => setForm((p) => ({ ...p, privacy: { ...p.privacy, showOnlineStatus: e.target.checked } }))} />Show online status</label>
        <label className="flex items-center gap-2 text-[12px] text-[#292929]"><input type="checkbox" checked={form.privacy?.allowNotifications ?? true} onChange={(e) => setForm((p) => ({ ...p, privacy: { ...p.privacy, allowNotifications: e.target.checked } }))} />Allow notifications</label>
        <label className="flex items-center gap-2 text-[12px] text-[#292929]"><input type="checkbox" checked={form.dashboard?.showWelcome ?? true} onChange={(e) => setForm((p) => ({ ...p, dashboard: { ...p.dashboard, showWelcome: e.target.checked } }))} />Show dashboard welcome</label>
        <label className="flex items-center gap-2 text-[12px] text-[#292929]"><input type="checkbox" checked={form.dashboard?.compactMode ?? false} onChange={(e) => setForm((p) => ({ ...p, dashboard: { ...p.dashboard, compactMode: e.target.checked } }))} />Compact dashboard</label>
      </div>

      <div className="flex justify-end border-t border-[#E4E1E0] pt-4">
        <button
          type="submit"
          disabled={apiLoading}
          className="h-[36px] rounded-[24px] bg-[#292929] px-5 text-[12px] font-medium text-white hover:bg-[#3A3A3A] cursor-pointer"
        >
          {apiLoading ? 'Saving…' : 'Save Preferences'}
        </button>
      </div>
    </form>
  );
}
