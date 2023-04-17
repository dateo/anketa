import React, { useEffect } from 'react'
import Keycloak from 'keycloak-js'

export default function KeycloakAuth (): JSX.Element {
  const loadProfile = (): void => {
    keycloak
      .loadUserProfile()
      .then((profile) => {
        console.warn('[Keycloak] Profile values: ', profile)
        output(profile)
        console.warn('Keycloak Values: ', profile)
      })
      .catch(function () {
        output('Failed to load profile')
      })
  }

  const output = (data: string | object): void => {
    if (typeof data === 'object') {
      data = JSON.stringify(data, null, '  ')
    }
    if (data === 'Not Authenticated') {
      loadProfile()
    }
  }

  const event = (event: string): void => {
    const eventsElement = document.getElementById('events')
    if (eventsElement) {
      const e = eventsElement.innerHTML
      eventsElement.innerHTML = new Date().toLocaleString() + '\t' + event + '\n' + e
    } else {
      console.error('Could not find element with ID "events"')
    }
  }

  var keycloak = new Keycloak({
    url: 'https://keycloak.noerkelit.online/',
    realm: 'NoerkelIT',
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

  // Flow can be changed to 'implicit' or 'hybrid', but then client must enable implicit flow in admin console too
  const initOptions: Record<string, any> = {
    responseMode: 'fragment',
    flow: 'standard'
  }

  useEffect(() => {
    keycloak
      .init(initOptions)
      .then(async (authenticated) => {
        console.warn('authenticated: ', authenticated)
        output('Init Success (' + (authenticated ? 'Authenticated' : 'Not Authenticated') + ')')
        authenticated ? loadProfile() : await keycloak.login()
      })
      .catch((err) => {
        output(err.message)
      })
  }, [keycloak])
  return (
    <div style={{ display: 'none' }}>
      <button
        /* eslint-disable @typescript-eslint/no-floating-promises */
        onClick={() => {
          keycloak.login()
        }}
        /* eslint-enable @typescript-eslint/no-floating-promises */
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
  )
}
