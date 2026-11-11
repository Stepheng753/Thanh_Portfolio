import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F7F4] flex flex-col items-center justify-center p-6 text-center text-[#111111]">
          <div className="max-w-md p-8 bg-white rounded-3xl border border-[#111111]/10 shadow-sm space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#ef6f8e]/15 flex items-center justify-center text-[#ef6f8e] text-xl font-bold">
              !
            </div>
            <h1 className="text-2xl font-bold font-serif">Something didn't load right</h1>
            <p className="text-sm text-[#111111]/70 leading-relaxed">
              We encountered a minor visual issue while loading the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#111111] text-[#F7F7F4] text-xs font-semibold uppercase tracking-wider hover:bg-[#333] transition-colors cursor-pointer"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

