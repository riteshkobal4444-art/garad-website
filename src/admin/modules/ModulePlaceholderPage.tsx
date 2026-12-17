import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowLeft, Layers } from 'lucide-react';

export interface ModulePlaceholderConfig {
  title: string;
  routePath: string;
  milestoneLabel: string;
  summary: string;
  icon: LucideIcon;
  serviceContractName: string;
  sampleRecordSummary?: string;
  plannedCapabilities: {
    heading: string;
    detail: string;
  }[];
  dataModelFields: string[];
}

interface ModulePlaceholderPageProps {
  config: ModulePlaceholderConfig;
  onBackToOverview: () => void;
}

export function ModulePlaceholderPage({
  config,
  onBackToOverview,
}: ModulePlaceholderPageProps) {
  const Icon = config.icon;

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <section className="bg-white border border-[#E2E6E2] rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-11 h-11 rounded-md bg-[#EEF4F0] border border-[#D4E2D9] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-[#0D3021]" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-[#873217]">
                {config.milestoneLabel} · Isolated Route{' '}
                <span className="font-mono text-[#5B6660]">
                  {config.routePath}
                </span>
              </p>
              <h1 className="mt-1 font-serif text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#171C19]">
                {config.title}
              </h1>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5B6660] max-w-2xl">
                {config.summary}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-md border border-[#D7DDD8] bg-white hover:bg-[#F3F6F4] text-[13px] font-medium text-[#171C19] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start"
          >
            <ArrowLeft className="w-4 h-4 text-[#0D3021]" />
            <span>Back to Overview</span>
          </button>
        </div>

        {/* Service Readiness Notice */}
        <div className="mt-5 pt-4 border-t border-[#ECEFEC] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#5B6660]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0D3021] shrink-0" />
            <span>
              Service interface prepared:{' '}
              <span className="font-mono text-[#171C19]">
                {config.serviceContractName}
              </span>
            </span>
          </div>
          {config.sampleRecordSummary && (
            <span className="font-mono text-[12px] text-[#0D3021]">
              {config.sampleRecordSummary}
            </span>
          )}
        </div>
      </section>

      {/* Planned Capabilities Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white border border-[#E2E6E2] rounded-lg p-6">
          <h2 className="text-[15.5px] font-semibold text-[#171C19]">
            Planned Module Capabilities
          </h2>
          <p className="mt-1 text-[13px] text-[#5B6660]">
            This module is intentionally scoped as a foundation placeholder in
            Milestone 01. Detailed workflows will be introduced without altering
            the shell or public website.
          </p>

          <div className="mt-5 divide-y divide-[#ECEFEC]">
            {config.plannedCapabilities.map((cap, idx) => (
              <div
                key={cap.heading}
                className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
              >
                <span className="font-mono text-[12px] font-semibold text-[#0D3021] mt-0.5 shrink-0">
                  0{idx + 1}.
                </span>
                <div>
                  <h3 className="text-[13.5px] font-semibold text-[#171C19]">
                    {cap.heading}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#5B6660]">
                    {cap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typed Schema Preview */}
        <div className="lg:col-span-4 bg-white border border-[#E2E6E2] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#171C19]">
              Typed Data Model
            </h2>
            <p className="mt-1 text-[13px] text-[#5B6660]">
              Core domain fields already typed in the Admin Studio layer:
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#ECEFEC] pt-4">
              {config.dataModelFields.map((field) => (
                <li
                  key={field}
                  className="font-mono text-[12px] text-[#171C19] flex items-center justify-between gap-2"
                >
                  <span>{field}</span>
                  <span className="text-[#6D7570]">typed</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 pt-4 border-t border-[#ECEFEC] text-[12px] leading-relaxed text-[#5B6660]">
            No live database writes, payment gateways, or public website data
            are modified by this placeholder view.
          </p>
        </div>
      </section>
    </div>
  );
}
