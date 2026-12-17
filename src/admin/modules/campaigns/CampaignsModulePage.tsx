import React, { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function CampaignsModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleCount, setSampleCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    mockAdminStudioService.campaigns.listCampaigns().then((rows) => {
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
        title: 'Campaign Studio',
        routePath: '/admin/campaigns',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Dedicated campaign workspace for creating fundraising drives, setting INR targets, managing regional outreach milestones, and reviewing campaign performance across Indian financial years.',
        icon: Megaphone,
        serviceContractName: 'ICampaignService',
        sampleRecordSummary: `${sampleCount} sample campaigns connected via mock provider`,
        plannedCapabilities: [
          {
            heading: 'Campaign Creation & Goal Structuring',
            detail:
              'Configure campaign titles, programme focus areas, target budgets, timelines, and coordinator ownership.',
          },
          {
            heading: 'Milestone Progress & Attribution Tracking',
            detail:
              'Monitor individual and corporate contributions linked to each drive with financial-year summaries.',
          },
          {
            heading: 'Stakeholder Update Briefs',
            detail:
              'Prepare structured progress updates and archival exports once campaigns wrap up.',
          },
        ],
        dataModelFields: [
          'code',
          'name',
          'programmeArea',
          'region',
          'targetAmountInr',
          'raisedAmountInr',
          'status',
          'endDate',
        ],
      }}
    />
  );
}
