import { useMemo } from 'react';
import { computeBusinessGrowthKpis } from '../../data/growthAnalyticsData';
import { formatCurrencyAmount } from '../../data/invoicesFinanceData';
import KpiCard from '../dashboard/KpiCard';
import {
  IconCheckCircle,
  IconClients,
  IconFolder,
  IconGrowthAnalytics,
  IconInvoices,
  IconSalesPipeline,
  IconTasks,
} from '../icons/NavIcons';
import GrowthAnalyticsChart from './GrowthAnalyticsChart';

function formatRelativeGrowthBadge(growthPct) {
  if (growthPct === null || growthPct === undefined) {
    return 'Prior comparison unavailable';
  }
  const prefix = growthPct > 0 ? '+' : '';
  return `${prefix}${growthPct}% vs prior period`;
}

function formatPpBadge(ppDelta) {
  if (ppDelta === null || ppDelta === undefined) {
    return 'Prior period rate unavailable';
  }
  const prefix = ppDelta > 0 ? '+' : '';
  return `${prefix}${ppDelta} pp vs prior period`;
}

/**
 * Business Growth tab displaying 7 KPIs derived from shared invoices, clients, leads,
 * tasks, and projects plus one primary Canvas trend chart.
 */
export default function BusinessGrowthView({
  invoices,
  clients,
  leads,
  tasks,
  rangeId,
  customStart,
  customEnd,
}) {
  const kpis = useMemo(
    () =>
      computeBusinessGrowthKpis({
        invoices,
        clients,
        leads,
        tasks,
        rangeId,
        customStart,
        customEnd,
      }),
    [invoices, clients, leads, tasks, rangeId, customStart, customEnd],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#E4E1E0] bg-white px-4 py-2.5 text-[12px]">
        <span className="font-medium text-[#52524E]">
          Comparison Window: <strong className="text-[#292929]">{kpis.periodLabel}</strong>
        </span>
        <span className="text-[11px] text-[#6E6E6B]">
          Relative % growth and percentage-point (pp) rate shifts are labeled separately.
        </span>
      </div>

      {/* 7 Shared Business Growth KPI Cards */}
      <section
        aria-label="Business growth KPI cards"
        className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[14px]"
      >
        <KpiCard
          title="Payments Received"
          value={formatCurrencyAmount(kpis.payments.value, 'INR')}
          subtitle={formatRelativeGrowthBadge(kpis.payments.growthPct)}
          tone="green"
          icon={<IconCheckCircle className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="New Client Acquisition"
          value={kpis.newClients.value}
          subtitle={formatRelativeGrowthBadge(kpis.newClients.growthPct)}
          tone="blue"
          icon={<IconClients className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Total Active Clients"
          value={kpis.activeClients.value}
          subtitle={`${kpis.activeClients.totalClients} total directory records`}
          tone="lavender"
          icon={<IconGrowthAnalytics className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Lead Conversion Rate"
          value={`${kpis.leadConversion.rate}%`}
          subtitle={`${kpis.leadConversion.converted}/${kpis.leadConversion.total} converted · ${formatPpBadge(kpis.leadConversion.ppDelta)}`}
          tone="yellow"
          icon={<IconSalesPipeline className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Task Completion Rate"
          value={`${kpis.taskCompletion.rate}%`}
          subtitle={`${kpis.taskCompletion.completed}/${kpis.taskCompletion.total} tasks completed`}
          tone="beige"
          icon={<IconTasks className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Project Completion Rate"
          value={`${kpis.projectCompletion.avgProgress}%`}
          subtitle={`${kpis.projectCompletion.completed}/${kpis.projectCompletion.total} projects fully closed`}
          tone="blue"
          icon={<IconFolder className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Outstanding Balances"
          value={formatCurrencyAmount(kpis.outstandingBalance.value, 'INR')}
          subtitle={`${formatCurrencyAmount(kpis.outstandingBalance.overdueValue, 'INR')} overdue (${kpis.outstandingBalance.overdueCount} inv)`}
          tone="rose"
          icon={<IconInvoices className="w-[18px] h-[18px]" />}
        />
      </section>

      {/* Single Primary Visualization */}
      <GrowthAnalyticsChart
        invoices={invoices}
        clients={clients}
        leads={leads}
        tasks={tasks}
        rangeId={rangeId}
      />
    </div>
  );
}
