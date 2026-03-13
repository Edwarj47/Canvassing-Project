import type { ReactNode } from "react";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(15,51,105,0.12),transparent_38%),linear-gradient(180deg,#f6f8fb_0%,#eef2f7_100%)]">
      {children}
    </div>
  );
}
