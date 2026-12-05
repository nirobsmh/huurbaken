/** Shown on the admin pages while the Supabase environment variables are missing. */
export function SetupNotice() {
  return (
    <div role="status" className="rounded-2xl bg-white p-6 ring-1 ring-navy/10 sm:p-8">
      <h2 className="font-sans text-lg font-semibold">Supabase is not connected yet</h2>
      <p className="mt-2 text-navy/85">
        Set <code className="font-mono text-sm">SUPABASE_URL</code>,{" "}
        <code className="font-mono text-sm">SUPABASE_PUBLISHABLE_KEY</code> and{" "}
        <code className="font-mono text-sm">SUPABASE_SECRET_KEY</code>, then restart (or redeploy)
        the site. The README explains the setup step by step. Until then, leads are written to the
        server log.
      </p>
    </div>
  );
}
