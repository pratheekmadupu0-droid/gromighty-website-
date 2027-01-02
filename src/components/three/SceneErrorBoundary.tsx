"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("3D Scene caught error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-[#36D6E7]">
              Interactive Preview Fallback
            </p>
            <p className="mt-2 max-w-xs text-[13px] text-[#F5F8FF]/65">
              WebGL preview encountered a graphics interruption. Click below to
              restore the 3D stage.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="mt-4 border border-[#36D6E7]/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36D6E7] hover:bg-[#36D6E7] hover:text-[#040F20]"
            >
              Reload 3D Scene
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
