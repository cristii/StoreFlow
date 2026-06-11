import { ChatPanel } from "./chat-panel";
import { InspectorPanel } from "./inspector-panel";
import { WorkspacePlaceholder } from "./workspace-placeholder";
import { WorkspaceThreePanel } from "./workspace-three-panel";
import type { PlaceholderScreen } from "@/lib/storeflow-data";

type StoreRoutePlaceholderProps = {
  screen: PlaceholderScreen;
};

export function StoreRoutePlaceholder({ screen }: StoreRoutePlaceholderProps) {
  return (
    <WorkspaceThreePanel chat={<ChatPanel />} inspector={<InspectorPanel />}>
      <WorkspacePlaceholder screen={screen} />
    </WorkspaceThreePanel>
  );
}
