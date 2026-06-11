import type { ReactNode } from "react";
import { AppLayoutShell } from "@/components/storeflow/app-layout-shell";

export default function AppLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <AppLayoutShell>{children}</AppLayoutShell>;
}
