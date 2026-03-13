"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Waypoints } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

export type NavItem = {
  title: string;
  href: string;
  description: string;
};

type SidebarNavProps = {
  items: NavItem[];
  roleLabel: string;
};

export function SidebarNav({ items, roleLabel }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <aside className="border-r border-border bg-brand px-5 py-6 text-brand-foreground">
      <div className="sticky top-0 flex flex-col gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
              {roleLabel === "Admin" ? <Shield className="h-5 w-5" /> : <Waypoints className="h-5 w-5" />}
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-blue-100/80">COP</p>
              <p className="text-lg font-semibold">Canvassing Portal</p>
            </div>
          </div>
          <Badge className="bg-white/10 text-blue-50" variant="secondary">
            {roleLabel} workspace
          </Badge>
        </div>
        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 transition-colors",
                  isActive ? "bg-white text-brand shadow-soft" : "text-blue-50/88 hover:bg-white/8"
                )}
              >
                <p className={cn("text-sm font-semibold", isActive ? "text-brand" : "text-blue-50")}>
                  {item.title}
                </p>
                <p className={cn("mt-1 text-xs leading-5", isActive ? "text-slate-500" : "text-blue-100/75")}>
                  {item.description}
                </p>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

