import React, { useMemo, useState } from 'react';
import type { DashboardAnalyticsData } from '../types/admin.types';
import {
  formatInrCompact,
  formatInrCurrency,
} from '../services/mockAdminService';

interface AdminAnalyticsChartsProps {
  analytics: DashboardAnalyticsData;
  onOpenProjects: () => void;
  onOpenCampaigns: () => void;
}

export function AdminAnalyticsCharts({
  analytics,
  onOpenProjects,
  onOpenCampaigns,
}: AdminAnalyticsChartsProps) {
  const [trendWindow, setTrendWindow] = useState<'6m' | 'all'>('all');
  const [activeMonthIndex, setActiveMonthIndex] = useState<number | null>(null);

  const visibleTrends = useMemo(() => {
    if (trendWindow === '6m') {
      return analytics.monthlyTrends.slice(-6);
    }
    return analytics.monthlyTrends;
  }, [analytics.monthlyTrends, trendWindow]);

  const maxMonthlyTotal = useMemo(
    () => Math.max(100000, ...visibleTrends.map((d) => d.totalInr)),
    [visibleTrends]
  );

  // Round chart ceiling cleanly to nearest ₹50,000
  const chartCeiling = Math.ceil(maxMonthlyTotal / 50000) * 50000;
  const gridTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) =>
    Math.round(chartCeiling * ratio)
  );

  const inspectedMonth =
    activeMonthIndex !== null && visibleTrends[activeMonthIndex]
      ? visibleTrends[activeMonthIndex]
      : visibleTrends[visibleTrends.length - 1];

  return (
    <section
      aria-labelledby="admin-analytics-heading"
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="admin-analytics-heading"
            className="text-[17px] font-semibold tracking-[-0.01em] text-[#171C19]"
          >
            Analytics Overview
          </h2>
          <p className="text-[13px] text-[#5B6660] mt-0.5">
            Donation trends, campaign target attainment, and active project
            delivery · {analytics.generatedForPeriod}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: Monthly Donation Trends (Individual vs Corporate) */}
        <div className="xl:col-span-7 bg-white border border-[#E2E6E2] rounded-lg p-5 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h3 className="text-[14.5px] font-semibold text-[#171C19]">
                Monthly Donation Trends (Sample Data)
              </h3>
              <p className="text-[12.5px] text-[#5B6660] mt-0.5">
                Stacked monthly breakdown across individual and corporate
                contributions
              </p>
            </div>

            <div
              role="group"
              aria-label="Donation trend time range"
              className="inline-flex items-center p-0.5 rounded-md bg-[#F1F4F1] border border-[#E2E6E2] self-start shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  setTrendWindow('6m');
                  setActiveMonthIndex(null);
                }}
                className={`px-2.5 py-1 text-[12px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  trendWindow === '6m'
                    ? 'bg-white text-[#0D3021] shadow-xs'
                    : 'text-[#5B6660] hover:text-[#171C19]'
                }`}
              >
                Last 6 Months
              </button>
              <button
                type="button"
                onClick={() => {
                  setTrendWindow('all');
                  setActiveMonthIndex(null);
                }}
                className={`px-2.5 py-1 text-[12px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  trendWindow === 'all'
                    ? 'bg-white text-[#0D3021] shadow-xs'
                    : 'text-[#5B6660] hover:text-[#171C19]'
                }`}
              >
                Full FY Period
              </button>
            </div>
          </div>

          {/* Interactive Selected Month Summary Strip */}
          {inspectedMonth && (
            <div className="mt-4 py-2.5 px-3.5 rounded-md bg-[#F8FAF8] border border-[#E7ECE8] flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-[12.5px]">
              <span className="font-semibold text-[#171C19]">
                {inspectedMonth.month} 2026
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tabular-nums text-[12px]">
                <span className="text-[#0D3021]">
                  Individual: {formatInrCurrency(inspectedMonth.individualInr)}
                </span>
                <span className="text-[#9A3B1E]">
                  Corporate: {formatInrCurrency(inspectedMonth.corporateInr)}
                </span>
                <span className="font-semibold text-[#171C19]">
                  Total: {formatInrCurrency(inspectedMonth.totalInr)}
                </span>
              </div>
            </div>
          )}

          {/* Responsive Stacked Bar SVG Chart */}
          <div className="mt-5 w-full overflow-x-auto">
            <svg
              viewBox="0 0 600 225"
              role="img"
              aria-label="Sample monthly donation trends bar chart showing individual and corporate contributions"
              className="w-full min-w-[440px] h-auto select-none"
            >
              {/* Horizontal Gridlines & Y-Axis Labels */}
              {gridTicks.map((tick) => {
                const y = 185 - (tick / chartCeiling) * 160;
                return (
                  <g key={tick}>
                    <line
                      x1="54"
                      x2="588"
                      y1={y}
                      y2={y}
                      stroke="#E6EAE7"
                      strokeWidth="1"
                    />
                    <text
                      x="46"
                      y={y + 4}
                      textAnchor="end"
                      fill="#6D7570"
                      fontSize="10.5"
                      fontFamily="var(--font-mono)"
                    >
                      {formatInrCompact(tick)}
                    </text>
                  </g>
                );
              })}

              {/* Stacked Bars */}
              {visibleTrends.map((point, idx) => {
                const plotWidth = 524;
                const slotWidth = plotWidth / visibleTrends.length;
                const barWidth = Math.min(34, slotWidth * 0.54);
                const x = 60 + idx * slotWidth + (slotWidth - barWidth) / 2;

                const individualHeight =
                  (point.individualInr / chartCeiling) * 160;
                const corporateHeight =
                  (point.corporateInr / chartCeiling) * 160;

                const individualY = 185 - individualHeight;
                const corporateY = individualY - corporateHeight;
                const isHighlighted =
                  activeMonthIndex === idx ||
                  (activeMonthIndex === null &&
                    idx === visibleTrends.length - 1);

                return (
                  <g
                    key={point.month}
                    onMouseEnter={() => setActiveMonthIndex(idx)}
                    onFocus={() => setActiveMonthIndex(idx)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${point.month} 2026: Total ${formatInrCurrency(
                      point.totalInr
                    )}`}
                    className="cursor-pointer outline-none"
                  >
                    {/* Hover Column Backdrop */}
                    <rect
                      x={60 + idx * slotWidth + 2}
                      y={22}
                      width={slotWidth - 4}
                      height={163}
                      rx={4}
                      fill={isHighlighted ? '#F1F5F2' : 'transparent'}
                    />

                    {/* Individual Bar Segment */}
                    <rect
                      x={x}
                      y={individualY}
                      width={barWidth}
                      height={Math.max(0, individualHeight)}
                      rx={corporateHeight > 0 ? 0 : 3}
                      fill={isHighlighted ? '#0D3021' : '#1F523B'}
                    />

                    {/* Corporate Bar Segment */}
                    {corporateHeight > 0 && (
                      <rect
                        x={x}
                        y={corporateY}
                        width={barWidth}
                        height={Math.max(0, corporateHeight)}
                        rx={3}
                        fill={isHighlighted ? '#9A3B1E' : '#C26745'}
                      />
                    )}

                    {/* X-Axis Month Label */}
                    <text
                      x={x + barWidth / 2}
                      y={206}
                      textAnchor="middle"
                      fill={isHighlighted ? '#171C19' : '#5B6660'}
                      fontWeight={isHighlighted ? 600 : 500}
                      fontSize="11"
                      fontFamily="var(--font-sans)"
                    >
                      {point.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Chart Legend */}
          <div className="mt-3 pt-3 border-t border-[#ECEFEC] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5B6660]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#0D3021]"
                />
                <span>Individual Contributions</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#9A3B1E]"
                />
                <span>Corporate / CSR Grants</span>
              </span>
            </div>
            <span>Select or hover a month to inspect figures</span>
          </div>
        </div>

        {/* Right: Campaign Performance + Project Delivery Progress */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          {/* Campaign Performance Attainment */}
          <div className="bg-white border border-[#E2E6E2] rounded-lg p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14.5px] font-semibold text-[#171C19]">
                Campaign Attainment
              </h3>
              <button
                type="button"
                onClick={onOpenCampaigns}
                className="text-[12.5px] font-medium text-[#0D3021] hover:underline cursor-pointer whitespace-nowrap"
              >
                Open Campaign Studio
              </button>
            </div>
            <p className="text-[12.5px] text-[#5B6660] mt-0.5">
              Sample raised share against campaign target
            </p>

            <div className="mt-4 space-y-3.5">
              {analytics.campaignPerformance.map((item) => (
                <div key={item.shortLabel}>
                  <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
                    <span className="font-medium text-[#171C19] truncate">
                      {item.campaignName}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#0D3021] shrink-0">
                      {item.percentAchieved}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full rounded-sm bg-[#EDF1EE] overflow-hidden">
                    <div
                      style={{
                        width: `${Math.min(100, item.percentAchieved)}%`,
                      }}
                      className="h-full bg-[#0D3021] rounded-sm"
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11.5px] font-mono tabular-nums text-[#6D7570]">
                    <span>{formatInrCurrency(item.raisedInr)} raised</span>
                    <span>Target {formatInrCurrency(item.targetInr)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Delivery Progress */}
          <div className="bg-white border border-[#E2E6E2] rounded-lg p-5 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14.5px] font-semibold text-[#171C19]">
                Project Delivery Progress
              </h3>
              <button
                type="button"
                onClick={onOpenProjects}
                className="text-[12.5px] font-medium text-[#0D3021] hover:underline cursor-pointer whitespace-nowrap"
              >
                View All Projects
              </button>
            </div>

            <div className="mt-4 divide-y divide-[#ECEFEC]">
              {analytics.projectProgress.map((project) => (
                <div
                  key={project.id}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#171C19] truncate">
                      {project.title}
                    </p>
                    <p className="text-[11.5px] text-[#5B6660] mt-0.5 truncate">
                      {project.location} · {project.milestonesCompleted}/
                      {project.milestonesTotal} milestones ·{' '}
                      <span
                        className={
                          project.status === 'Needs Review'
                            ? 'text-[#B45309] font-medium'
                            : project.status === 'Completed'
                            ? 'text-[#15803D] font-medium'
                            : 'text-[#0D3021] font-medium'
                        }
                      >
                        {project.status}
                      </span>
                    </p>
                  </div>
                  <div className="text-right shrink-0 w-14">
                    <span className="font-mono tabular-nums text-[12.5px] font-semibold text-[#171C19]">
                      {project.completionPercent}%
                    </span>
                    <div className="mt-1 h-1.5 w-full rounded-sm bg-[#EDF1EE] overflow-hidden">
                      <div
                        style={{ width: `${project.completionPercent}%` }}
                        className={`h-full rounded-sm ${
                          project.status === 'Needs Review'
                            ? 'bg-[#B57921]'
                            : 'bg-[#1F523B]'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
