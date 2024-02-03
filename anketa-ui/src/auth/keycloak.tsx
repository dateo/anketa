import React, { type ReactNode, useState, useEffect, useCallback, createContext } from 'react'
import Keycloak, { type KeycloakProfile } from 'keycloak-js'
import * as Sentry from '@sentry/react'
import { EuiPageTemplate, EuiLoadingSpinner, EuiPageBody, EuiPageHeader, EuiPageHeaderSection, EuiTitle } from '@elastic/eui'
import { APP_NAME } from '../common/constant'
export type Profile = KeycloakProfile | undefined

export const KeycloakContext = createContext({
  profile: undefined as Profile
})

export interface KeycloakContextProviderProps {
  children: ReactNode
}

const defaultKeycloakConfig = {
  url: 'https://keycloak.dateo.io/auth',
  realm: 'dateo',
  clientId: 'anketa'
}

export const FallbackComponent = (error: any): JSX.Element => {
  console.log('Fallback', error)
  return (
    <EuiPageBody component="div" className="oui-fullHeight">
    <EuiPageHeader>
      <EuiPageHeaderSection>
        <EuiTitle size="l">
          <h1>{APP_NAME}</h1>
        </EuiTitle>
      </EuiPageHeaderSection>
    </EuiPageHeader>
    <div>An error has occured</div>
    <hr/>
    <pre>
      {error.message}
    </pre>
  </EuiPageBody>
  )
}

export const KeycloakAuth = ({ children }: KeycloakContextProviderProps): JSX.Element => {
  const [profile, _setProfile] = useState<KeycloakProfile | undefined>()
  const [keycloak, _setKeycloak] = useState<Keycloak | undefined>()

  const setUserInfo = (info: any): void => {
    console.log(info)
    if (info) {
      Sentry.setUser(info)
      Sentry.captureMessage('Session started')
      console.log('userInfo', info)
      _setProfile(info)
    } else {
      Sentry.setUser(null)
      _setProfile(undefined)
    }
  }
  const setProfile = useCallback((profile: Profile): void => {
    const merged = profile ? { ...profile } as any : null
    if (merged) {
      delete merged.userProfileMetadata
      delete merged.attributes
      setUserInfo(merged)
    } else {
      setUserInfo(undefined)
    }
  }, [])

  useEffect(() => {
    if (profile) {
      return
    }

    function fetchProfile (keycloak: Keycloak): void {
      if (!profile) {
        keycloak.loadUserProfile().then((profile) => {
          console.debug('[Keycloak] Profile values: ', profile)
          setProfile(profile)
        }).catch(function () {
          console.warn('Failed to load profile')
          setProfile(undefined)
        })
      }
    }

    function init (cfg: any): Keycloak {
      const result = new Keycloak(cfg)

      result.onAuthSuccess = () => {
        console.debug('keycloak', 'Auth Success')
      }

      result.onAuthError = (errorData) => {
        console.warn('keycloak', JSON.stringify(errorData))
      }
      result.onTokenExpired = () => {
        console.debug('keycloak', 'Access token expired.')
      }

      result.onActionUpdate = (status) => {
        switch (status) {
          case 'success':
            console.debug('keycloak', 'Action completed successfully')
            break
          case 'cancelled':
            console.debug('keycloak', 'Action cancelled by user')
            break
          case 'error':
            console.debug('keycloak', 'Action failed')
            break
        }
      }

      result.init({
        responseMode: 'fragment',
        flow: 'standard',
        enableLogging: true
      }).then(async (authenticated) => {
        console.debug('Init Success (' + (authenticated ? 'Authenticated' : 'Not Authenticated') + ')')
        _setKeycloak(result)
        if (!authenticated) {
          await result.login()
        } else {
          fetchProfile(result)
        }
      }).catch((err) => {
        setProfile(undefined)
        console.warn(err)
      })

      return result
    }
    if (!keycloak) {
      fetch('api/keycloak.json').then(res => {
        res.json().then(cfg => {
          return init(cfg)
        }).catch((e: any) => {
          return init(defaultKeycloakConfig)
        })
      }).catch(() => {
        return init(defaultKeycloakConfig)
      })
    } else {
      fetchProfile(keycloak)
    }
  }, [keycloak, profile, setProfile])

  if (profile !== undefined) {
    return (<KeycloakContext.Provider value={{ profile }}>
      <Sentry.ErrorBoundary fallback={FallbackComponent} showDialog dialogOptions={{
        user: {
          email: profile.email,
          name: profile.username
        }
      }}>
      { children }
      </Sentry.ErrorBoundary>
      </KeycloakContext.Provider>)
  }

  return (
    <EuiPageTemplate
      pageContentProps={{ paddingSize: 'none' }}
      pageHeader={{
        pageTitle: 'Authentication required',
        description: 'Redirect to Keycloak...',
        rightSideItems: []
      }}>
      <EuiLoadingSpinner size='xl'/>
    </EuiPageTemplate>

  )
}

/**
     <div style={{ display: 'block' }}>
      <button
        /* eslint-disable @typescript-eslint/no-floating-promises * /
        onClick={() => {
          keycloak.login()
        }}
        /* eslint-enable @typescript-eslint/no-floating-promises * /
      >
        Login
      </button>
      <br />
      <button
        onClick={() => {
          loadProfile()
        }}
      >
        Get Profile
      </button>
      <h2>Result</h2>
      <pre id='output'></pre>

      <h2>Events</h2>
      <pre id='events'></pre>
    </div>
 */
