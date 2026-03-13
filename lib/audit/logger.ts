type AuditPayload = {
  action: string;
  actorId?: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
};

export async function auditLog(payload: AuditPayload) {
  // Phase 5 will connect this hook to Prisma persistence.
  return Promise.resolve(payload);
}

