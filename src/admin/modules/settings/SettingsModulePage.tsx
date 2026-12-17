import React from 'react';
import { Settings } from 'lucide-react';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function SettingsModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  return (
    <ModulePlaceholderPage
      onBackToOverview={onBackToOverview}
      config={{
        title: 'Settings',
        routePath: '/admin/settings',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Administrative configuration centre for workspace roles, access policies, financial-year defaults, and future backend service connectors—kept completely isolated from public website configuration.',
        icon: Settings,
        serviceContractName: 'IAdminStudioService',
        sampleRecordSummary: 'Demonstration mode · Local provider active',
        plannedCapabilities: [
          {
            heading: 'Production Authentication & Role-Based Access',
            detail:
              'Replace the Milestone 01 demonstration login with verified backend authentication and granular administrator roles.',
          },
          {
            heading: 'Data Provider & Integration Configuration',
            detail:
              'Swap the local mock service layer for live database and accounting endpoints without rewriting Admin Studio UI.',
          },
          {
            heading: 'Audit Logging & Governance Defaults',
            detail:
              'Configure Indian financial-year calendars, receipt numbering standards, and safeguarding review gates.',
          },
        ],
        dataModelFields: [
          'workspaceEnvironment',
          'fiscalYearStartMonth',
          'authProviderMode',
          'serviceProviderAdapter',
        ],
      }}
    />
  );
}
