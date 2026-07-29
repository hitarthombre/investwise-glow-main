/**
 * Fallback implementation of reportLovableError to handle error reporting
 * when running locally outside of the Lovable environment.
 */
export function reportLovableError(error: unknown, context?: Record<string, unknown>) {
  console.error("[Lovable Error]:", error, context);
}
