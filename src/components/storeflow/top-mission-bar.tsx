import { AlertCircle, Share2, Sparkles, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { StoreRecord } from "@/lib/storeflow-data";

type TopMissionBarProps = {
  store: StoreRecord;
  workflowName?: string;
  stepLabel?: string;
};

export function TopMissionBar({
  store,
  workflowName = "Product Catalog Builder",
  stepLabel = "Step 3 of 9",
}: TopMissionBarProps) {
  return (
    <Card className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-indigo-50 text-[#5b4ef7]">
          <Sparkles className="size-6" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Launch {store.name} Shopify Store
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">
            <span className="font-semibold text-[#5b4ef7]">{stepLabel}</span>
            <span className="px-2 text-slate-400">•</span>
            {workflowName}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
        <div className="min-w-[220px]">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold">
            <span>{store.readiness}% Ready</span>
            <span className="text-xs text-slate-500">Draft mode</span>
          </div>
          <Progress value={store.readiness} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-10 items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 text-sm font-semibold text-amber-700">
            <UsersRound className="size-4" />
            {store.approvalsNeeded} approvals needed
          </span>
          <span className="inline-flex h-10 items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-3 text-sm font-semibold text-rose-700">
            <AlertCircle className="size-4" />
            {store.blockers} blocker
          </span>
          <Button aria-label="Share workspace" size="icon" variant="secondary">
            <Share2 className="size-4" />
          </Button>
          <div className="grid size-10 place-items-center rounded-md bg-slate-900 text-sm font-bold text-white">
            VC
          </div>
        </div>
      </div>
    </Card>
  );
}
