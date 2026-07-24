export function reportLovableError(error: unknown, context?: Record<string, unknown>): void {
  if (typeof window !== "undefined") {
    console.error("[Lovable Error Reporter]", error, context);
  } else {
    console.error("[Lovable Error Reporter - Server]", error, context);
  }
}
