import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen p-8 bg-[#0B0D10] text-[#F4F1EA]">
          <div className="flex flex-col items-center text-center max-w-md space-y-5">
            <AlertTriangle size={40} className="text-[#E5A93C]" />
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              An unexpected error interrupted this page. Please reload or reach us at{" "}
              <a href="mailto:info@lilamaya.org" className="text-[#E5A93C] underline">
                info@lilamaya.org
              </a>
              .
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm hover:bg-[#F2C15A] transition-colors"
            >
              <RotateCcw size={16} />
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
