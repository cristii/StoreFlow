import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PlaceholderScreen } from "@/lib/storeflow-data";

type WorkspacePlaceholderProps = {
  screen: PlaceholderScreen;
};

export function WorkspacePlaceholder({ screen }: WorkspacePlaceholderProps) {
  return (
    <section className="min-w-0 space-y-4">
      <Card className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#4f46e5]">{screen.route}</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {screen.title}
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">{screen.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button>
              {screen.primaryAction}
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="secondary">{screen.secondaryAction}</Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-3">
        {screen.stats.map((stat) => (
          <Card className="p-4" key={stat.label}>
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-950">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-500">{stat.note}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
