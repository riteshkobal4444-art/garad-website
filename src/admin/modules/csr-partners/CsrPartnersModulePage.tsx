import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function CsrPartnersModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleCount, setSampleCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    mockAdminStudioService.csrPartners.listCsrPartners().then((rows) => {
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
        title: 'CSR Partners',
        routePath: '/admin/csr-partners',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Corporate partnership hub for managing institutional enquiries, MoU timelines, grant tranche schedules, and CSR utilisation reporting across education, health, and youth programmes.',
        icon: Building2,
        serviceContractName: 'ICsrPartnerService',
        sampleRecordSummary: `${sampleCount} sample partner records connected via mock provider`,
        plannedCapabilities: [
          {
            heading: 'Institutional Pipeline Management',
            detail:
              'Move corporate enquiries cleanly across initial outreach, proposal review, active MoU, and renewal discussions.',
          },
          {
            heading: 'Grant Tranche & Utilisation Tracking',
            detail:
              'Pair committed CSR funds against specific field projects and scheduled disbursement milestones.',
          },
          {
            heading: 'Partner Compliance Packs',
            detail:
              'Organise 80G, 12A, CSR-1, and project impact briefs for corporate review committees.',
          },
        ],
        dataModelFields: [
          'organisationName',
          'sector',
          'focusArea',
          'committedGrantInr',
          'stage',
          'contactRole',
        ],
      }}
    />
  );
}
