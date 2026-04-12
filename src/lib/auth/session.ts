/**
 * Client-side session helpers. Never trust decoded JWT claims for authorization;
 * enforce roles and permissions on the Go API.
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.localStorage.getItem("truth_trace_access_token"));
}
