import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { appName } from "@/lib/config/app";

const quickAccessLinks = [
  { label: "Admin demo", href: "/admin" },
  { label: "Officer demo", href: "/officer/dashboard" }
];

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12">
      <div className="grid w-full gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="flex flex-col justify-center gap-6">
          <Badge variant="lead" className="w-fit">
            Local-first MVP
          </Badge>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-panel">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-brand">
                  Canvassing Officer Portal
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                  {appName}
                </h1>
              </div>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Coordinate cases, manage assignments, and work map-centric canvassing
              operations from a single professional workflow hub.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Map-centric workflow</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                Address-level notes, canvass polygons, and marker actions stay at the center
                of the officer experience.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Admin control</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                Cases, officers, and assignments are separated cleanly from operational field
                views.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Future-ready</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                The scaffold is prepared for Prisma-backed workflows, middleware guards, and
                Microsoft Entra integration later.
              </CardContent>
            </Card>
          </div>
        </section>

        <Card className="border-white/60 bg-white/90 backdrop-blur">
          <CardHeader>
            <CardTitle>Sign in to continue</CardTitle>
            <CardDescription>
              Local session auth lands in Phase 5. For now, use the demo entry points below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700" htmlFor="email">
                Email
              </label>
              <Input id="email" placeholder="officer@cop.local" readOnly value="demo@cop.local" />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                Password
              </label>
              <Input id="password" placeholder="••••••••" readOnly type="password" value="demo" />
            </div>
            <Button className="w-full" disabled>
              Authentication wiring scheduled for Phase 5
            </Button>
            <div className="grid gap-3 sm:grid-cols-2">
              {quickAccessLinks.map((link) => (
                <Button asChild key={link.href} variant="secondary">
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

