import React from 'react';
import { ArrowUpRight, LogOut, X } from 'lucide-react';
import type { AdminModuleId } from '../types/admin.types';
import { ADMIN_NAV_ITEMS } from './adminNavConfig';

interface AdminSidebarProps {
  activeModule: AdminModuleId;
  onSelectModule: (moduleId: AdminModuleId) => void;
  onReturnToPublicSite: () => void;
  onSignOut: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({
  activeModule,
  onSelectModule,
  onReturnToPublicSite,
  onSignOut,
  onCloseMobile,
  isMobile = false,
}: Omit<AdminSidebarProps, 'mobileOpen'> & { isMobile?: boolean }) {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    moduleId: AdminModuleId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectModule(moduleId);
    onCloseMobile();
  };

  return (
    <div className="flex flex-col h-full bg-[#0D3021] text-[#EDF3EF]">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <a
          href="/admin"
          onClick={(e) => handleNavClick(e, 'overview')}
          className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC8D30] rounded-sm"
        >
          <span className="block font-serif text-[18px] font-bold tracking-[-0.015em] text-white leading-tight truncate">
            Garad Foundation
          </span>
          <span className="block text-[11px] font-medium tracking-[0.04em] text-[#B7CEC0] mt-0.5 truncate">
            Admin Studio · Demo Mode
          </span>
        </a>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="w-10 h-10 -mr-1.5 inline-flex items-center justify-center rounded-md text-[#C9DBD0] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Primary Module Navigation */}
      <nav
        aria-label="Admin Studio navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => handleNavClick(e, item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex items-center justify-between gap-3 min-h-[42px] px-3 py-2 rounded-md text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC8D30] ${
                isActive
                  ? 'bg-white/12 text-white font-semibold'
                  : 'text-[#C6D8CD] hover:text-white hover:bg-white/6'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#E5B35D]'
                      : 'text-[#8FB29E] group-hover:text-[#D9E7DF]'
                  }`}
                />
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </span>
            </a>
          );
        })}
      </nav>

      {/* Sidebar Footer: Isolated Workspace Notice & Public Website Return */}
      <div className="p-3.5 border-t border-white/10 space-y-2 shrink-0">
        <div className="px-3 py-2.5 rounded-md bg-[#082417] border border-white/8">
          <p className="text-[11.5px] font-semibold text-[#E5B35D]">
            Prototype Environment
          </p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#AEC5B7]">
            Isolated admin workspace using fictional local sample data.
          </p>
        </div>

        <div className="flex flex-col gap-1 pt-1">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                return;
              }
              e.preventDefault();
              onCloseMobile();
              onReturnToPublicSite();
            }}
            className="flex items-center justify-between min-h-[40px] px-3 py-2 rounded-md text-[13px] font-medium text-[#C6D8CD] hover:text-white hover:bg-white/8 transition-colors"
          >
            <span className="whitespace-nowrap">View Public Website</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-[#8FB29E]" />
          </a>

          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              onSignOut();
            }}
            className="w-full flex items-center justify-between min-h-[40px] px-3 py-2 rounded-md text-[13px] font-medium text-[#C6D8CD] hover:text-white hover:bg-white/8 transition-colors cursor-pointer text-left"
          >
            <span className="whitespace-nowrap">Sign Out (Demo)</span>
            <LogOut className="w-4 h-4 shrink-0 text-[#8FB29E]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminSidebar(props: AdminSidebarProps) {
  const { mobileOpen, onCloseMobile } = props;

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 border-r border-[#082417]">
        <SidebarContent {...props} />
      </aside>

      {/* Mobile Collapsible Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#081A11]/55 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-[280px] max-w-[84vw] shadow-2xl">
            <SidebarContent {...props} isMobile />
          </aside>
        </div>
      )}
    </>
  );
}
