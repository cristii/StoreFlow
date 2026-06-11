import Image from "next/image";
import { ExternalLink, Leaf, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Product } from "@/lib/storeflow-data";
import { StatusBadge } from "./status-badge";

type ProductPreviewCardProps = {
  product: Product;
};

export function ProductPreviewCard({ product }: ProductPreviewCardProps) {
  return (
    <Card className="grid gap-4 p-4 lg:grid-cols-[220px_minmax(0,1fr)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
        <Image alt={product.name} fill sizes="(min-width: 1024px) 220px, 100vw" src={product.image} />
      </div>
      <div className="min-w-0">
        <h2 className="text-xl font-bold text-slate-950">{product.name}</h2>
        <div className="mt-3">
          <StatusBadge status={product.shopifyStatus === "Staged" ? "Ready for approval" : "Needs review"} />
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">{product.summary}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2">
            <Leaf className="size-4" />
            {product.material === "Missing" ? "Material needed" : product.material}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4" />
            {product.origin}
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="size-4" />
            Natural finish
          </span>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <Button variant="secondary">View full details</Button>
          <Button variant="secondary">
            Preview on store
            <ExternalLink className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
