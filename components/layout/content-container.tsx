import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type ContentContainerProps = {
  children: ReactNode;
  className?: string;
};

export function ContentContainer({ children, className }: ContentContainerProps) {
  return <main className={cn("flex-1 px-6 py-6 lg:px-8", className)}>{children}</main>;
}
