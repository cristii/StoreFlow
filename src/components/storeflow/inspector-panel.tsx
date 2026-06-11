import Image from "next/image";
import { AlertTriangle, Check, Database, FileText, Info, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Product } from "@/lib/storeflow-data";

type InspectorPanelProps = {
  product?: Product;
};

export function InspectorPanel({ product }: InspectorPanelProps) {
  const hasWarning = product?.material === "Missing";
  const confidence = product?.confidence ?? 76;

  return (
    <Card className="h-full min-h-[520px]">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <h2 className="font-bold text-slate-950">Inspector</h2>
        <Info className="size-4 text-slate-400" />
      </CardHeader>
      <CardContent className="space-y-4 p-4">
        <section className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-500">Selected item</p>
            <h3 className="mt-1 text-lg font-bold text-slate-950">
              {product?.name ?? "VitanCrafts workspace"}
            </h3>
          </div>
          {product ? (
            <Image
              alt=""
              className="rounded-md border border-slate-200 object-cover"
              height={58}
              src={product.image}
              width={68}
            />
          ) : null}
        </section>

        <section className="space-y-2 border-b border-slate-200 pb-4">
          <h4 className="text-sm font-bold text-slate-950">1. Assumptions</h4>
          <ul className="space-y-1 text-sm leading-6 text-slate-600">
            <li>Handmade physical product</li>
            <li>Ships from Romania</li>
            <li>Target customer values warm natural decor</li>
          </ul>
        </section>

        <section className="space-y-2 border-b border-slate-200 pb-4">
          <h4 className="text-sm font-bold text-slate-950">2. Sources</h4>
          <div className="space-y-2 text-sm font-semibold text-[#4f46e5]">
            <a className="flex items-center gap-2" href="#">
              <FileText className="size-4 text-slate-500" />
              product-catalog.csv
            </a>
            <a className="flex items-center gap-2" href="#">
              <FileText className="size-4 text-slate-500" />
              brand-brief.md
            </a>
            <a className="flex items-center gap-2" href="#">
              <Link2 className="size-4 text-slate-500" />
              uploaded photos
            </a>
          </div>
        </section>

        <section className="space-y-2 border-b border-slate-200 pb-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-950">3. Confidence</h4>
            <span className="text-xs font-semibold text-amber-700">
              {confidence < 70 ? "Needs review" : "Ready"}
            </span>
          </div>
          <Progress
            indicatorClassName={confidence < 70 ? "bg-amber-500" : "bg-emerald-500"}
            value={confidence}
          />
        </section>

        {hasWarning ? (
          <section className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-800">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 size-5 shrink-0" />
              <p>Material field is missing. Draft copy may be inaccurate.</p>
            </div>
          </section>
        ) : null}

        <section className="space-y-2">
          <h4 className="text-sm font-bold text-slate-950">5. Actions</h4>
          <Button className="w-full">Add material</Button>
          <Button className="w-full" variant="secondary">
            Use draft value
          </Button>
          <Button className="w-full" variant="secondary">
            Skip product
          </Button>
          <Button className="w-full" variant="success">
            <Check className="size-4" />
            Approve ready items
          </Button>
        </section>

        <section className="rounded-lg border border-sky-200 bg-sky-50 p-3">
          <div className="flex items-start gap-2">
            <Database className="mt-0.5 size-5 shrink-0 text-sky-700" />
            <div>
              <h4 className="text-sm font-bold text-sky-900">Staged change</h4>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Product descriptions and SEO drafts are staged and ready to push to
                Shopify after your approval.
              </p>
              <a
                className="mt-2 inline-flex text-sm font-semibold text-[#4f46e5]"
                href="/app/stores/vitancrafts/staged"
              >
                View staged changes
              </a>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
