import { Component, type ErrorInfo, type ReactNode } from 'react';
import { HeroArt } from './Art.tsx';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // Keep the error in the console for debugging, not in the UI copy.
    console.error('Overreach UI error:', error, info);
  }

  handleReload = (): void => {
    window.location.hash = '#/calibrate';
    window.location.reload();
  };

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="fatal-screen" role="alert">
          <div className="fatal-art">
            <HeroArt />
          </div>
          <div className="fatal-copy">
            <h1>The workbench hit an unexpected error.</h1>
            <p>
              Your text was not sent anywhere. Reload the page to start again. If you had a long passage pasted, copy it
              back from your notes.
            </p>
            <button type="button" className="btn btn-primary" onClick={this.handleReload}>
              Reload the workbench
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
