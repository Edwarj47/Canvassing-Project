import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { MapPlaceholder } from "@/components/features/map/map-placeholder";

type OfficerCasePageProps = {
  params: Promise<{
    id: string;
  }>;
};

const statuses = ["Contacted", "No answer", "Lead", "Camera present"];

export default async function OfficerCasePage({ params }: OfficerCasePageProps) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Case ${id}`}
        description="Map rendering, drawing, notes, and address actions land in later phases. The map-centric layout is already in place."
      />
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.55fr]">
        <MapPlaceholder />
        <Card>
          <CardHeader>
            <CardTitle>Field activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-700">Available status pills</p>
              <div className="flex flex-wrap gap-2">
                {statuses.map((status) => (
                  <Badge
                    key={status}
                    variant={
                      status === "Contacted"
                        ? "contacted"
                        : status === "No answer"
                          ? "noAnswer"
                          : status === "Lead"
                            ? "lead"
                            : "cameraPresent"
                    }
                  >
                    {status}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface-subtle p-4 text-sm leading-6 text-slate-600">
              Notes, cones, pins, and address-level interactions will be connected to Prisma
              data plus Azure Maps drawing tools in the next implementation phases.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

