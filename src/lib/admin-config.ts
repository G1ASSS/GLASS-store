/**
 * Check whether an email matches the configured ADMIN_EMAIL allowlist.
 * Fails closed when ADMIN_EMAIL is not configured.
 */
export function isAdminEmail(email?: string | null): boolean {
  const raw = process.env.ADMIN_EMAIL;
  if (!raw || !email) return false;

  const allowed = raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);

  if (allowed.length === 0) return false;
  return allowed.includes(email.trim().toLowerCase());
}
