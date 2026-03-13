import type { ReactNode } from "react";
import { SidebarNav, type NavItem } from "@/components/layout/sidebar-nav";
import { ContentContainer } from "@/components/layout/content-container";
import { TopHeader } from "@/components/layout/top-header";

type AppShellProps = {
  children: ReactNode;
  navItems: NavItem[];
  roleLabel: string;
  title: string;
};

export function AppShell({ children, navItems, roleLabel, title }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto grid min-h-screen max-w-shell lg:grid-cols-[272px_1fr]">
        <SidebarNav items={navItems} roleLabel={roleLabel} />
        <div className="flex min-h-screen flex-col">
          <TopHeader title={title} roleLabel={roleLabel} />
          <ContentContainer>{children}</ContentContainer>
        </div>
      </div>
    </div>
  );
}
