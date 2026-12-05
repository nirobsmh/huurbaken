/**
 * Admins sign in with a username ("admin"), but Supabase Auth accounts need an email address.
 * A username becomes `<username>@huurbaken.test`: .test is a reserved domain, so these addresses
 * can never receive mail. Keep in sync with scripts/create-admin.mjs.
 */
export const ADMIN_EMAIL_DOMAIN = "huurbaken.test";

/** "admin" → "admin@huurbaken.test". A full email address is used as is. */
export function adminEmail(username: string): string {
  const name = username.trim().toLowerCase();
  return name.includes("@") ? name : `${name}@${ADMIN_EMAIL_DOMAIN}`;
}

/** "admin@huurbaken.test" → "admin", for showing who is signed in. */
export function adminUsername(email: string): string {
  const suffix = `@${ADMIN_EMAIL_DOMAIN}`;
  return email.endsWith(suffix) ? email.slice(0, -suffix.length) : email;
}
