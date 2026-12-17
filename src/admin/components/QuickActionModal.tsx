import React, { useEffect } from 'react';
import { ArrowRight, Info, X } from 'lucide-react';
import type { AdminModuleId, QuickActionId } from '../types/admin.types';

interface QuickActionMeta {
  title: string;
  targetModule: AdminModuleId;
  targetModuleLabel: string;
  milestoneNote: string;
  plannedWorkflow: string[];
}

const QUICK_ACTION_META: Record<QuickActionId, QuickActionMeta> = {
  'create-campaign': {
    title: 'Create Campaign',
    targetModule: 'campaigns',
    targetModuleLabel: 'Campaign Studio',
    milestoneNote: 'Scheduled for Campaign Studio implementation (Milestone 02).',
    plannedWorkflow: [
      'Define programme focus, target geography, and rupee funding goal',
      'Configure milestone disbursement plan and campaign visibility',
      'Publish campaign brief and track incoming supporter contributions',
    ],
  },
  'add-donor': {
    title: 'Add Donor',
    targetModule: 'donors',
    targetModuleLabel: 'Donor CRM',
    milestoneNote: 'Scheduled for Donor CRM implementation (Milestone 02).',
    plannedWorkflow: [
      'Record supporter contact details and communication preferences',
      'Link verified contribution history and 80G tax receipt eligibility',
      'Schedule stewardship follow-ups without exposing public donor PII',
    ],
  },
  'add-csr-partner': {
    title: 'Add CSR Partner',
    targetModule: 'csr-partners',
    targetModuleLabel: 'CSR Partners',
    milestoneNote: 'Scheduled for CSR Partner Portal implementation (Milestone 02).',
    plannedWorkflow: [
      'Onboard corporate partner profile, sector, and CSR focus areas',
      'Track proposal evaluation, MoU status, and tranche schedules',
      'Attach utilisation certificates and impact review briefs',
    ],
  },
  'register-volunteer': {
    title: 'Register Volunteer',
    targetModule: 'volunteers',
    targetModuleLabel: 'Volunteer Management',
    milestoneNote:
      'Scheduled for Volunteer Management implementation (Milestone 02).',
    plannedWorkflow: [
      'Capture volunteer skills, city, and weekend/weekday availability',
      'Assign orientation sessions and field project chapters',
      'Track participation hours across active Garad Foundation drives',
    ],
  },
  'generate-report': {
    title: 'Generate Report',
    targetModule: 'reports',
    targetModuleLabel: 'Reports & Documents',
    milestoneNote:
      'Scheduled for Reports & Documents automation (Milestone 02).',
    plannedWorkflow: [
      'Select Indian financial year, programme scope, and report template',
      'Compile verified activity outputs and utilisation summaries',
      'Export board-ready and CSR stakeholder PDF/CSV documentation',
    ],
  },
};

interface QuickActionModalProps {
  actionId: QuickActionId | null;
  onClose: () => void;
  onNavigateModule: (moduleId: AdminModuleId) => void;
}

export function QuickActionModal({
  actionId,
  onClose,
  onNavigateModule,
}: QuickActionModalProps) {
  useEffect(() => {
    if (!actionId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [actionId, onClose]);

  if (!actionId) return null;

  const meta = QUICK_ACTION_META[actionId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-action-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-[#081A11]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-white border border-[#DCE1DC] rounded-lg shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E6EAE7] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11.5px] font-semibold text-[#873217]">
              Prototype Interaction · Milestone 01
            </p>
            <h3
              id="quick-action-modal-title"
              className="text-[17px] font-semibold text-[#171C19] mt-0.5"
            >
              {meta.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prototype action modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#5B6660] hover:text-[#171C19] hover:bg-[#F1F4F1] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3.5 rounded-md bg-[#F7F9F7] border border-[#E2E6E2] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#0D3021] shrink-0 mt-0.5" />
            <p className="text-[13px] leading-relaxed text-[#46514B]">
              {meta.milestoneNote} No records are created or written during this
              foundation milestone.
            </p>
          </div>

          <div>
            <p className="text-[12.5px] font-semibold text-[#171C19]">
              Planned workflow in {meta.targetModuleLabel}
            </p>
            <ul className="mt-2.5 space-y-2 text-[13px] text-[#46514B]">
              {meta.plannedWorkflow.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-mono text-[11.5px] font-semibold text-[#0D3021] mt-0.5">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#F8FAF8] border-t border-[#E6EAE7] flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 py-2 rounded-md border border-[#D4DBD6] bg-white hover:bg-[#F3F5F3] text-[13px] font-medium text-[#171C19] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateModule(meta.targetModule);
            }}
            className="min-h-[38px] px-4 py-2 rounded-md bg-[#0D3021] hover:bg-[#16402E] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Open {meta.targetModuleLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
