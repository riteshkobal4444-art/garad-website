/**
 * Isolated TypeScript domain models for Garad Foundation — Admin Studio.
 * Designed so a future backend API provider can implement the exact same
 * contracts without modifying Admin UI components.
 */

export type AdminModuleId =
  | 'overview'
  | 'campaigns'
  | 'donors'
  | 'csr-partners'
  | 'volunteers'
  | 'projects'
  | 'reports'
  | 'settings';

export type QuickActionId =
  | 'create-campaign'
  | 'add-donor'
  | 'add-csr-partner'
  | 'register-volunteer'
  | 'generate-report';

export interface AdminDemoUser {
  id: string;
  name: string;
  roleLabel: string;
  department: string;
  demoEmail: string;
  initials: string;
  signedInAt: string;
}

export interface ImpactMetricCard {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  changeLabel: string;
  periodLabel: string;
  isSampleData: true;
}

export type CampaignStatus = 'Active' | 'Scheduled' | 'Wrapping Up';

export interface AdminCampaign {
  id: string;
  code: string;
  name: string;
  programmeArea: string;
  region: string;
  targetAmountInr: number;
  raisedAmountInr: number;
  supportersCount: number;
  status: CampaignStatus;
  endDate: string;
  leadCoordinator: string;
}

export type DonorChannel = 'Individual' | 'Corporate';
export type DonationStatus = 'Verified' | 'Pending Receipt' | 'Processing';

export interface AdminDonationRecord {
  id: string;
  receiptRef: string;
  contributorName: string;
  channel: DonorChannel;
  campaignName: string;
  amountInr: number;
  date: string;
  paymentMode: string;
  status: DonationStatus;
}

export interface DonationOverviewSummary {
  totalDonationsInr: number;
  individualTotalInr: number;
  corporateTotalInr: number;
  individualCount: number;
  corporateCount: number;
  averageGiftInr: number;
  fiscalPeriodLabel: string;
}

export interface AdminDonorSummary {
  id: string;
  name: string;
  type: DonorChannel;
  city: string;
  totalContributedInr: number;
  lastContributionDate: string;
  recurring: boolean;
}

export interface AdminCsrPartner {
  id: string;
  organisationName: string;
  sector: string;
  focusArea: string;
  committedGrantInr: number;
  stage: 'Active MoU' | 'Proposal Review' | 'Renewal Discussion';
  contactRole: string;
}

export interface AdminVolunteerRecord {
  id: string;
  name: string;
  city: string;
  track: string;
  availability: string;
  registeredDate: string;
  status: 'Active' | 'Orientation' | 'New Registration';
}

export interface AdminProjectProgress {
  id: string;
  code: string;
  title: string;
  category: string;
  location: string;
  completionPercent: number;
  milestonesCompleted: number;
  milestonesTotal: number;
  status: 'On Track' | 'Needs Review' | 'Completed';
  updatedAt: string;
}

export interface AdminReportSummary {
  id: string;
  title: string;
  reportType: 'Annual Report' | 'CSR Utilisation' | 'Activity Brief' | 'Audit Pack';
  fiscalYear: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  lastUpdated: string;
}

export type ActivityFeedCategory = 'campaign' | 'project' | 'volunteer';

export interface AdminActivityFeedItem {
  id: string;
  category: ActivityFeedCategory;
  title: string;
  detail: string;
  actor: string;
  timestampLabel: string;
  targetModule: AdminModuleId;
}

export interface MonthlyDonationPoint {
  month: string;
  individualInr: number;
  corporateInr: number;
  totalInr: number;
}

export interface DashboardAnalyticsData {
  generatedForPeriod: string;
  monthlyTrends: MonthlyDonationPoint[];
  campaignPerformance: {
    campaignName: string;
    shortLabel: string;
    targetInr: number;
    raisedInr: number;
    percentAchieved: number;
  }[];
  projectProgress: AdminProjectProgress[];
}

export interface AdminOverviewPayload {
  isSampleDataset: true;
  datasetNotice: string;
  impactMetrics: ImpactMetricCard[];
  campaigns: AdminCampaign[];
  donationSummary: DonationOverviewSummary;
  recentDonations: AdminDonationRecord[];
  recentActivities: AdminActivityFeedItem[];
  analytics: DashboardAnalyticsData;
}
