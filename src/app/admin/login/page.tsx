import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { supabaseEnv } from "@/lib/supabase/config";
import { SetupNotice } from "../setup-notice";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <Container className="max-w-md py-16 sm:py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Sign in</h1>
      <p className="mt-2 text-slate">For the Huurbaken team, to see the leads from the website.</p>
      <div className="mt-8">{supabaseEnv() ? <LoginForm /> : <SetupNotice />}</div>
    </Container>
  );
}
