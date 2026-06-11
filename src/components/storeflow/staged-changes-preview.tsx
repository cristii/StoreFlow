import { AlertTriangle, CheckCircle2, GitCompareArrows, Rocket, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { stagedChanges, stagedChangeSummary } from "@/lib/storeflow-data";
import { StatusBadge } from "./status-badge";

function StagedInspector() {
  return (
    <Card className="h-full min-h-[520px] p-4">
      <h2 className="font-bold text-slate-950">Inspector</h2>
      <div className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50 p-4">
        <p className="text-sm font-semibold text-[#4f46e5]">Publish safety</p>
        <p className="mt-2 text-3xl font-bold text-slate-950">24</p>
        <p className="mt-1 text-sm text-slate-600">staged changes waiting for approval</p>
      </div>
      <div className="mt-4 space-y-3">
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          <ShieldCheck className="mt-0.5 size-5 shrink-0" />
          No live Shopify writes will run until you approve and push.
        </div>
        <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" />
          Shipping policy draft is blocked until merchant review.
        </div>
      </div>
      <div className="mt-5 space-y-2">
        <Button className="w-full">
          <CheckCircle2 className="size-4" />
          Approve selected
        </Button>
        <Button className="w-full" variant="danger">
          <Trash2 className="size-4" />
          Discard selected
        </Button>
        <Button className="w-full" variant="secondary">
          <Rocket className="size-4" />
          Push to Shopify
        </Button>
      </div>
    </Card>
  );
}

export function StagedChangesPreview() {
  const selectedChange = stagedChanges[0];

  return (
    <div className="grid min-w-0 gap-2 xl:grid-cols-[minmax(0,1fr)_320px]">
      <main className="min-w-0 space-y-3">
        <Card className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#4f46e5]">
                /app/stores/vitancrafts/staged
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                24 staged changes
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Review diffs before Shopify writes. These are mock actions for Phase 2
                and do not connect to Shopify.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button>
                <CheckCircle2 className="size-4" />
                Approve selected
              </Button>
              <Button variant="danger">
                <Trash2 className="size-4" />
                Discard selected
              </Button>
              <Button variant="secondary">
                <Rocket className="size-4" />
                Push to Shopify
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {stagedChangeSummary.map((summary) => (
            <Card className="p-4" key={summary.label}>
              <p className="text-sm font-semibold text-slate-500">{summary.label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-950">{summary.count}</p>
              <StatusBadge className="mt-3" status={summary.tone === "danger" ? "blocked" : "ready"} />
            </Card>
          ))}
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <Card className="overflow-hidden">
            <div className="border-b border-slate-200 p-4">
              <h2 className="font-bold text-slate-950">Change queue</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {stagedChanges.map((change) => (
                <label
                  className="flex cursor-pointer items-start gap-3 p-4 transition hover:bg-slate-50"
                  key={change.id}
                >
                  <input className="mt-1 size-4 accent-[#5b4ef7]" defaultChecked type="checkbox" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-950">{change.targetName}</h3>
                      <StatusBadge status={change.status} />
                    </div>
                    <p className="mt-1 text-sm capitalize text-slate-500">
                      {change.changeType} {change.targetType}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2">
              <GitCompareArrows className="size-5 text-[#5b4ef7]" />
              <h2 className="font-bold text-slate-950">Diff-style preview</h2>
            </div>
            <div className="mt-4 grid gap-3">
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-4">
                <p className="text-xs font-bold uppercase text-rose-700">Before</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{selectedChange.before}</p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-bold uppercase text-emerald-700">After</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{selectedChange.after}</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <aside className="min-w-0">
        <StagedInspector />
      </aside>
    </div>
  );
}
