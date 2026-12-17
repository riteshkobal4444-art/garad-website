import type { LucideIcon } from 'lucide-react';
import {
  Building2,
  FileBarChart2,
  FolderKanban,
  HeartHandshake,
  LayoutDashboard,
  Megaphone,
  Settings,
  Users,
} from 'lucide-react';
import type { AdminModuleId } from '../types/admin.types';

export interface AdminNavItem {
  id: AdminModuleId;
  label: string;
  shortLabel: string;
  path: string;
  description: string;
  icon: LucideIcon;
  status: 'Active' | 'Milestone 02+';
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    shortLabel: 'Overview',
    path: '/admin',
    description: 'Executive snapshot of sample campaigns, donations, and impact',
    icon: LayoutDashboard,
    status: 'Active',
  },
  {
    id: 'campaigns',
    label: 'Campaign Studio',
    shortLabel: 'Campaigns',
    path: '/admin/campaigns',
    description: 'Plan, monitor, and coordinate fundraising campaigns',
    icon: Megaphone,
    status: 'Milestone 02+',
  },
  {
    id: 'donors',
    label: 'Donor CRM',
    shortLabel: 'Donor CRM',
    path: '/admin/donors',
    description: 'Manage individual supporters, receipts, and stewardship',
    icon: HeartHandshake,
    status: 'Milestone 02+',
  },
  {
    id: 'csr-partners',
    label: 'CSR Partners',
    shortLabel: 'CSR Partners',
    path: '/admin/csr-partners',
    description: 'Corporate partnerships, MoU pipelines, and grant tranches',
    icon: Building2,
    status: 'Milestone 02+',
  },
  {
    id: 'volunteers',
    label: 'Volunteer Management',
    shortLabel: 'Volunteers',
    path: '/admin/volunteers',
    description: 'Volunteer onboarding, availability rosters, and chapter assignment',
    icon: Users,
    status: 'Milestone 02+',
  },
  {
    id: 'projects',
    label: 'Projects & Impact',
    shortLabel: 'Projects',
    path: '/admin/projects',
    description: 'Track field programmes, milestones, and village outreach metrics',
    icon: FolderKanban,
    status: 'Milestone 02+',
  },
  {
    id: 'reports',
    label: 'Reports & Documents',
    shortLabel: 'Reports',
    path: '/admin/reports',
    description: 'Annual reports, CSR utilisation briefs, and audit packs',
    icon: FileBarChart2,
    status: 'Milestone 02+',
  },
  {
    id: 'settings',
    label: 'Settings',
    shortLabel: 'Settings',
    path: '/admin/settings',
    description: 'Workspace preferences, role policies, and integration readiness',
    icon: Settings,
    status: 'Milestone 02+',
  },
];

export function resolveModuleFromSubPath(subPath: string): AdminModuleId {
  const clean = subPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean || clean === 'overview') return 'overview';
  const match = ADMIN_NAV_ITEMS.find(
    (item) => item.id === clean || item.path === `/admin/${clean}`
  );
  return match ? match.id : 'overview';
}

export function getNavItemById(id: AdminModuleId): AdminNavItem {
  return ADMIN_NAV_ITEMS.find((item) => item.id === id) ?? ADMIN_NAV_ITEMS[0];
}
