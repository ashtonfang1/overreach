import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // Keep the error in the console for debugging, not in the UI copy.
    console.error('Overreach UI error:', error);
  }

  handleReload = () => {
    window.location.hash = '#/calibrate';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="fatal-screen" role="alert">
          <div className="card fatal-card">
            <p className="eyebrow">Something went wrong</p>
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
