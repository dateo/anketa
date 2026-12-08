import React from 'react';
import ReactDOM from 'react-dom';
import * as Sentry from '@sentry/browser';
// OUI's components render the euiXxx class names: its eui theme styles them
import '@opensearch-project/oui/dist/eui_theme_light.css';
// the dateo design system tokens and fonts, from the @dateo/tokens package
import '@dateo/tokens/tokens.css';
import './theme/app.css';
import './oui_icons';
import App from './App';

// Sentry is optional: set VITE_SENTRY_DSN at build time to enable it.
const dsn = import.meta.env.VITE_SENTRY_DSN;
if (dsn) {
  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
  });
}

ReactDOM.render(<App />, document.getElementById('root'));
