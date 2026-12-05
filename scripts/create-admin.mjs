// Creates the account for /admin (or gives it a new password) and prints the password.
//
//   npm run create-admin            → username "admin"
//   npm run create-admin -- maria   → username "maria"
//
// Reads SUPABASE_URL and SUPABASE_SECRET_KEY from .env.local (or the environment). The password
// is only printed here, in your terminal. Running it again replaces it; the old one stops working.

import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

// Keep in sync with src/lib/supabase/admin-login.ts.
const ADMIN_EMAIL_DOMAIN = "huurbaken.test";

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

try {
  // Variables already set in the environment win over the file.
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local: use the environment as it is.
}

const username = (process.argv[2] ?? "admin").trim().toLowerCase();
if (!/^[a-z0-9._-]{1,64}$/.test(username)) {
  fail("Use a username of letters, numbers, dots, dashes or underscores.");
}

const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: secretKey } = process.env;
if (!url || !secretKey) fail("Set SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local first.");

const email = `${username}@${ADMIN_EMAIL_DOMAIN}`;
// 16 random characters (letters, digits, - and _): easy to copy, impossible to guess.
const password = randomBytes(12).toString("base64url");

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// Find the account if it already exists.
let user;
for (let page = 1; ; page++) {
  const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
  if (error) fail(`Could not reach Supabase: ${error.message}. Check the URL and secret key.`);
  user = data.users.find((candidate) => candidate.email === email);
  if (user || data.users.length < 200) break;
}

const existed = Boolean(user);
if (user) {
  const { error } = await supabase.auth.admin.updateUserById(user.id, {
    password,
    email_confirm: true,
  });
  if (error) fail(`Could not set the new password: ${error.message}`);
} else {
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) fail(`Could not create the account: ${error.message}`);
  user = data.user;
}

const { error: adminError } = await supabase
  .from("admins")
  .upsert({ user_id: user.id }, { ignoreDuplicates: true });
if (adminError) {
  fail(`Could not make it an admin: ${adminError.message}. Did you run the migration?`);
}

console.log(`
✔ ${existed ? "New password set" : "Admin created"} on ${new URL(url).host}

  Username: ${username}
  Password: ${password}

Sign in at /admin/login. Run this again any time for a new password.
`);
