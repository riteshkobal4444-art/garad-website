import React, { useEffect, useState } from 'react';
import { FolderKanban } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function ProjectsModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleCount, setSampleCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    mockAdminStudioService.projects.listProjects().then((rows) => {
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
        title: 'Projects & Impact',
        routePath: '/admin/projects',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Programme delivery workspace for managing field initiatives, village outreach milestones, beneficiary verification notes, and archival publishing drafts aligned with Indian financial years.',
        icon: FolderKanban,
        serviceContractName: 'IProjectService',
        sampleRecordSummary: `${sampleCount} sample project records connected via mock provider`,
        plannedCapabilities: [
          {
            heading: 'Field Milestone & Village Tracking',
            detail:
              'Monitor multi-phase initiatives such as kit assembly, school distributions, and workshops separately and accurately.',
          },
          {
            heading: 'Safeguarding & Verification Checklist',
            detail:
              'Distinguish programme targets from confirmed counts and verify authentic event photography before publishing.',
          },
          {
            heading: 'Financial-Year Impact Rollups',
            detail:
              'Aggregate April–March Indian financial-year outputs without overwriting historical archive records.',
          },
        ],
        dataModelFields: [
          'code',
          'title',
          'category',
          'location',
          'completionPercent',
          'milestonesCompleted',
          'status',
        ],
      }}
    />
  );
}
