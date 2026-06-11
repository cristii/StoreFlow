import type { ReactNode } from "react";
import { BottomStatusBar } from "./bottom-status-bar";
import { StoreWorkspaceTabs } from "./store-workspace-tabs";
import { TopMissionBar } from "./top-mission-bar";
import type { StoreRecord } from "@/lib/storeflow-data";

type StoreWorkspaceLayoutProps = {
  children: ReactNode;
  store: StoreRecord;
};

export function StoreWorkspaceLayout({ children, store }: StoreWorkspaceLayoutProps) {
  return (
    <section className="flex min-h-[calc(100vh-1rem)] min-w-0 flex-col gap-2">
      <TopMissionBar store={store} />
      <StoreWorkspaceTabs storeId={store.id} />
      <div className="min-w-0 flex-1">{children}</div>
      <BottomStatusBar />
    </section>
  );
}
