import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";

const cases = [
  { number: "CASE-1042", neighborhood: "North Market", status: "Active" },
  { number: "CASE-1099", neighborhood: "River Ward", status: "Lead" },
  { number: "CASE-1138", neighborhood: "Maple Terrace", status: "Queued" }
];

export default function CasesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Cases"
        description="Case CRUD begins in Phase 2. This page already preserves the layout and styling patterns."
      />
      <div className="grid gap-4 xl:grid-cols-3">
        {cases.map((caseItem) => (
          <Card key={caseItem.number}>
            <CardHeader>
              <CardTitle>{caseItem.number}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <p>{caseItem.neighborhood}</p>
              <Badge variant={caseItem.status === "Lead" ? "lead" : "secondary"}>
                {caseItem.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

