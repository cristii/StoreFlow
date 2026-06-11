import { ArrowRight, CheckCircle2 } from "lucide-react";
import { workflowLane } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";

export function WorkflowLane() {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex min-w-max items-center gap-2">
        {workflowLane.map((step, index) => {
          const active = step === "Products";
          const done = index === 0;

          return (
            <div className="flex items-center gap-2" key={step}>
              <span
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-bold",
                  active
                    ? "border-[#5b4ef7] bg-[#5b4ef7] text-white"
                    : "border-slate-200 bg-white text-slate-600",
                )}
              >
                {done ? (
                  <CheckCircle2 className="size-4" />
                ) : (
                  <span className="grid size-5 place-items-center rounded-full border border-current text-[11px]">
                    {index + 2}
                  </span>
                )}
                {step}
              </span>
              {index < workflowLane.length - 1 ? (
                <ArrowRight className="size-4 text-slate-400" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
