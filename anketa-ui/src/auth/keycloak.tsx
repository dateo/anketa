import React, {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useMemo,
  type ReactNode
} from 'react'
import Keycloak, {
  type KeycloakConfig,
  type KeycloakInstance,
  type KeycloakProfile
} from 'keycloak-js'
import * as Sentry from '@sentry/react'
import { EuiLoadingSpinner, EuiPageTemplate } from '@elastic/eui'

export interface TKeycloakContext {
  profile: Profile | undefined
  keycloak: KeycloakInstance | undefined
}

type Profile = KeycloakProfile | undefined

export interface KeycloakContextProviderProps {
  children: ReactNode
}

export const KeycloakContext = createContext<TKeycloakContext>({
  profile: undefined,
  keycloak: undefined
})

const defaultKeycloakConfig: KeycloakConfig = {
  url: 'https://keycloak.dateo.io/auth',
  realm: 'dateo',
  clientId: 'anketa'
}

export const useKeycloak = (): TKeycloakContext => {
  const context = useContext(KeycloakContext)
  if (!context) {
    throw new Error('useKeycloakContext must be used within a KeycloakProvider')
  }
  return context
}

const useKeycloakAuth = (): TKeycloakContext => {
  const [profile, setProfile] = useState<Profile | undefined>()
  const [keycloak, setKeycloak] = useState<Keycloak | undefined>()

  const setUserInfo = useCallback((info: Profile | null): void => {
    if (info) {
      Sentry.setUser(info as any)
      Sentry.captureMessage('Session started')
      setProfile(info)
    } else {
      Sentry.setUser(null)
      setProfile(undefined)
    }
  }, [])

  const handleSetProfile = useCallback(
    (profile: Profile | null): void => {
      const merged = profile ? ({ ...profile } as any) : null
      if (merged) {
        delete merged.userProfileMetadata
        delete merged.attributes
        setUserInfo(merged)
      } else {
        setUserInfo(null)
      }
    },
    [setUserInfo]
  )

  const fetchProfile = useCallback(
    (keycloak: Keycloak): void => {
      keycloak
        .loadUserProfile()
        .then((profile) => {
          handleSetProfile(profile)
        })
        .catch(() => {
          console.log('[Keycloak] Failed to load profile')
          handleSetProfile(null)
        })
    },
    [handleSetProfile]
  )

  const initKeycloak = useCallback(
    (cfg: any): Keycloak => {
      const kc = new Keycloak(cfg)

      kc.onAuthSuccess = () => {
        console.debug('keycloak', 'Auth Success')
        kc.updateToken(30)
          .then(() => {
            console.log('[Keycloak] keycloak Access successfully set')
          })
          .catch((err: any) => {
            console.error('[Keycloak]', err)
          })
      }

      kc.onAuthError = (errorData) => {
        console.warn('[Keycloak] auth error', JSON.stringify(errorData))
      }

      kc.onTokenExpired = () => {
        console.debug('[Keycloak] keycloak Access token expired.', kc.token)
        kc.updateToken(30)
          .then(() => {
            console.log('[Keycloak] keycloak Access successfully get updated', kc.token)
          })
          .catch((err) => {
            console.error('[Keycloak] Token error', err)
          })
      }

      kc.onActionUpdate = (status) => {
        switch (status) {
          case 'success':
            console.log('[Keycloak]', 'Action completed successfully')
            break
          case 'cancelled':
            console.log('[Keycloak]', 'Action cancelled by user')
            break
          case 'error':
            console.log('[Keycloak]', 'Action failed')
            break
        }
      }

      kc.init({
        responseMode: 'fragment',
        flow: 'standard',
        enableLogging: true
      })
        .then(async (authenticated) => {
          console.log(
            '[Keycloak] Init Success (' +
              (authenticated ? 'Authenticated' : 'Not Authenticated') +
              ')'
          )
          setKeycloak(kc)
          if (!authenticated) {
            await kc.login()
          } else {
            fetchProfile(kc)
          }
        })
        .catch((err: any) => {
          handleSetProfile(null)
          console.warn('[Keycloak] profile error', err)
        })

      return kc
    },
    [fetchProfile, handleSetProfile]
  )

  useEffect(() => {
    if (!keycloak) {
      fetch('api/keycloak.json')
        .then(async (res) => await res.json())
        .then((cfg) => initKeycloak(cfg))
        .catch(() => initKeycloak(defaultKeycloakConfig))
    } else if (!profile) {
      fetchProfile(keycloak)
    }
  }, [keycloak, profile, fetchProfile, initKeycloak])

  return { profile, keycloak }
}

export const KeycloakAuth = ({ children }: KeycloakContextProviderProps): JSX.Element => {
  const { profile, keycloak } = useKeycloakAuth()

  const contextValue = useMemo(() => ({ profile, keycloak }), [profile, keycloak])

  if (profile !== undefined) {
    return (
      <KeycloakContext.Provider value={contextValue}>
        <Sentry.ErrorBoundary
          showDialog
          dialogOptions={{
            user: {
              email: profile.email,
              name: profile.username
            }
          }}
        >
          {children}
        </Sentry.ErrorBoundary>
      </KeycloakContext.Provider>
    )
  }

  return (
    <EuiPageTemplate
      pageContentProps={{ paddingSize: 'none' }}
      pageHeader={{
        pageTitle: 'Authentication required',
        description: 'Redirect to Keycloak...',
        rightSideItems: []
      }}
    >
      <EuiLoadingSpinner size="xl" />
    </EuiPageTemplate>
  )
}
