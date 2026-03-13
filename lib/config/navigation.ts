import type { NavItem } from "@/components/layout/sidebar-nav";

export const adminNavigation: NavItem[] = [
  {
    title: "Overview",
    href: "/admin",
    description: "Operations snapshot and queue"
  },
  {
    title: "Officers",
    href: "/admin/officers",
    description: "Roster, roles, and readiness"
  },
  {
    title: "Cases",
    href: "/admin/cases",
    description: "Case setup and status"
  },
  {
    title: "Assignments",
    href: "/admin/assignments",
    description: "Link officers to cases"
  }
];

export const officerNavigation: NavItem[] = [
  {
    title: "Dashboard",
    href: "/officer/dashboard",
    description: "Assigned cases and quick access"
  },
  {
    title: "Case map",
    href: "/officer/cases/CASE-1042",
    description: "Field workspace preview"
  }
];

