import type { AppRole } from "@/lib/config/app";

export type DemoSession = {
  userId: string;
  name: string;
  email: string;
  role: AppRole;
};

export function getDemoSession(role: AppRole): DemoSession {
  return role === "ADMIN"
    ? {
        userId: "demo-admin",
        name: "Sgt. Elena Morris",
        email: "admin@cop.local",
        role
      }
    : {
        userId: "demo-officer",
        name: "Ofc. Devon Price",
        email: "officer@cop.local",
        role
      };
}

