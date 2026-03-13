import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { adminNavigation } from "@/lib/config/navigation";

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <AppShell navItems={adminNavigation} roleLabel="Admin" title="COP Admin">
      {children}
    </AppShell>
  );
}
