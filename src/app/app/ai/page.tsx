import { WorkspacePlaceholder } from "@/components/storeflow/workspace-placeholder";
import { placeholderScreens } from "@/lib/storeflow-data";

export default function AiPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <WorkspacePlaceholder screen={placeholderScreens.ai} />
    </div>
  );
}
