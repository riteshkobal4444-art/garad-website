import {
  MOCK_ANALYTICS,
  MOCK_CAMPAIGNS,
  MOCK_CSR_PARTNERS,
  MOCK_DONORS,
  MOCK_OVERVIEW_PAYLOAD,
  MOCK_PROJECTS,
  MOCK_RECENT_DONATIONS,
  MOCK_REPORTS,
  MOCK_VOLUNTEERS,
} from '../data/mockAdminData';
import type { IAdminStudioService } from './adminService.interface';

/**
 * Local demonstration data provider implementing `IAdminStudioService`.
 * Returns cloned sample data without contacting external APIs or databases.
 */
export const mockAdminStudioService: IAdminStudioService = {
  campaigns: {
    async listCampaigns() {
      return [...MOCK_CAMPAIGNS];
    },
  },
  donors: {
    async listDonors() {
      return [...MOCK_DONORS];
    },
    async listRecentDonations() {
      return [...MOCK_RECENT_DONATIONS];
    },
  },
  csrPartners: {
    async listCsrPartners() {
      return [...MOCK_CSR_PARTNERS];
    },
  },
  volunteers: {
    async listVolunteers() {
      return [...MOCK_VOLUNTEERS];
    },
  },
  projects: {
    async listProjects() {
      return [...MOCK_PROJECTS];
    },
  },
  reports: {
    async listReports() {
      return [...MOCK_REPORTS];
    },
  },
  analytics: {
    async getDashboardAnalytics() {
      return {
        ...MOCK_ANALYTICS,
        monthlyTrends: [...MOCK_ANALYTICS.monthlyTrends],
        campaignPerformance: [...MOCK_ANALYTICS.campaignPerformance],
        projectProgress: [...MOCK_ANALYTICS.projectProgress],
      };
    },
    async getOverviewDashboard() {
      return {
        ...MOCK_OVERVIEW_PAYLOAD,
        impactMetrics: [...MOCK_OVERVIEW_PAYLOAD.impactMetrics],
        campaigns: [...MOCK_OVERVIEW_PAYLOAD.campaigns],
        recentDonations: [...MOCK_OVERVIEW_PAYLOAD.recentDonations],
        recentActivities: [...MOCK_OVERVIEW_PAYLOAD.recentActivities],
        analytics: {
          ...MOCK_OVERVIEW_PAYLOAD.analytics,
          monthlyTrends: [...MOCK_OVERVIEW_PAYLOAD.analytics.monthlyTrends],
          campaignPerformance: [
            ...MOCK_OVERVIEW_PAYLOAD.analytics.campaignPerformance,
          ],
          projectProgress: [...MOCK_OVERVIEW_PAYLOAD.analytics.projectProgress],
        },
      };
    },
  },
};

export function formatInrCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatInrCompact(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)}L`;
  }
  if (amount >= 1000) {
    return `₹${Math.round(amount / 1000)}K`;
  }
  return `₹${amount}`;
}
