import { CheckCircle2, ChevronDown, EyeOff, FileText, ShoppingBag, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export function BottomStatusBar() {
  return (
    <Card className="flex flex-col gap-3 p-3 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3 lg:gap-5">
        <span className="inline-flex items-center gap-2">
          Mode:
          <strong className="font-bold text-[#4f46e5]">Draft</strong>
          <ChevronDown className="size-4" />
        </span>
        <span className="inline-flex items-center gap-2">
          <ShoppingBag className="size-5 text-green-600" />
          <span className="size-2 rounded-full bg-green-500" />
          Shopify connected
        </span>
        <span className="inline-flex items-center gap-2">
          <FileText className="size-5 text-slate-500" />
          <span className="size-2 rounded-full bg-[#5b4ef7]" />
          24 staged changes
        </span>
        <span className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-3 py-2">
          <Sparkles className="size-5 text-[#5b4ef7]" />
          AI cost: €0.08
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 text-emerald-700">
          <CheckCircle2 className="size-5" />
          Saved
        </span>
        <span className="inline-flex items-center gap-2">
          <EyeOff className="size-5" />
          No live changes yet
        </span>
      </div>
    </Card>
  );
}
