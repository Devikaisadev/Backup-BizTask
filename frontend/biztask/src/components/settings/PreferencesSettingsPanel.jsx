import { useState } from 'react';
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
export default function PreferencesSettingsPanel({ preferences, onSavePreferences }) {
  const [form, setForm] = useState(preferences);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSavePreferences(form);
    setSavedMsg('General formatting preferences saved for this session.');
    setTimeout(() => setSavedMsg(''), 2500);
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
              <option key={tz} value={tz}>
                {tz}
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

      <div className="flex justify-end border-t border-[#E4E1E0] pt-4">
        <button
          type="submit"
          className="h-[36px] rounded-[24px] bg-[#292929] px-5 text-[12px] font-medium text-white hover:bg-[#3A3A3A] cursor-pointer"
        >
          Save Preferences
        </button>
      </div>
    </form>
  );
}
