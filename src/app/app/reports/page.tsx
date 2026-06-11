import { WorkspacePlaceholder } from "@/components/storeflow/workspace-placeholder";
import { placeholderScreens } from "@/lib/storeflow-data";

export default function ReportsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <WorkspacePlaceholder screen={placeholderScreens.reports} />
    </div>
  );
}
