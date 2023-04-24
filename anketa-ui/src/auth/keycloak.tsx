import React, { type ReactNode, useState, useEffect, useCallback, useMemo, createContext } from 'react'
import Keycloak, { type KeycloakProfile } from 'keycloak-js'

export type Profile = KeycloakProfile | undefined

export const KeycloakContext = createContext({
  profile: undefined as Profile
})

export interface KeycloakContextProviderProps {
  children: ReactNode
}

export const KeycloakAuth = ({ children }: KeycloakContextProviderProps): JSX.Element => {
  const [profile, setProfile] = useState<KeycloakProfile | undefined>()

  const keycloak = useMemo(() => {
    const keycloak = new Keycloak({
      url: 'https://keycloak.dateo.io/auth',
      realm: 'dateo',
      clientId: 'anketa'
    })
    keycloak.onAuthSuccess = () => {
      event('Auth Success')
    }

    keycloak.onAuthError = (errorData) => {
      event('Auth Error: ' + JSON.stringify(errorData))
    }
    keycloak.onTokenExpired = () => {
      event('Access token expired.')
    }

    keycloak.onActionUpdate = (status) => {
      switch (status) {
        case 'success':
          event('Action completed successfully')
          break
        case 'cancelled':
          event('Action cancelled by user')
          break
        case 'error':
          event('Action failed')
          break
      }
    }
    return keycloak
  }, [])

  const loadProfile = useCallback((): void => {
    keycloak
      .loadUserProfile()
      .then((profile) => {
        console.warn('[Keycloak] Profile values: ', profile)
        setProfile(profile)
      })
      .catch(function () {
        console.warn('Failed to load profile')
        setProfile(undefined)
        // loadProfile()
      })
  }, [keycloak])

  const event = (event: string): void => {
    const eventsElement = document.getElementById('events')
    if (eventsElement) {
      const e = eventsElement.innerHTML
      eventsElement.innerHTML = new Date().toLocaleString() + '\t' + event + '\n' + e
    } else {
      console.error('Could not find element with ID "events"')
    }
  }

  useEffect(() => {
    keycloak
      .init({
        responseMode: 'fragment',
        flow: 'standard',
        enableLogging: true
      })
      .then(async (authenticated) => {
        console.debug('authenticated: ', authenticated)
        console.debug('Init Success (' + (authenticated ? 'Authenticated' : 'Not Authenticated') + ')')
        authenticated ? loadProfile() : await keycloak.login()
      })
      .catch((err) => {
        setProfile(undefined)
        console.warn(err.message)
      })
  }, [keycloak, loadProfile])

  useEffect(() => {
    console.log('__PROFILE__', profile)
  }, [profile])

  if (profile !== undefined) {
    return (<KeycloakContext.Provider value={{ profile }}>{ children }</KeycloakContext.Provider>)
  }

  return (
      <div style={{ display: profile === undefined ? 'block' : 'none' }}>
        Please log in
        <button
        /* eslint-disable @typescript-eslint/no-floating-promises */
        onClick={() => {
          keycloak.login()
        }}
        /* eslint-enable @typescript-eslint/no-floating-promises */
      >
        Login
      </button>
      </div>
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
      <pre id="output"></pre>

      <h2>Events</h2>
      <pre id="events"></pre>
    </div>
 */
