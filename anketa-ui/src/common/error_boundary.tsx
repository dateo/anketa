import React, { type ErrorInfo, type ReactNode } from 'react';
import * as Sentry from '@sentry/browser';
import { EuiButton, EuiCallOut } from '@opensearch-project/oui';

interface Props {
  children: ReactNode;
}

interface State {
  error?: Error;
}

/** Reports render errors to Sentry (when configured) and shows them instead of a blank page. */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = {};

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    Sentry.captureException(error, { extra: { componentStack: info.componentStack } });
  }

  render(): ReactNode {
    if (this.state.error !== undefined) {
      return (
        <EuiCallOut title="Something went wrong" color="danger" iconType="alert">
          <p>{this.state.error.message}</p>
          <EuiButton onClick={() => this.setState({ error: undefined })}>Try again</EuiButton>
        </EuiCallOut>
      );
    }
    return this.props.children;
  }
}
