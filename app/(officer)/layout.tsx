import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { officerNavigation } from "@/lib/config/navigation";

type OfficerLayoutProps = {
  children: ReactNode;
};

export default function OfficerLayout({ children }: OfficerLayoutProps) {
  return (
    <AppShell navItems={officerNavigation} roleLabel="Officer" title="COP Field">
      {children}
    </AppShell>
  );
}
