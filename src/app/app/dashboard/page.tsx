import { StoreCardGrid } from "@/components/storeflow/route-card-grid";
import { WorkspacePlaceholder } from "@/components/storeflow/workspace-placeholder";
import { placeholderScreens } from "@/lib/storeflow-data";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-4">
      <WorkspacePlaceholder screen={placeholderScreens.dashboard} />
      <StoreCardGrid />
    </div>
  );
}
