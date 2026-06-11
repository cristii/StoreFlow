import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
  className?: string;
};

function toneForStatus(status: string) {
  if (["Ready", "Generated", "Staged", "ready", "approved"].includes(status)) {
    return "success" as const;
  }

  if (["Pending", "Needs material", "Needs edit", "needs_review"].includes(status)) {
    return "warning" as const;
  }

  if (["blocked", "failed"].includes(status)) {
    return "danger" as const;
  }

  if (["Draft", "draft"].includes(status)) {
    return "draft" as const;
  }

  return "info" as const;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge className={cn("whitespace-nowrap", className)} tone={toneForStatus(status)}>
      {status.replace("_", " ")}
    </Badge>
  );
}
