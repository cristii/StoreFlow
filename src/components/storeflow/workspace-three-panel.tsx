import type { ReactNode } from "react";

type WorkspaceThreePanelProps = {
  chat: ReactNode;
  children: ReactNode;
  inspector: ReactNode;
};

export function WorkspaceThreePanel({ chat, children, inspector }: WorkspaceThreePanelProps) {
  return (
    <div className="grid min-w-0 gap-2 xl:grid-cols-[300px_minmax(0,1fr)_320px]">
      <aside className="order-2 min-w-0 xl:order-1">{chat}</aside>
      <main className="order-1 min-w-0 xl:order-2">{children}</main>
      <aside className="order-3 min-w-0">{inspector}</aside>
    </div>
  );
}
