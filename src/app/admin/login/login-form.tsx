"use client";

import { CircleAlert } from "lucide-react";
import { useActionState } from "react";
import { inputClasses } from "@/components/lead-form/fields";
import { Button } from "@/components/ui/button";
import { signIn, type SignInState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});

  return (
    <form action={action} className="space-y-5 rounded-2xl bg-white p-6 ring-1 ring-navy/10 sm:p-8">
      {state.error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-brick/10 px-4 py-3 text-sm font-medium text-brick-dark"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </p>
      )}
      <div>
        <label htmlFor="username" className="mb-2 block font-semibold">
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          defaultValue={state.username}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClasses}
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
