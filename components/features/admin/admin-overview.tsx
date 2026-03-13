import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statCards = [
  { label: "Active cases", value: "12", meta: "3 requiring reassignment", variant: "lead" as const },
  { label: "Assigned officers", value: "28", meta: "5 supervisors online", variant: "contacted" as const },
  { label: "Open leads", value: "17", meta: "4 camera-related", variant: "cameraPresent" as const }
];

const queueItems = [
  "CASE-1042: update canvass boundary for the North Market block",
  "CASE-1099: assign follow-up officer to camera lead",
  "CASE-1138: confirm evening shift coverage"
];

export function AdminOverview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin overview"
        description="The Phase 0 scaffold focuses on information architecture, reusable UI, and a demo-ready layout foundation."
      />
      <div className="grid gap-4 xl:grid-cols-3">
        {statCards.map((card) => (
          <Card key={card.label}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle className="text-base">{card.label}</CardTitle>
                <Badge variant={card.variant}>{card.meta.split(" ")[0]}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold tracking-tight">{card.value}</div>
              <p className="mt-2 text-sm text-slate-500">{card.meta}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Operations queue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {queueItems.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-border bg-surface-subtle px-4 py-3 text-sm text-slate-700"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

