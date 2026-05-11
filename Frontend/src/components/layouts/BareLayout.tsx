import { ReactNode } from "react";

interface BareLayoutProps {
  children: ReactNode;
}

export function BareLayout({ children }: BareLayoutProps) {
  return <div className="min-h-screen bg-white">{children}</div>;
}
