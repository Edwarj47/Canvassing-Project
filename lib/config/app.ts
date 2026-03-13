export const appName = "COP";

export const roles = ["ADMIN", "OFFICER"] as const;

export type AppRole = (typeof roles)[number];

export const officerStatuses = [
  "contacted",
  "no_answer",
  "refused",
  "lead",
  "camera_present"
] as const;

