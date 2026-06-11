import { CheckCircle2, PenLine, PauseCircle, RotateCcw, Send, Sparkles, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { chatMessages, quickActions } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";

const actionIcons = [PenLine, CheckCircle2, TriangleAlert, PauseCircle];

export function ChatPanel() {
  return (
    <Card className="flex h-full min-h-[520px] flex-col">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <h2 className="font-bold text-slate-950">Chat</h2>
        <Button aria-label="Refresh chat" size="icon" variant="ghost">
          <RotateCcw className="size-4" />
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 p-4">
        <div className="space-y-3">
          {chatMessages.map((message) => (
            <div
              className={cn(
                "max-w-[88%] rounded-lg border p-3 text-sm leading-6 shadow-sm",
                message.role === "user"
                  ? "ml-auto border-indigo-100 bg-indigo-50"
                  : "border-slate-200 bg-white",
              )}
              key={message.id}
            >
              <div className="flex items-start gap-3">
                {message.role === "assistant" ? (
                  <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-[#5b4ef7] text-white">
                    <Sparkles className="size-4" />
                  </span>
                ) : null}
                <div>
                  <p>{message.text}</p>
                  <p className="mt-2 text-right text-xs text-slate-400">{message.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto space-y-2">
          {quickActions.map((action, index) => {
            const Icon = actionIcons[index] ?? PenLine;

            return (
              <Button
                className="w-full justify-start"
                key={action}
                size="sm"
                variant="secondary"
              >
                <Icon className="size-4 text-[#5b4ef7]" />
                {action}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
          <Input aria-label="Ask StoreFlow" className="border-0 shadow-none focus:ring-0" placeholder="Ask anything..." />
          <Button aria-label="Send message" size="icon">
            <Send className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
