import type {
  AdminCampaign,
  AdminCsrPartner,
  AdminDonationRecord,
  AdminDonorSummary,
  AdminOverviewPayload,
  AdminProjectProgress,
  AdminReportSummary,
  AdminVolunteerRecord,
  DashboardAnalyticsData,
} from '../types/admin.types';

/**
 * Reusable service contracts separating Admin Studio UI rendering from data
 * access. A future backend API client (REST, GraphQL, Supabase, or Firebase)
 * can implement `IAdminStudioService` as a drop-in replacement for the local
 * mock provider without rewriting Admin Studio pages.
 */
export interface ICampaignService {
  listCampaigns(): Promise<AdminCampaign[]>;
}

export interface IDonorService {
  listDonors(): Promise<AdminDonorSummary[]>;
  listRecentDonations(): Promise<AdminDonationRecord[]>;
}

export interface ICsrPartnerService {
  listCsrPartners(): Promise<AdminCsrPartner[]>;
}

export interface IVolunteerService {
  listVolunteers(): Promise<AdminVolunteerRecord[]>;
}

export interface IProjectService {
  listProjects(): Promise<AdminProjectProgress[]>;
}

export interface IReportService {
  listReports(): Promise<AdminReportSummary[]>;
}

export interface IAnalyticsService {
  getDashboardAnalytics(): Promise<DashboardAnalyticsData>;
  getOverviewDashboard(): Promise<AdminOverviewPayload>;
}

export interface IAdminStudioService {
  campaigns: ICampaignService;
  donors: IDonorService;
  csrPartners: ICsrPartnerService;
  volunteers: IVolunteerService;
  projects: IProjectService;
  reports: IReportService;
  analytics: IAnalyticsService;
}
