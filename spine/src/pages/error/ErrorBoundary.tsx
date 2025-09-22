import { Component, ErrorInfo, ReactNode } from "react";
import { SomethingWentWrong } from "./SomethingWentWrong";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  // Update state on error
  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  // Log error details
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  // Render fallback UI on error
  public render() {
    if (this.state.hasError) {
      return <SomethingWentWrong />;
    }

    return this.props.children;
  }
}
