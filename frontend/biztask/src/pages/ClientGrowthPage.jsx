import { useMemo, useState } from 'react';
import ClientGrowthChart from '../components/clients/ClientGrowthChart';
import KpiCard from '../components/dashboard/KpiCard';
import StatusBadge from '../components/dashboard/StatusBadge';
import { IconGrowthAnalytics } from '../components/icons/NavIcons';
import { CLIENT_GROWTH_MOCK } from '../data/clientManagementData';

const PERIODS = [
  { id: 'month', label: 'Month' },
  { id: 'quarter', label: 'Quarter' },
  { id: 'year', label: 'Year' },
];

function computeGrowthSummary(baseline, current, unit) {
  const abs = current - baseline;
  const pct =
    baseline === 0 ? null : Math.round(((current - baseline) / baseline) * 1000) / 10;
  const sign = abs > 0 ? '+' : '';
  const suffix = unit === '%' ? ' pts' : ` ${unit || ''}`;
  return {
    absLabel: `${sign}${abs}${suffix}`,
    pctLabel: pct === null ? 'Unavailable (0 baseline)' : `${pct > 0 ? '+' : ''}${pct}%`,
  };
}

/**
 * Portal 05 — Client Growth Analytics Module (Task 5.6).
 * Read-only client-specific before/after comparisons, absolute change, and growth %.
 * Never exposes edit controls or organization-wide financial/employee metrics.
 */
export default function ClientGrowthPage({
  user,
  clientMetrics = [],
}) {
  const clientId = user?.clientId || 'cli-1';
  const companyName = user?.companyName || 'Northstar Retail';
  const [period, setPeriod] = useState('month');

  const baseMock = CLIENT_GROWTH_MOCK[clientId] || null;
  const periodChart = baseMock?.periods?.[period] || null;

  const recordedMetrics = useMemo(
    () => clientMetrics.filter((m) => m.clientId === clientId),
    [clientMetrics, clientId],
  );

  return (
    <div className="flex flex-col gap-[16px] min-w-0">
      {/* Header & Period Switcher */}
      <section
        aria-label="Client Growth Analytics header"
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="min-w-0">
          <h2 className="text-[22px] sm:text-[24px] font-semibold leading-tight tracking-[-0.015em] text-[#292929]">
            Growth Analytics
          </h2>
          <p className="mt-1 text-[12px] text-[#666662]">
            Recorded business and campaign performance metrics for {companyName}.
          </p>
        </div>

        <div
          role="group"
          aria-label="Growth period filter"
          className="inline-flex rounded-[24px] border border-[#E4E1E0] bg-white p-1 self-start sm:self-auto"
        >
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={[
                'h-[30px] rounded-[20px] px-3.5 text-[12px] font-medium cursor-pointer',
                period === p.id
                  ? 'bg-[#292929] text-[#F5D66F]'
                  : 'text-[#52524E] hover:text-[#292929]',
              ].join(' ')}
            >
              {p.label}
            </button>
          ))}
        </div>
      </section>

      {/* Summary KPI Cards */}
      {baseMock?.summary ? (
        <section
          aria-label="Client growth summary cards"
          className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-3 gap-[16px]"
        >
          <KpiCard
            title={baseMock.summary.metricLabel}
            value={baseMock.summary.afterValue}
            subtitle={`Baseline: ${baseMock.summary.beforeValue} (${baseMock.summary.deltaLabel})`}
            tone="green"
            icon={<IconGrowthAnalytics className="w-[18px] h-[18px]" />}
          />
          <KpiCard
            title={baseMock.summary.secondaryLabel}
            value={baseMock.summary.secondaryAfter}
            subtitle={`Baseline: ${baseMock.summary.secondaryBefore}`}
            tone="blue"
            icon={<IconGrowthAnalytics className="w-[18px] h-[18px]" />}
          />
          <KpiCard
            title="Tracked Metrics"
            value={recordedMetrics.length}
            subtitle="Verified project KPIs"
            tone="lavender"
            icon={<IconGrowthAnalytics className="w-[18px] h-[18px]" />}
          />
        </section>
      ) : null}

      {/* Native Canvas Chart for Selected Period */}
      {periodChart ? (
        <ClientGrowthChart
          title={periodChart.title}
          rangeLabel={periodChart.rangeLabel}
          series={periodChart.series}
        />
      ) : (
        <div className="rounded-[14px] border border-[#E4E1E0] bg-white px-4 py-8 text-center">
          <p className="text-[13px] font-semibold text-[#292929]">
            No chart data recorded for {period} view
          </p>
          <p className="mt-1 text-[12px] text-[#666662]">
            Analytics appear once verified baseline and current measurements are recorded.
          </p>
        </div>
      )}

      {/* Recorded Before-and-After Metric Comparisons */}
      <section className="rounded-[16px] border border-[#E4E1E0] bg-white p-4 space-y-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[#292929]">
            Before &amp; After Performance Comparison
          </h3>
          <p className="text-[11px] text-[#666662]">
            Factual comparisons from recorded client metrics. Zero-baseline growth percentages are shown as unavailable.
          </p>
        </div>

        {recordedMetrics.length === 0 ? (
          <p className="py-6 text-center text-[12px] text-[#666662]">
            No detailed client growth metrics have been recorded yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recordedMetrics.map((m) => {
              const calc = computeGrowthSummary(m.baselineValue, m.currentValue, m.unit);
              return (
                <article
                  key={m.id}
                  className="rounded-[12px] border border-[#E4E1E0] bg-[#F8F8F6]/70 p-3.5 space-y-2 text-[12px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-[#292929]">{m.metricName}</h4>
                      <p className="text-[11px] text-[#666662]">
                        {m.projectName} · {m.category}
                      </p>
                    </div>
                    <StatusBadge
                      label={calc.pctLabel}
                      variant={m.currentValue >= m.baselineValue ? 'Approved' : 'Warning'}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 rounded-[10px] border border-[#E4E1E0] bg-white p-2.5 text-[11px]">
                    <div>
                      <span className="text-[#6E6E6B]">Before</span>
                      <p className="font-semibold text-[#292929]">
                        {m.baselineValue} {m.unit}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E6B]">After</span>
                      <p className="font-semibold text-[#1F4A2E]">
                        {m.currentValue} {m.unit}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E6B]">Change</span>
                      <p className="font-semibold text-[#292929]">{calc.absLabel}</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#8A8A85]">
                    {m.baselinePeriod} → {m.currentPeriod} · Source: {m.dataSource}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
