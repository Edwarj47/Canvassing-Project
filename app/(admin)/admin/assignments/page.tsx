import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const assignments = [
  "CASE-1042 assigned to Sgt. Elena Morris and Ofc. Devon Price",
  "CASE-1099 pending secondary canvass area review",
  "CASE-1138 awaiting officer roster approval"
];

export default function AssignmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Assignments"
        description="Assignment controls are deferred to Phase 2, but the shell is ready for tables, filters, and dialogs."
      />
      <Card>
        <CardHeader>
          <CardTitle>Assignment board preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {assignments.map((assignment) => (
            <div
              key={assignment}
              className="rounded-xl border border-border bg-surface-subtle px-4 py-3 text-sm text-slate-700"
            >
              {assignment}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

