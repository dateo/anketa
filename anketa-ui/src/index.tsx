import React from 'react';
import ReactDOM from 'react-dom';
import * as Sentry from '@sentry/browser';
import '@opensearch-project/oui/dist/oui_theme_light.css';
import './index.css';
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
