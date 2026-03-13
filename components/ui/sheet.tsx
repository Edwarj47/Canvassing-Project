"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;
const SheetPortal = DialogPrimitive.Portal;

const sheetVariants = cva(
  "fixed z-50 bg-surface shadow-panel transition-all data-[state=open]:duration-300 data-[state=closed]:duration-200",
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 h-full w-[min(92vw,30rem)] border-l border-border",
        left: "inset-y-0 left-0 h-full w-[min(92vw,30rem)] border-r border-border"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
);

function SheetOverlay({ className, ...props }: DialogPrimitive.DialogOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      className={cn("fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[1px]", className)}
      {...props}
    />
  );
}

interface SheetContentProps
  extends DialogPrimitive.DialogContentProps,
    VariantProps<typeof sheetVariants> {}

function SheetContent({ className, side, children, ...props }: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content className={cn(sheetVariants({ side }), className)} {...props}>
        <div className="relative h-full overflow-y-auto p-6">
          {children}
          <SheetClose className="absolute right-4 top-4 rounded-md p-1 text-slate-500 transition-colors hover:bg-surface-subtle hover:text-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </SheetClose>
        </div>
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-2", className)} {...props} />;
}

function SheetTitle({ className, ...props }: DialogPrimitive.DialogTitleProps) {
  return <DialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

function SheetDescription({ className, ...props }: DialogPrimitive.DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      className={cn("text-sm leading-6 text-slate-500", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
};

