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
  projects = [],
  teams = [],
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
        projects,
        rangeId,
        customStart,
        customEnd,
      }),
    [invoices, clients, leads, tasks, projects, rangeId, customStart, customEnd],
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

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4" aria-label="Project and team performance">
        <div className="rounded-[14px] border border-[#E4E1E0] bg-white p-4">
          <h3 className="text-[14px] font-semibold text-[#292929]">Project Performance</h3>
          {projects.length ? (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-[11px]">
                <thead><tr className="border-b border-[#E4E1E0] text-[#6E6E6B]"><th className="py-2 pr-3 font-medium">Project</th><th className="py-2 pr-3 font-medium">Client</th><th className="py-2 pr-3 font-medium">Tasks</th><th className="py-2 pr-3 font-medium">Progress</th><th className="py-2 text-right font-medium">Billed</th></tr></thead>
                <tbody className="divide-y divide-[#E4E1E0]/70">{projects.map((project) => <tr key={project.id}>
                  <td className="py-2.5 pr-3 font-medium text-[#292929]">{project.projectName || project.name}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{project.clientName || '—'}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{project.taskCount === undefined ? '—' : `${project.completedTasks || 0}/${project.taskCount}`}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{Number(project.progress || 0)}%</td>
                  <td className="py-2.5 text-right text-[#292929]">{formatCurrencyAmount(Number(project.billedRevenue) || 0, 'INR')}</td>
                </tr>)}</tbody>
              </table>
            </div>
          ) : <p className="mt-3 text-[12px] text-[#6E6E6B]">No projects found.</p>}
        </div>

        <div className="rounded-[14px] border border-[#E4E1E0] bg-white p-4">
          <h3 className="text-[14px] font-semibold text-[#292929]">Team Productivity</h3>
          {teams.length ? (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-[11px]">
                <thead><tr className="border-b border-[#E4E1E0] text-[#6E6E6B]"><th className="py-2 pr-3 font-medium">Team</th><th className="py-2 pr-3 font-medium">Department</th><th className="py-2 pr-3 font-medium">Completed</th><th className="py-2 pr-3 font-medium">Rate</th><th className="py-2 text-right font-medium">Overdue</th></tr></thead>
                <tbody className="divide-y divide-[#E4E1E0]/70">{teams.map((team) => <tr key={team.id}>
                  <td className="py-2.5 pr-3 font-medium text-[#292929]">{team.name}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{team.department}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{team.completedTasks || 0}/{team.taskCount || 0}</td>
                  <td className="py-2.5 pr-3 text-[#52524E]">{Number(team.completionRate || 0)}%</td>
                  <td className="py-2.5 text-right text-[#8E2A2A]">{team.overdueTasks || 0}</td>
                </tr>)}</tbody>
              </table>
            </div>
          ) : <p className="mt-3 text-[12px] text-[#6E6E6B]">No team records found.</p>}
        </div>
      </section>

      <section aria-label="Revenue insights" className="rounded-[14px] border border-[#E4E1E0] bg-white p-4">
        <h3 className="text-[14px] font-semibold text-[#292929]">Revenue Insights</h3>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'Billed', value: invoices.filter((invoice) => !['Draft','Cancelled'].includes(invoice.status)).reduce((sum, invoice) => sum + (Number(invoice.totalAmount) || 0), 0) },
            { label: 'Collected', value: invoices.reduce((sum, invoice) => sum + (Number(invoice.amountPaid) || 0), 0) },
            { label: 'Outstanding', value: invoices.reduce((sum, invoice) => sum + (['Draft','Cancelled'].includes(invoice.status) ? 0 : Math.max(0,(Number(invoice.totalAmount) || 0) - (Number(invoice.amountPaid) || 0))), 0) },
          ].map((item) => <div key={item.label} className="rounded-[12px] border border-[#E4E1E0] bg-[#F8F8F6] px-3.5 py-3">
            <p className="text-[11px] text-[#666662]">{item.label}</p>
            <p className="mt-1 text-[17px] font-semibold text-[#292929]">{formatCurrencyAmount(item.value, 'INR')}</p>
          </div>)}
        </div>
      </section>
    </div>
  );
}
