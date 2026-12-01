import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import Keycloak, { type KeycloakConfig, type KeycloakProfile } from 'keycloak-js';
import * as Sentry from '@sentry/browser';
import { EuiButton, EuiCallOut, EuiLoadingSpinner, EuiPageTemplate } from '@opensearch-project/oui';

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous' | 'error';

export interface TKeycloakContext {
  status: AuthStatus;
  profile: KeycloakProfile | undefined;
  keycloak: Keycloak | undefined;
}

export interface KeycloakContextProviderProps {
  children: ReactNode;
}

export const KeycloakContext = createContext<TKeycloakContext>({
  status: 'loading',
  profile: undefined,
  keycloak: undefined,
});

export const useKeycloak = (): TKeycloakContext => useContext(KeycloakContext);

const isKeycloakConfig = (o: unknown): o is KeycloakConfig => {
  if (typeof o !== 'object' || o === null) {
    return false;
  }
  const c = o as Record<string, unknown>;
  return typeof c.url === 'string' && typeof c.realm === 'string' && typeof c.clientId === 'string';
};

/**
 * Reads the Keycloak settings from the backend (`/api/keycloak.json`).
 * Without a backend (`npm run dev`, a static demo) there are no settings and
 * the app runs anonymously; there is deliberately no built-in default server.
 */
async function loadConfig(): Promise<KeycloakConfig | undefined> {
  try {
    const res = await fetch('api/keycloak.json', { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      return undefined;
    }
    const cfg: unknown = await res.json();
    return isKeycloakConfig(cfg) ? cfg : undefined;
  } catch {
    return undefined;
  }
}

const useKeycloakAuth = (attempt: number): TKeycloakContext & { error?: string } => {
  const [state, setState] = useState<TKeycloakContext & { error?: string }>({
    status: 'loading',
    profile: undefined,
    keycloak: undefined,
  });

  useEffect(() => {
    let cancelled = false;
    const run = async (): Promise<void> => {
      const cfg = await loadConfig();
      if (cancelled) {
        return;
      }
      if (cfg === undefined) {
        setState({ status: 'anonymous', profile: undefined, keycloak: undefined });
        return;
      }
      const kc = new Keycloak(cfg);
      kc.onTokenExpired = () => {
        kc.updateToken(30).catch(() => {
          // the session is gone; a fresh login gets a new one
          void kc.login();
        });
      };
      try {
        const authenticated = await kc.init({ onLoad: 'login-required', pkceMethod: 'S256' });
        if (!authenticated) {
          await kc.login();
          return;
        }
        // The profile is loaded once. If that fails, the token still names the user.
        let profile: KeycloakProfile;
        try {
          profile = await kc.loadUserProfile();
        } catch {
          const t = kc.tokenParsed as Record<string, string | undefined> | undefined;
          profile = {
            id: t?.sub,
            username: t?.preferred_username,
            firstName: t?.given_name,
            lastName: t?.family_name,
            email: t?.email,
          };
        }
        // Sentry gets an id, never the profile or a token.
        Sentry.setUser({ id: profile.id, username: profile.username });
        if (!cancelled) {
          setState({ status: 'authenticated', profile, keycloak: kc });
        }
      } catch (e) {
        if (!cancelled) {
          setState({
            status: 'error',
            profile: undefined,
            keycloak: undefined,
            error: e instanceof Error ? e.message : String(e),
          });
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return state;
};

export const KeycloakAuth = ({ children }: KeycloakContextProviderProps): React.JSX.Element => {
  const [attempt, setAttempt] = useState(0);
  const { status, profile, keycloak, error } = useKeycloakAuth(attempt);
  const contextValue = useMemo(() => ({ status, profile, keycloak }), [status, profile, keycloak]);

  if (status === 'authenticated' || status === 'anonymous') {
    return <KeycloakContext.Provider value={contextValue}>{children}</KeycloakContext.Provider>;
  }

  if (status === 'error') {
    return (
      <EuiPageTemplate pageHeader={{ pageTitle: 'Sign-in failed' }}>
        <EuiCallOut title="Keycloak is not reachable" color="danger" iconType="alert">
          <p>{error}</p>
          <EuiButton onClick={() => setAttempt((a) => a + 1)}>Retry</EuiButton>
        </EuiCallOut>
      </EuiPageTemplate>
    );
  }

  return (
    <EuiPageTemplate
      pageContentProps={{ paddingSize: 'none' }}
      pageHeader={{ pageTitle: 'Signing in', description: 'Redirecting to Keycloak…' }}
    >
      <EuiLoadingSpinner size="xl" />
    </EuiPageTemplate>
  );
};
