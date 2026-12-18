import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (typeof console !== 'undefined' && console.error) {
      console.error('[Al-Noor ErrorBoundary]', error, info.componentStack);
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
      } catch {
        window.location.href = '/';
      }
    }
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-5 text-foreground">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-center shadow-lg">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <i className="ri-error-warning-line text-2xl" />
          </div>
          <h1 className="mt-3 text-base font-bold text-foreground">
            Something went wrong
          </h1>
          <p className="font-urdu mt-1 text-sm text-muted-foreground" dir="rtl">
            ایپ کی اس اسکرین میں عارضی خرابی پیش آگئی۔ براہ کرم دوبارہ کوشش کریں۔
          </p>
          {this.state.errorMessage && (
            <p className="mt-2 rounded-lg border border-border/70 bg-surface px-3 py-2 text-xs text-muted-foreground break-words">
              {this.state.errorMessage}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={this.handleRetry}
              className="noor-btn-primary min-h-[42px] !px-4 !py-2 !text-xs"
            >
              <i className="ri-refresh-line" />
              Retry / دوبارہ کوشش
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="noor-btn-ghost min-h-[42px] !px-4 !py-2 !text-xs"
            >
              <i className="ri-home-4-line" />
              Home / ہوم
            </button>
          </div>
        </div>
      </div>
    );
  }
}
