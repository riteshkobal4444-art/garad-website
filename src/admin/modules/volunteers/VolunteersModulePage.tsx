import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { mockAdminStudioService } from '../../services/mockAdminService';
import { ModulePlaceholderPage } from '../ModulePlaceholderPage';

export function VolunteersModulePage({
  onBackToOverview,
}: {
  onBackToOverview: () => void;
}) {
  const [sampleCount, setSampleCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    mockAdminStudioService.volunteers.listVolunteers().then((rows) => {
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
        title: 'Volunteer Management',
        routePath: '/admin/volunteers',
        milestoneLabel: 'Planned for Milestone 02',
        summary:
          'Operations module for reviewing incoming volunteer applications, scheduling orientations, coordinating regional chapters, and logging field participation across Garad Foundation drives.',
        icon: Users,
        serviceContractName: 'IVolunteerService',
        sampleRecordSummary: `${sampleCount} sample volunteer records connected via mock provider`,
        plannedCapabilities: [
          {
            heading: 'Application Review & Onboarding',
            detail:
              'Review volunteer skill tracks, city availability, and orientation status in a structured queue.',
          },
          {
            heading: 'Field Roster & Drive Coordination',
            detail:
              'Assign volunteers to kit assembly, school distributions, workshops, and documentation teams.',
          },
          {
            heading: 'Participation & Certificate Records',
            detail:
              'Track verified volunteer engagement hours for institutional appreciation letters and certificates.',
          },
        ],
        dataModelFields: [
          'name',
          'city',
          'track',
          'availability',
          'registeredDate',
          'status',
        ],
      }}
    />
  );
}
