import React from 'react';
import { ChevronRight, LogOut, Menu } from 'lucide-react';
import type { AdminDemoUser, AdminModuleId } from '../types/admin.types';
import { getNavItemById } from './adminNavConfig';

interface AdminHeaderProps {
  activeModule: AdminModuleId;
  user: AdminDemoUser;
  onOpenMobileMenu: () => void;
  onSelectOverview: () => void;
  onSignOut: () => void;
}

export function AdminHeader({
  activeModule,
  user,
  onOpenMobileMenu,
  onSelectOverview,
  onSignOut,
}: AdminHeaderProps) {
  const currentNav = getNavItemById(activeModule);

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E2E6E2] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left Zone: Mobile Drawer Trigger + Breadcrumb Trail */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 -ml-1.5 inline-flex items-center justify-center rounded-md text-[#171C19] hover:bg-[#F1F4F1] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px] min-w-0"
        >
          <button
            type="button"
            onClick={onSelectOverview}
            className="text-[#5B6660] hover:text-[#0D3021] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Admin Studio
          </button>
          <ChevronRight
            className="w-3.5 h-3.5 text-[#9AA59F] shrink-0"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#171C19] truncate">
            {currentNav.label}
          </span>
        </nav>
      </div>

      {/* Right Zone: Demo Account Identity + Sign Out */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <div className="hidden md:flex items-center gap-2 text-[12px] text-[#5B6660] pr-3 border-r border-[#E2E6E2] whitespace-nowrap">
          <span className="font-medium text-[#873217]">Sample Data Mode</span>
          <span aria-hidden="true">·</span>
          <span>Milestone 01</span>
        </div>

        <div className="flex items-center gap-2.5 min-w-0">
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-md bg-[#EEF4F0] border border-[#D4E2D9] text-[#0D3021] font-mono text-[12px] font-semibold flex items-center justify-center shrink-0"
          >
            {user.initials}
          </div>
          <div className="hidden sm:block leading-tight min-w-0">
            <p className="text-[13px] font-semibold text-[#171C19] truncate max-w-[175px]">
              {user.name}
            </p>
            <p className="text-[11.5px] text-[#5B6660] truncate max-w-[175px]">
              {user.roleLabel}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          aria-label="Sign out of demonstration session"
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-md border border-[#DCE1DC] bg-white hover:bg-[#F5F7F5] text-[12.5px] font-medium text-[#171C19] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <LogOut className="w-3.5 h-3.5 text-[#5B6660]" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}
