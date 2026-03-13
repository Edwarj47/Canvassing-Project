import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-brand-muted text-brand",
        secondary: "bg-surface-strong text-slate-700",
        contacted: "bg-status-contacted/10 text-status-contacted",
        noAnswer: "bg-status-noAnswer/10 text-status-noAnswer",
        refused: "bg-status-refused/10 text-status-refused",
        lead: "bg-status-lead/10 text-status-lead",
        cameraPresent: "bg-status-cameraPresent/10 text-status-cameraPresent"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
