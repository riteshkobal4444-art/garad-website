import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldAlert, UserCheck } from 'lucide-react';
import {
  DEMO_ADMIN_PERSONAS,
  useAdminAuth,
} from '../context/AdminAuthContext';

interface AdminLoginScreenProps {
  onReturnToPublicSite: () => void;
}

export function AdminLoginScreen({
  onReturnToPublicSite,
}: AdminLoginScreenProps) {
  const { signInDemo } = useAdminAuth();
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(
    DEMO_ADMIN_PERSONAS[0].id
  );
  const [customDisplayName, setCustomDisplayName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signInDemo(selectedPersonaId, customDisplayName);
  };

  return (
    <div className="min-h-screen bg-[#F6F7F5] text-[#171C19] font-sans flex flex-col lg:flex-row">
      {/* Left Brand Context Panel */}
      <section className="lg:w-[46%] xl:w-[44%] bg-[#0D3021] text-[#EDF3EF] px-6 py-10 sm:px-10 lg:px-12 lg:py-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#082417]">
        <div>
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                return;
              }
              e.preventDefault();
              onReturnToPublicSite();
            }}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B7CEC0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Garad Foundation Public Website</span>
          </a>

          <div className="mt-10 lg:mt-16 max-w-md">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#E5B35D]">
              Garad Foundation · Internal Operations Workspace
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-[38px] font-bold tracking-[-0.02em] text-white leading-[1.15] [text-wrap:balance]">
              Garad Foundation Admin Studio
            </h1>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#C4D7CC]">
              An isolated operational workspace built to centralise campaign
              coordination, supporter stewardship, CSR partner pipelines,
              volunteer rosters, and impact reporting—without affecting the
              public website.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[12.5px] text-[#B8CEC0]">
          <div>
            <p className="font-semibold text-white">Architecture Scope</p>
            <p className="mt-1 leading-relaxed">
              Milestone 01 establishes isolated routing, navigation, typed
              service interfaces, and the Overview dashboard.
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Data Isolation</p>
            <p className="mt-1 leading-relaxed">
              Runs strictly on fictional local sample data. No live donor
              records, Razorpay keys, or databases are connected.
            </p>
          </div>
        </div>
      </section>

      {/* Right Prototype Access Panel */}
      <section className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-[460px] bg-white border border-[#E2E6E2] rounded-lg p-6 sm:p-8">
          <div>
            <p className="text-[12px] font-semibold text-[#873217]">
              Demonstration Access Prototype
            </p>
            <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.015em] text-[#171C19]">
              Enter Admin Studio
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5B6660]">
              Select a demonstration administrator profile below to preview the
              isolated Admin Studio layout and sample dashboard.
            </p>
          </div>

          {/* Explicit Prototype Security Disclosure */}
          <div className="mt-5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#E7DEC9] flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-[#873217] shrink-0 mt-0.5" />
            <p className="text-[12.5px] leading-relaxed text-[#524637]">
              <strong className="font-semibold text-[#171C19]">
                Prototype Notice:
              </strong>{' '}
              This mock sign-in screen demonstrates navigation state only and
              does not provide real authentication or security protection. No
              passwords are required or stored.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <fieldset>
              <legend className="text-[12.5px] font-semibold text-[#171C19]">
                Demo Administrator Profile
              </legend>
              <div className="mt-2.5 space-y-2.5">
                {DEMO_ADMIN_PERSONAS.map((persona) => {
                  const isSelected = selectedPersonaId === persona.id;
                  return (
                    <label
                      key={persona.id}
                      className={`flex items-start gap-3 p-3.5 rounded-md border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#0D3021] bg-[#F2F7F4]'
                          : 'border-[#E2E6E2] bg-white hover:border-[#C5CEC8]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="demoPersona"
                        value={persona.id}
                        checked={isSelected}
                        onChange={() => setSelectedPersonaId(persona.id)}
                        className="mt-1 accent-[#0D3021]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-semibold text-[#171C19]">
                          {persona.name}
                        </p>
                        <p className="text-[12px] text-[#5B6660] mt-0.5">
                          {persona.roleLabel} · {persona.department}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#6D7570] mt-0.5 truncate">
                          {persona.demoEmail}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="demo-display-name"
                className="block text-[12.5px] font-semibold text-[#171C19]"
              >
                Optional Display Name (Session Only)
              </label>
              <input
                id="demo-display-name"
                type="text"
                value={customDisplayName}
                onChange={(e) => setCustomDisplayName(e.target.value)}
                placeholder="Leave blank to use selected demo profile"
                maxLength={60}
                autoComplete="off"
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-[#D4DBD6] bg-white text-[13.5px] text-[#171C19] placeholder:text-[#8B958F] focus:outline-none focus:border-[#0D3021] focus:ring-2 focus:ring-[#0D3021]/15"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#0D3021] hover:bg-[#16402E] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Continue as Demo Administrator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-5 text-[11.5px] text-[#6D7570] text-center">
            Session state is stored locally in your browser tab and resets on
            sign-out.
          </p>
        </div>
      </section>
    </div>
  );
}
