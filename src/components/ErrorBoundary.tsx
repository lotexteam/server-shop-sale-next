"use client";

import React from "react";
import { ErrorPage } from "@/views/StatusPage";

interface Props { children: React.ReactNode; }
interface State { hasError: boolean; }

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }

  render() {
    if (this.state.hasError) {
      return <ErrorPage reset={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
