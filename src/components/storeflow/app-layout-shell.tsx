import type { ReactNode } from "react";
import { AppNavigationRail } from "./app-navigation-rail";

type AppLayoutShellProps = {
  children: ReactNode;
};

export function AppLayoutShell({ children }: AppLayoutShellProps) {
  return (
    <div className="min-h-screen bg-[#eef2fc] md:grid md:grid-cols-[76px_minmax(0,1fr)] lg:grid-cols-[232px_minmax(0,1fr)]">
      <AppNavigationRail />
      <div className="min-w-0 p-2 sm:p-3 lg:p-4">{children}</div>
    </div>
  );
}
