import type { ReactNode } from "react";
import { StoreWorkspaceLayout } from "@/components/storeflow/store-workspace-layout";
import { activeStore, stores } from "@/lib/storeflow-data";

type StoreLayoutProps = {
  children: ReactNode;
  params: Promise<{ storeId: string }>;
};

export default async function StoreLayout({ children, params }: StoreLayoutProps) {
  const { storeId } = await params;
  const store = stores.find((item) => item.id === storeId) ?? activeStore;

  return <StoreWorkspaceLayout store={store}>{children}</StoreWorkspaceLayout>;
}
