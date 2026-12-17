import React, { useEffect } from 'react';
import {
  AdminAuthProvider,
  useAdminAuth,
} from './context/AdminAuthContext';
import { AdminLoginScreen } from './components/AdminLoginScreen';
import { AdminLayout } from './layout/AdminLayout';
import {
  getNavItemById,
  resolveModuleFromSubPath,
} from './layout/adminNavConfig';
import { AdminOverviewPage } from './pages/AdminOverviewPage';
import { CampaignsModulePage } from './modules/campaigns/CampaignsModulePage';
import { DonorsModulePage } from './modules/donors/DonorsModulePage';
import { CsrPartnersModulePage } from './modules/csr-partners/CsrPartnersModulePage';
import { VolunteersModulePage } from './modules/volunteers/VolunteersModulePage';
import { ProjectsModulePage } from './modules/projects/ProjectsModulePage';
import { ReportsModulePage } from './modules/reports/ReportsModulePage';
import { SettingsModulePage } from './modules/settings/SettingsModulePage';
import type { AdminModuleId } from './types/admin.types';

interface AdminStudioAppProps {
  subPath: string;
  onNavigateAdminPath: (nextSubPath: string) => void;
  onReturnToPublicSite: () => void;
}

function AdminStudioShell({
  subPath,
  onNavigateAdminPath,
  onReturnToPublicSite,
}: AdminStudioAppProps) {
  const { user, isAuthenticated, signOutDemo } = useAdminAuth();
  const activeModule: AdminModuleId = resolveModuleFromSubPath(subPath);

  // Scope document title while inside /admin and restore when unmounting
  useEffect(() => {
    const previousTitle = document.title;
    const nav = getNavItemById(activeModule);
    document.title = isAuthenticated
      ? `${nav.label} · Garad Foundation Admin Studio`
      : 'Sign In · Garad Foundation Admin Studio';
    return () => {
      document.title = previousTitle;
    };
  }, [activeModule, isAuthenticated]);

  const handleSelectModule = (moduleId: AdminModuleId) => {
    const targetSubPath = moduleId === 'overview' ? '' : moduleId;
    onNavigateAdminPath(targetSubPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAuthenticated || !user) {
    return <AdminLoginScreen onReturnToPublicSite={onReturnToPublicSite} />;
  }

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'overview':
        return (
          <AdminOverviewPage
            user={user}
            onNavigateModule={handleSelectModule}
          />
        );
      case 'campaigns':
        return (
          <CampaignsModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'donors':
        return (
          <DonorsModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'csr-partners':
        return (
          <CsrPartnersModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'volunteers':
        return (
          <VolunteersModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'projects':
        return (
          <ProjectsModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'reports':
        return (
          <ReportsModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
      case 'settings':
        return (
          <SettingsModulePage
            onBackToOverview={() => handleSelectModule('overview')}
          />
        );
    }
  };

  return (
    <AdminLayout
      activeModule={activeModule}
      user={user}
      onSelectModule={handleSelectModule}
      onReturnToPublicSite={onReturnToPublicSite}
      onSignOut={signOutDemo}
    >
      {renderActiveModule()}
    </AdminLayout>
  );
}

export default function AdminStudioApp(props: AdminStudioAppProps) {
  return (
    <AdminAuthProvider>
      <AdminStudioShell {...props} />
    </AdminAuthProvider>
  );
}
