import React, { useEffect, useState } from 'react';
import { FileBarChart2 } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function ReportsModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleCount, setSampleCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    mockAdminStudioService.reports.listReports().then((rows) => {
      if (active) setSampleCount(rows.length);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <ModulePlaceholderPage
      onBackToOverview={onBackToOverview}
      config={{
        title: 'Reports & Documents',
        routePath: '/admin/reports',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Central repository for compiling Garad Foundation Annual Reports, CSR utilisation summaries, activity briefs, and audit-ready financial-year packs.',
        icon: FileBarChart2,
        serviceContractName: 'IReportService',
        sampleRecordSummary: `${sampleCount} sample report items connected via mock provider`,
        plannedCapabilities: [
          {
            heading: 'Annual Report Compilation',
            detail:
              'Assemble structured April–March financial-year annual reports using Garad Foundation’s verified branding rules.',
          },
          {
            heading: 'CSR Stakeholder & Grant Briefs',
            detail:
              'Generate targeted programme utilisation documents for institutional partners.',
          },
          {
            heading: 'Document Versioning & Audit Trail',
            detail:
              'Track draft, review, and published states cleanly before making documents publicly downloadable.',
          },
        ],
        dataModelFields: [
          'title',
          'reportType',
          'fiscalYear',
          'status',
          'lastUpdated',
        ],
      }}
    />
  );
}
