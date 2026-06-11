import { WorkspacePlaceholder } from "@/components/storeflow/workspace-placeholder";
import { placeholderScreens } from "@/lib/storeflow-data";

export default function NewStorePage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <WorkspacePlaceholder screen={placeholderScreens["stores-new"]} />
    </div>
  );
}
