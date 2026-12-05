"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { leadStatuses } from "@/lib/leads/status";
import { adminEmail } from "@/lib/supabase/admin-login";
import { ADMIN_LOGIN_PATH, ADMIN_PATH } from "@/lib/supabase/proxy";
import { createSessionClient } from "@/lib/supabase/server";

// Server actions are public endpoints. The real lock is in the database: row level security only
// lets users in public.admins read leads, and only the status column can be changed.

export type SignInState = { error?: string; username?: string };

const signInSchema = z.object({
  username: z.string().trim().min(1).max(254),
  password: z.string().min(1),
});

export async function signIn(_previous: SignInState, formData: FormData): Promise<SignInState> {
  const username = String(formData.get("username") ?? "");
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Enter your username and password.", username };

  const supabase = await createSessionClient();
  if (!supabase) return { error: "Supabase is not configured on this server.", username };

  const { error } = await supabase.auth.signInWithPassword({
    email: adminEmail(parsed.data.username),
    password: parsed.data.password,
  });
  if (error) return { error: "Wrong username or password.", username };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "This account doesn't have admin access.", username };
  }

  redirect(ADMIN_PATH);
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut();
  redirect(ADMIN_LOGIN_PATH);
}

const statusSchema = z.object({
  id: z.uuid(),
  status: z.enum(leadStatuses),
});

export async function updateStatus(formData: FormData) {
  const parsed = statusSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const supabase = await createSessionClient();
  if (!supabase) return;

  const { error } = await supabase
    .from("leads")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);
  if (error) console.error("[admin] could not update lead status:", error.message);

  revalidatePath(ADMIN_PATH);
}
