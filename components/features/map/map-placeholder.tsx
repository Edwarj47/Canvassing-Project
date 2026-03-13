import { Search, Waypoints } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const legendItems = [
  { label: "Contacted", variant: "contacted" as const },
  { label: "No answer", variant: "noAnswer" as const },
  { label: "Refused", variant: "refused" as const },
  { label: "Lead", variant: "lead" as const },
  { label: "Camera present", variant: "cameraPresent" as const }
];

export function MapPlaceholder() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border bg-surface-subtle/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Canvass map workspace</CardTitle>
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm text-slate-600">
            <Search className="h-4 w-4" />
            Address search placeholder
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 p-0">
        <div className="relative h-[420px] bg-[linear-gradient(135deg,rgba(15,51,105,0.06),rgba(255,255,255,0.72)),repeating-linear-gradient(0deg,rgba(15,23,42,0.06),rgba(15,23,42,0.06)_1px,transparent_1px,transparent_48px),repeating-linear-gradient(90deg,rgba(15,23,42,0.06),rgba(15,23,42,0.06)_1px,transparent_1px,transparent_48px)]">
          <div className="absolute left-[10%] top-[18%] h-[38%] w-[48%] rounded-[2rem] border-2 border-dashed border-brand/70 bg-brand/10" />
          <div className="absolute left-[55%] top-[24%] flex h-12 w-12 items-center justify-center rounded-full bg-status-lead text-white shadow-soft">
            <Waypoints className="h-5 w-5" />
          </div>
          <div className="absolute left-[28%] top-[58%] flex h-12 w-12 items-center justify-center rounded-full bg-status-cameraPresent text-white shadow-soft">
            <Waypoints className="h-5 w-5" />
          </div>
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-sm text-slate-600 shadow-soft backdrop-blur">
            Azure Maps display, search, pins, cones, and polygon editing will replace this scaffold in Phase 4.
          </div>
        </div>
        <div className="flex flex-wrap gap-2 px-6 pb-6">
          {legendItems.map((item) => (
            <Badge key={item.label} variant={item.variant}>
              {item.label}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

