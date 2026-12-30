import React from 'react';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      const message = this.state.error?.message || 'An unexpected error occurred while loading this page.';
      return (
        <section className="min-h-[60vh] flex items-center justify-center bg-ivory px-5 py-20">
          <div className="max-w-lg w-full bg-white border border-line rounded-panel p-8 shadow-subtle text-center">
            <div className="w-12 h-12 rounded-full bg-sage text-brand-red-dark flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="font-heading font-extrabold text-2xl text-brand-forest">
              Something went wrong
            </h1>
            <p className="text-sm text-muted mt-3 leading-relaxed">
              This page could not be loaded right now. Try refreshing the page or returning home.
            </p>
            {import.meta.env.DEV && (
              <pre className="mt-4 p-3 rounded-lg bg-ivory border border-line text-left text-xs text-brand-red-dark overflow-x-auto whitespace-pre-wrap">
                {message}
              </pre>
            )}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" /> Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex items-center gap-2 border border-line bg-ivory hover:bg-sage text-charcoal text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                <Home className="w-4 h-4" /> Go Home
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
