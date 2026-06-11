"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { appNavItems } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";

function isRouteActive(pathname: string, href: string) {
  if (href === "/app/stores") {
    return pathname.startsWith("/app/stores");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppNavigationRail() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur md:h-screen md:border-b-0 md:border-r">
      <div className="flex min-w-0 items-center gap-2 overflow-x-auto px-3 py-2 md:h-full md:flex-col md:items-stretch md:gap-3 md:overflow-visible md:px-3 md:py-4">
        <Link
          aria-label="StoreFlow dashboard"
          className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#5b4ef7] px-3 text-white shadow-sm md:px-0 lg:justify-start lg:px-3"
          href="/app/dashboard"
        >
          <Sparkles className="size-5" />
          <span className="hidden text-sm font-bold lg:inline">StoreFlow</span>
        </Link>

        <nav
          aria-label="Global navigation"
          className="flex min-w-0 flex-1 items-center gap-1 md:flex-col md:items-stretch"
        >
          {appNavItems.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);

            return (
              <Link
                className={cn(
                  "group relative flex h-11 shrink-0 items-center justify-center gap-3 rounded-md px-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 md:px-0 lg:justify-start lg:px-3",
                  active && "bg-indigo-50 text-[#4f46e5]",
                )}
                href={item.href}
                key={item.href}
              >
                <Icon className="size-5" />
                <span className="hidden lg:inline">{item.label}</span>
                {item.badge ? (
                  <span className="ml-auto hidden rounded-full bg-[#5b4ef7] px-2 py-0.5 text-xs text-white lg:inline">
                    {item.badge}
                  </span>
                ) : null}
                <span className="sr-only">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden rounded-lg border border-slate-200 bg-slate-50 p-2 md:block">
          <div className="mx-auto grid size-9 place-items-center rounded-md bg-slate-900 text-xs font-bold text-white lg:mx-0">
            CR
          </div>
          <p className="mt-2 hidden text-xs font-semibold text-slate-700 lg:block">
            Creator workspace
          </p>
        </div>
      </div>
    </aside>
  );
}
