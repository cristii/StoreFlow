import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { workflowChecklist } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";

export function WorkflowChecklist() {
  return (
    <Card className="h-full">
      <CardHeader className="p-4">
        <h2 className="text-sm font-bold text-slate-950">Workflow: Product Catalog Builder</h2>
      </CardHeader>
      <CardContent className="space-y-3 p-4">
        {workflowChecklist.map((step) => {
          const done = step.status === "done";
          const active = step.status === "active";

          return (
            <div
              className={cn(
                "flex min-h-10 items-center gap-3 rounded-md border border-transparent px-2 py-1 text-sm font-medium text-slate-700",
                active && "border-[#5b4ef7] bg-indigo-50 text-slate-950",
              )}
              key={step.id}
            >
              {done ? (
                <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle
                  className={cn(
                    "size-5 shrink-0",
                    active ? "text-[#5b4ef7]" : "text-slate-400",
                  )}
                />
              )}
              <span>{step.label}</span>
            </div>
          );
        })}

        <div className="mt-6 rounded-lg border border-indigo-100 bg-indigo-50 p-4">
          <p className="text-sm font-bold text-[#4f46e5]">18 products found</p>
          <p className="mt-3 text-sm text-slate-700">5 missing materials</p>
          <p className="mt-1 text-sm text-slate-700">3 missing prices</p>
          <a
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#4f46e5]"
            href="/app/stores/vitancrafts/staged"
          >
            View data quality report
            <ArrowRight className="size-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
