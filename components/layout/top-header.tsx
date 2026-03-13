import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type TopHeaderProps = {
  roleLabel: string;
  title: string;
};

export function TopHeader({ roleLabel, title }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{roleLabel}</p>
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="default">Phase 0 scaffold</Badge>
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm text-slate-600">
            <CalendarDays className="h-4 w-4" />
            Demo environment
          </div>
        </div>
      </div>
    </header>
  );
}

