import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  FileBarChart2,
  Megaphone,
  Plus,
  Search,
  UserPlus,
} from 'lucide-react';
import type {
  ActivityFeedCategory,
  AdminDemoUser,
  AdminModuleId,
  AdminOverviewPayload,
  DonorChannel,
  QuickActionId,
} from '../types/admin.types';
import {
  formatInrCurrency,
  mockAdminStudioService,
} from '../services/mockAdminService';
import { AdminAnalyticsCharts } from '../components/AdminAnalyticsCharts';
import { QuickActionModal } from '../components/QuickActionModal';

interface AdminOverviewPageProps {
  user: AdminDemoUser;
  onNavigateModule: (moduleId: AdminModuleId) => void;
}

const QUICK_ACTIONS: {
  id: QuickActionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  primary?: boolean;
}[] = [
  { id: 'create-campaign', label: 'Create Campaign', icon: Megaphone, primary: true },
  { id: 'add-donor', label: 'Add Donor', icon: Plus },
  { id: 'add-csr-partner', label: 'Add CSR Partner', icon: Building2 },
  { id: 'register-volunteer', label: 'Register Volunteer', icon: UserPlus },
  { id: 'generate-report', label: 'Generate Report', icon: FileBarChart2 },
];

export function AdminOverviewPage({
  user,
  onNavigateModule,
}: AdminOverviewPageProps) {
  const [data, setData] = useState<AdminOverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);

  // Donation table live filter state
  const [channelFilter, setChannelFilter] = useState<'All' | DonorChannel>('All');
  const [donationSearch, setDonationSearch] = useState('');

  // Recent activity feed filter state
  const [activityFilter, setActivityFilter] = useState<'all' | ActivityFeedCategory>(
    'all'
  );

  // Quick action prototype preview modal
  const [activeQuickAction, setActiveQuickAction] =
    useState<QuickActionId | null>(null);

  useEffect(() => {
    let mounted = true;
    mockAdminStudioService.analytics.getOverviewDashboard().then((payload) => {
      if (mounted) {
        setData(payload);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const currentDateFormatted = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  const filteredDonations = useMemo(() => {
    if (!data) return [];
    const q = donationSearch.trim().toLowerCase();
    return data.recentDonations.filter((record) => {
      const matchesChannel =
        channelFilter === 'All' || record.channel === channelFilter;
      const matchesQuery =
        !q ||
        record.contributorName.toLowerCase().includes(q) ||
        record.campaignName.toLowerCase().includes(q) ||
        record.receiptRef.toLowerCase().includes(q);
      return matchesChannel && matchesQuery;
    });
  }, [data, channelFilter, donationSearch]);

  const filteredActivities = useMemo(() => {
    if (!data) return [];
    if (activityFilter === 'all') return data.recentActivities;
    return data.recentActivities.filter((item) => item.category === activityFilter);
  }, [data, activityFilter]);

  if (loading || !data) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
        <div className="h-24 rounded-lg bg-white border border-[#E2E6E2] animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-28 rounded-lg bg-white border border-[#E2E6E2] animate-pulse"
            />
          ))}
        </div>
        <div className="h-72 rounded-lg bg-white border border-[#E2E6E2] animate-pulse" />
      </div>
    );
  }

  const individualSharePct = Math.round(
    (data.donationSummary.individualTotalInr /
      data.donationSummary.totalDonationsInr) *
      100
  );
  const corporateSharePct = 100 - individualSharePct;

  return (
    <div className="space-y-8">
      {/* A. WELCOME SECTION + F. QUICK ACTIONS */}
      <section className="bg-white border border-[#E2E6E2] rounded-lg p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="text-[12.5px] font-medium text-[#5B6660]">
              Garad Foundation Admin Studio · {currentDateFormatted}
            </p>
            <h1 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#171C19] leading-tight">
              Welcome back, {user.name.replace(/\s*\(Demo\)$/i, '')}
            </h1>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5B6660] max-w-2xl">
              Monitor sample campaign momentum, review demonstration supporter
              records, and jump into upcoming foundation workspace modules.
            </p>
          </div>

          <div className="text-[12px] text-[#873217] bg-[#FAF6F0] border border-[#E8DEC9] rounded-md px-3.5 py-2.5 lg:max-w-xs shrink-0">
            <p className="font-semibold">Demonstration Data Active</p>
            <p className="mt-0.5 text-[#5A4C3C] leading-relaxed">
              Figures below are fictional sample data for layout review and do
              not reflect official Garad Foundation totals.
            </p>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="mt-5 pt-5 border-t border-[#ECEFEC]">
          <p className="text-[12px] font-semibold text-[#5B6660] mb-3">
            Quick Actions
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => setActiveQuickAction(action.id)}
                  className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    action.primary
                      ? 'bg-[#0D3021] hover:bg-[#16402E] text-white font-semibold'
                      : 'bg-white hover:bg-[#F3F6F4] text-[#171C19] border border-[#D7DDD8]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      action.primary ? 'text-[#E5B35D]' : 'text-[#0D3021]'
                    }`}
                  />
                  <span>{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* B. IMPACT OVERVIEW CARDS (SAMPLE DATA) */}
      <section aria-labelledby="impact-overview-heading">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3.5">
          <h2
            id="impact-overview-heading"
            className="text-[17px] font-semibold tracking-[-0.01em] text-[#171C19]"
          >
            Impact Overview
          </h2>
          <span className="text-[12px] text-[#6D7570]">
            Fictional sample metrics · Not actual Garad Foundation figures
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {data.impactMetrics.map((metric) => (
            <div
              key={metric.id}
              className="bg-white border border-[#E2E6E2] rounded-lg p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#5B6660]">
                  {metric.label}
                </span>
                <span className="text-[11px] font-medium text-[#873217]">
                  Sample
                </span>
              </div>

              <p className="mt-3 font-mono tabular-nums text-[28px] font-semibold tracking-[-0.02em] text-[#171C19] leading-none">
                {metric.formattedValue}
              </p>

              <p className="mt-3 pt-2.5 border-t border-[#F0F2F0] text-[12px] text-[#5B6660]">
                <span className="font-medium text-[#0D3021]">
                  {metric.changeLabel}
                </span>{' '}
                · {metric.periodLabel}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* C. CAMPAIGN OVERVIEW + E. RECENT ACTIVITIES */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* C. Campaign Overview */}
        <div className="xl:col-span-7 bg-white border border-[#E2E6E2] rounded-lg p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECEFEC]">
            <div>
              <h2 className="text-[16px] font-semibold text-[#171C19]">
                Active Campaigns (Sample)
              </h2>
              <p className="text-[12.5px] text-[#5B6660] mt-0.5">
                Current targets, demonstration funds raised, and delivery status
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('campaigns')}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0D3021] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>Manage Campaigns</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#ECEFEC] flex-1">
            {data.campaigns.map((campaign) => {
              const pct = Math.min(
                100,
                Math.round(
                  (campaign.raisedAmountInr / campaign.targetAmountInr) * 100
                )
              );
              return (
                <div key={campaign.id} className="py-4 first:pt-4 last:pb-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-semibold text-[#171C19] truncate">
                        {campaign.name}
                      </h3>
                      <p className="text-[12px] text-[#5B6660] mt-0.5">
                        {campaign.programmeArea} · {campaign.region} · Ends{' '}
                        {campaign.endDate} ·{' '}
                        <span
                          className={
                            campaign.status === 'Wrapping Up'
                              ? 'text-[#B45309] font-medium'
                              : 'text-[#15803D] font-medium'
                          }
                        >
                          {campaign.status}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-[13px] font-semibold text-[#0D3021] shrink-0">
                      {pct}% funded
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 w-full rounded-sm bg-[#EDF1EE] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-sm ${
                        campaign.status === 'Wrapping Up'
                          ? 'bg-[#B57921]'
                          : 'bg-[#0D3021]'
                      }`}
                    />
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5B6660]">
                    <span className="font-mono tabular-nums">
                      <strong className="font-semibold text-[#171C19]">
                        {formatInrCurrency(campaign.raisedAmountInr)}
                      </strong>{' '}
                      raised of {formatInrCurrency(campaign.targetAmountInr)}{' '}
                      target
                    </span>
                    <span className="font-mono tabular-nums">
                      {campaign.supportersCount} sample supporters
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* E. Recent Activities Feed */}
        <div className="xl:col-span-5 bg-white border border-[#E2E6E2] rounded-lg p-5 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#ECEFEC]">
            <div>
              <h2 className="text-[16px] font-semibold text-[#171C19]">
                Recent Activity Feed
              </h2>
              <p className="text-[12.5px] text-[#5B6660] mt-0.5">
                Sample campaign, project, and volunteer updates
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter recent activities"
              className="inline-flex items-center p-0.5 rounded-md bg-[#F1F4F1] border border-[#E2E6E2] self-start shrink-0"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'campaign', label: 'Campaigns' },
                  { id: 'project', label: 'Projects' },
                  { id: 'volunteer', label: 'Volunteers' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivityFilter(tab.id)}
                  className={`px-2 py-1 text-[11.5px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    activityFilter === tab.id
                      ? 'bg-white text-[#0D3021] shadow-xs'
                      : 'text-[#5B6660] hover:text-[#171C19]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#ECEFEC] flex-1">
            {filteredActivities.map((item) => (
              <div key={item.id} className="py-3.5 first:pt-4 last:pb-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium text-[#5B6660]">
                      <span className="capitalize text-[#0D3021] font-semibold">
                        {item.category}
                      </span>{' '}
                      · {item.timestampLabel}
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium text-[#171C19] leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[12.5px] text-[#5B6660] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateModule(item.targetModule)}
                    aria-label={`Open ${item.targetModule} module`}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#5B6660] hover:text-[#0D3021] hover:bg-[#F1F4F1] transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. DONATION OVERVIEW & RECENT DONATION RECORDS TABLE */}
      <section
        aria-labelledby="donation-overview-heading"
        className="bg-white border border-[#E2E6E2] rounded-lg overflow-hidden"
      >
        <div className="p-5 border-b border-[#ECEFEC]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h2
                id="donation-overview-heading"
                className="text-[16px] font-semibold text-[#171C19]"
              >
                Donation Overview (Sample Data)
              </h2>
              <p className="text-[12.5px] text-[#5B6660] mt-0.5">
                {data.donationSummary.fiscalPeriodLabel} · Synthetic records for
                CRM preview only
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('donors')}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0D3021] hover:underline cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              <span>Open Donor CRM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3-Column Financial Summary Strip */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#F0F2F0]">
            <div>
              <p className="text-[12px] font-medium text-[#5B6660]">
                Total Sample Donations
              </p>
              <p className="mt-1 font-mono tabular-nums text-[22px] font-semibold text-[#171C19]">
                {formatInrCurrency(data.donationSummary.totalDonationsInr)}
              </p>
              <p className="mt-0.5 text-[12px] text-[#6D7570] font-mono tabular-nums">
                {data.donationSummary.individualCount +
                  data.donationSummary.corporateCount}{' '}
                sample records · Avg{' '}
                {formatInrCurrency(data.donationSummary.averageGiftInr)}
              </p>
            </div>

            <div className="md:border-l md:border-[#ECEFEC] md:pl-4">
              <p className="text-[12px] font-medium text-[#5B6660]">
                Individual Contributions
              </p>
              <p className="mt-1 font-mono tabular-nums text-[22px] font-semibold text-[#0D3021]">
                {formatInrCurrency(data.donationSummary.individualTotalInr)}
              </p>
              <p className="mt-0.5 text-[12px] text-[#6D7570] font-mono tabular-nums">
                {individualSharePct}% share ·{' '}
                {data.donationSummary.individualCount} contributions
              </p>
            </div>

            <div className="md:border-l md:border-[#ECEFEC] md:pl-4">
              <p className="text-[12px] font-medium text-[#5B6660]">
                Corporate & CSR Contributions
              </p>
              <p className="mt-1 font-mono tabular-nums text-[22px] font-semibold text-[#9A3B1E]">
                {formatInrCurrency(data.donationSummary.corporateTotalInr)}
              </p>
              <p className="mt-0.5 text-[12px] text-[#6D7570] font-mono tabular-nums">
                {corporateSharePct}% share ·{' '}
                {data.donationSummary.corporateCount} partner tranches
              </p>
            </div>
          </div>

          {/* Search & Channel Filter Toolbar */}
          <div className="mt-5 pt-4 border-t border-[#F0F2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter donations by channel"
              className="inline-flex items-center p-0.5 rounded-md bg-[#F1F4F1] border border-[#E2E6E2] self-start"
            >
              {(['All', 'Individual', 'Corporate'] as const).map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setChannelFilter(channel)}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    channelFilter === channel
                      ? 'bg-white text-[#0D3021] shadow-xs'
                      : 'text-[#5B6660] hover:text-[#171C19]'
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#7A847E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={donationSearch}
                onChange={(e) => setDonationSearch(e.target.value)}
                placeholder="Filter contributor, campaign, or ref..."
                aria-label="Filter recent donation records"
                className="w-full h-9 pl-9 pr-3 rounded-md border border-[#D7DDD8] bg-white text-[13px] text-[#171C19] placeholder:text-[#8B958F] focus:outline-none focus:border-[#0D3021] focus:ring-2 focus:ring-[#0D3021]/15"
              />
            </div>
          </div>
        </div>

        {/* Responsive Data Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8FAF8] border-b border-[#E6EAE7] text-[11.5px] font-semibold text-[#5B6660]">
                <th className="py-2.5 pl-5 pr-3">Reference</th>
                <th className="py-2.5 px-3">Contributor (Sample)</th>
                <th className="py-2.5 px-3">Channel</th>
                <th className="py-2.5 px-3">Campaign</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 pr-5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEC] text-[13px]">
              {filteredDonations.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 px-5 text-center text-[#5B6660]"
                  >
                    <p className="font-medium text-[#171C19]">
                      No sample donation records match your current filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setChannelFilter('All');
                        setDonationSearch('');
                      }}
                      className="mt-2.5 px-3 py-1.5 rounded-md border border-[#D4DBD6] bg-white hover:bg-[#F3F5F3] text-[12.5px] font-medium text-[#0D3021] cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredDonations.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-[#FAFBF9] transition-colors"
                  >
                    <td className="py-3 pl-5 pr-3 font-mono text-[12px] text-[#5B6660] whitespace-nowrap">
                      {record.receiptRef}
                    </td>
                    <td className="py-3 px-3 font-medium text-[#171C19]">
                      <div>{record.contributorName}</div>
                      <div className="text-[11.5px] font-normal text-[#6D7570]">
                        {record.paymentMode}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[#46514B] whitespace-nowrap">
                      {record.channel}
                    </td>
                    <td className="py-3 px-3 text-[#46514B] max-w-[230px] truncate">
                      {record.campaignName}
                    </td>
                    <td className="py-3 px-3 font-mono text-[12px] text-[#5B6660] whitespace-nowrap">
                      {record.date}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`text-[12.5px] font-medium ${
                          record.status === 'Verified'
                            ? 'text-[#15803D]'
                            : record.status === 'Pending Receipt'
                            ? 'text-[#B45309]'
                            : 'text-[#46514B]'
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-5 text-right font-mono tabular-nums font-semibold text-[#171C19] whitespace-nowrap">
                      {formatInrCurrency(record.amountInr)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* G. ANALYTICS SECTION */}
      <AdminAnalyticsCharts
        analytics={data.analytics}
        onOpenCampaigns={() => onNavigateModule('campaigns')}
        onOpenProjects={() => onNavigateModule('projects')}
      />

      {/* Prototype Quick-Action Modal */}
      <QuickActionModal
        actionId={activeQuickAction}
        onClose={() => setActiveQuickAction(null)}
        onNavigateModule={onNavigateModule}
      />
    </div>
  );
}
