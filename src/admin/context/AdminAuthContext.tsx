import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { AdminDemoUser } from '../types/admin.types';

/**
 * Isolated demonstration authentication state for Garad Foundation Admin Studio.
 *
 * SECURITY NOTICE:
 * - This is a client-side UI prototype only and does NOT provide real
 *   authentication, authorization, or security enforcement.
 * - Zero passwords, tokens, or sensitive credentials are stored or validated.
 * - Completely isolated from any public website functionality.
 */

const DEMO_SESSION_KEY = 'gf_admin_studio_demo_session_v1';

export interface DemoPersonaOption {
  id: string;
  name: string;
  roleLabel: string;
  department: string;
  demoEmail: string;
  initials: string;
}

export const DEMO_ADMIN_PERSONAS: DemoPersonaOption[] = [
  {
    id: 'demo-director',
    name: 'Aarav Kulkarni (Demo)',
    roleLabel: 'Demo Administrator',
    department: 'Foundation Operations',
    demoEmail: 'admin.demo@garadfoundation.example',
    initials: 'AK',
  },
  {
    id: 'demo-programmes',
    name: 'Nandini Deshpande (Demo)',
    roleLabel: 'Programmes Coordinator (Demo)',
    department: 'Field & Impact Desk',
    demoEmail: 'programmes.demo@garadfoundation.example',
    initials: 'ND',
  },
];

interface AdminAuthContextValue {
  user: AdminDemoUser | null;
  isAuthenticated: boolean;
  isDemoMode: true;
  signInDemo: (personaId: string, displayNameOverride?: string) => void;
  signOutDemo: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function loadStoredDemoUser(): AdminDemoUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminDemoUser;
    if (parsed && typeof parsed.id === 'string' && typeof parsed.name === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminDemoUser | null>(() => loadStoredDemoUser());

  const signInDemo = useCallback(
    (personaId: string, displayNameOverride?: string) => {
      const persona =
        DEMO_ADMIN_PERSONAS.find((item) => item.id === personaId) ??
        DEMO_ADMIN_PERSONAS[0];

      const cleanName = displayNameOverride?.trim();
      const finalName = cleanName ? `${cleanName} (Demo)` : persona.name;
      const derivedInitials = cleanName
        ? cleanName
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() || '')
            .join('') || persona.initials
        : persona.initials;

      const sessionUser: AdminDemoUser = {
        id: persona.id,
        name: finalName,
        roleLabel: persona.roleLabel,
        department: persona.department,
        demoEmail: persona.demoEmail,
        initials: derivedInitials,
        signedInAt: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setUser(sessionUser);
      try {
        window.sessionStorage.setItem(
          DEMO_SESSION_KEY,
          JSON.stringify(sessionUser)
        );
      } catch {
        // Ignore storage restrictions in sandboxed environments
      }
    },
    []
  );

  const signOutDemo = useCallback(() => {
    setUser(null);
    try {
      window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isDemoMode: true,
      signInDemo,
      signOutDemo,
    }),
    [user, signInDemo, signOutDemo]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
