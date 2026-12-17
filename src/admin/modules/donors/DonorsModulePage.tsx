import React, { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function DonorsModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleSummary, setSampleSummary] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      mockAdminStudioService.donors.listDonors(),
      mockAdminStudioService.donors.listRecentDonations(),
    ]).then(([donors, donations]) => {
      if (active) {
        setSampleSummary(
          `${donors.length} sample donor profiles · ${donations.length} sample receipts`
        );
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <ModulePlaceholderPage
      onBackToOverview={onBackToOverview}
      config={{
        title: 'Donor CRM',
        routePath: '/admin/donors',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Supporter relationship workspace for reviewing contribution histories, managing recurring supporters, coordinating 80G tax receipt compliance, and tracking stewardship milestones.',
        icon: HeartHandshake,
        serviceContractName: 'IDonorService',
        sampleRecordSummary: sampleSummary || 'Connected via mock provider',
        plannedCapabilities: [
          {
            heading: 'Unified Supporter Directory',
            detail:
              'Filter individual and recurring contributors by campaign history, city, and communication preferences.',
          },
          {
            heading: 'Receipt & Form 10BD Readiness',
            detail:
              'Track verified receipt issuance and financial-year compliance exports cleanly separated from public checkout.',
          },
          {
            heading: 'Stewardship & Renewal Reminders',
            detail:
              'Maintain transparent engagement logs and annual impact thank-you workflows.',
          },
        ],
        dataModelFields: [
          'receiptRef',
          'contributorName',
          'channel',
          'amountInr',
          'paymentMode',
          'status',
          'recurring',
        ],
      }}
    />
  );
}
