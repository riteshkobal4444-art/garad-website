import React, { useEffect, useState } from 'react';
import type { AdminDemoUser, AdminModuleId } from '../types/admin.types';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';

interface AdminLayoutProps {
  activeModule: AdminModuleId;
  user: AdminDemoUser;
  onSelectModule: (moduleId: AdminModuleId) => void;
  onReturnToPublicSite: () => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

export function AdminLayout({
  activeModule,
  user,
  onSelectModule,
  onReturnToPublicSite,
  onSignOut,
  children,
}: AdminLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-[#F6F7F5] text-[#171C19] font-sans antialiased">
      <AdminSidebar
        activeModule={activeModule}
        onSelectModule={onSelectModule}
        onReturnToPublicSite={onReturnToPublicSite}
        onSignOut={onSignOut}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-[260px] flex flex-col min-h-screen min-w-0">
        <AdminHeader
          activeModule={activeModule}
          user={user}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSelectOverview={() => onSelectModule('overview')}
          onSignOut={onSignOut}
        />

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0">
          {children}
        </main>

        <footer className="border-t border-[#E2E6E2] bg-white px-4 sm:px-6 lg:px-8 py-3.5 text-[12px] text-[#5B6660] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <span>
            Garad Foundation · Admin Studio (Isolated Foundation Architecture)
          </span>
          <span>
            Demonstration workspace · Sample data only · Public site unaffected
          </span>
        </footer>
      </div>
    </div>
  );
}
