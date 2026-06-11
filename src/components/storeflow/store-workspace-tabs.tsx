"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { storeTabs } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";

type StoreWorkspaceTabsProps = {
  storeId: string;
};

export function StoreWorkspaceTabs({ storeId }: StoreWorkspaceTabsProps) {
  const pathname = usePathname();
  const base = `/app/stores/${storeId}`;

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <nav aria-label="Store workspace tabs" className="flex min-w-max items-center px-3">
        {storeTabs.map((tab) => {
          const href = `${base}${tab.suffix}`;
          const active = tab.suffix ? pathname.startsWith(href) : pathname === href;

          return (
            <Link
              className={cn(
                "relative px-4 py-4 text-sm font-semibold text-slate-600 transition hover:text-slate-950",
                active && "text-[#4f46e5]",
              )}
              href={href}
              key={tab.label}
            >
              {tab.label}
              {active ? (
                <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#5b4ef7]" />
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
