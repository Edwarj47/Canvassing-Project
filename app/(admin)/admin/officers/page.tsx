import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

const officers = [
  { name: "Sgt. Elena Morris", role: "Supervisor", assignmentCount: 4, status: "Active" },
  { name: "Ofc. Devon Price", role: "Officer", assignmentCount: 2, status: "Active" },
  { name: "Det. Maya Brooks", role: "Analyst", assignmentCount: 3, status: "Pending" }
];

export default function OfficersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Officer accounts"
        description="Placeholder roster for Phase 0. Phase 2 will add create, edit, and role assignment flows."
      />
      <Card>
        <CardHeader>
          <CardTitle>Roster preview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Assignments</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {officers.map((officer) => (
                <TableRow key={officer.name}>
                  <TableCell className="font-medium">{officer.name}</TableCell>
                  <TableCell>{officer.role}</TableCell>
                  <TableCell>{officer.assignmentCount}</TableCell>
                  <TableCell>
                    <Badge variant={officer.status === "Active" ? "contacted" : "noAnswer"}>
                      {officer.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

