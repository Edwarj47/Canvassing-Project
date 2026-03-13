import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { MapPlaceholder } from "@/components/features/map/map-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const assignedCases = [
  { id: "CASE-1042", address: "1400 W Alder St", status: "Lead", href: "/officer/cases/CASE-1042" },
  { id: "CASE-1051", address: "622 Pine Grove Ave", status: "No answer", href: "/officer/cases/CASE-1051" },
  { id: "CASE-1066", address: "81 Brighton Rd", status: "Contacted", href: "/officer/cases/CASE-1066" }
];

export function OfficerDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Assigned cases"
        description="The officer workspace is already map-centric and tablet-friendly, with case navigation separated from future CRUD logic."
      />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {assignedCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="rounded-2xl border border-border bg-surface-subtle p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{caseItem.id}</p>
                    <p className="mt-1 text-sm text-slate-500">{caseItem.address}</p>
                  </div>
                  <Badge
                    variant={
                      caseItem.status === "Lead"
                        ? "lead"
                        : caseItem.status === "Contacted"
                          ? "contacted"
                          : "noAnswer"
                    }
                  >
                    {caseItem.status}
                  </Badge>
                </div>
                <Button asChild className="mt-4 w-full" variant="secondary">
                  <Link href={caseItem.href}>Open case</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <MapPlaceholder />
      </div>
    </div>
  );
}

