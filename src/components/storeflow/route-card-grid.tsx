import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { Card } from "@/components/ui/card";
import { stores } from "@/lib/storeflow-data";
import { StatusBadge } from "./status-badge";

export function StoreCardGrid() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {stores.map((store) => (
        <Link href={`/app/stores/${store.id}`} key={store.id}>
          <Card className="p-4 transition hover:border-[#5b4ef7] hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-indigo-50 text-[#4f46e5]">
                  <Store className="size-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-bold text-slate-950">{store.name}</h2>
                  <p className="mt-1 text-sm text-slate-500">Shopify store workspace</p>
                </div>
              </div>
              <StatusBadge status={store.status} />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">Readiness</p>
                <p className="text-xl font-bold text-slate-950">{store.readiness}%</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Approvals</p>
                <p className="text-xl font-bold text-slate-950">{store.approvalsNeeded}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Blockers</p>
                <p className="text-xl font-bold text-slate-950">{store.blockers}</p>
              </div>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#4f46e5]">
              Open workspace
              <ArrowRight className="size-4" />
            </span>
          </Card>
        </Link>
      ))}
    </div>
  );
}
