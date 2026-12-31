/**
 * True when the key meant for browsers is in fact a secret one. A secret key ignores every
 * reading rule of the database: published by mistake, it would open all the accounts.
 */
export function isSecretKey(key: string): boolean {
  if (key.startsWith("sb_secret_")) return true;
  // Older keys are tokens, whose middle part names the role.
  const payload = key.split(".")[1];
  if (!payload) return false;
  return Buffer.from(payload, "base64url").toString().includes("service_role");
}
