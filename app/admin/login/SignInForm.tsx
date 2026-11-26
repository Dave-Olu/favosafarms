"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "../../../lib/supabase/client";

export default function SignInForm({ destination }: { destination: string }) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const supabase = createSupabaseBrowserClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      if (signInError.message.toLowerCase().includes("invalid login credentials")) {
        setErrorMessage(
          "Invalid email or password. Please verify your credentials or create this account in Supabase Authentication."
        );
      } else {
        setErrorMessage(signInError.message || "Sign-in failed. Check your credentials and try again.");
      }
      setIsSubmitting(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) {
      setErrorMessage("Could not verify your account. Please try again.");
      setIsSubmitting(false);
      return;
    }

    const { data: membership, error: membershipError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (membershipError || !membership) {
      await supabase.auth.signOut();
      setErrorMessage(
        "This account does not have CMS access. Please ensure this user has been granted admin privileges in Supabase ('admin_users' table)."
      );
      setIsSubmitting(false);
      return;
    }

    router.replace(destination);
    router.refresh();
  }

  return (
    <form className="cms-login-form" onSubmit={handleSubmit}>
      <div className="cms-login-field">
        <label htmlFor="cms-email">Email address</label>
        <div className="cms-input-wrapper">
          <input
            autoComplete="username"
            id="cms-email"
            name="email"
            placeholder="admin@favosafarms.com"
            required
            type="email"
          />
        </div>
      </div>

      <div className="cms-login-field">
        <label htmlFor="cms-password">Password</label>
        <div className="cms-input-wrapper cms-password-wrapper">
          <input
            autoComplete="current-password"
            id="cms-password"
            name="password"
            placeholder="••••••••••"
            required
            type={showPassword ? "text" : "password"}
          />
          <button
            type="button"
            className="cms-password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {errorMessage ? (
        <div className="cms-alert cms-alert-error" role="alert">
          <span className="cms-alert-icon" aria-hidden="true">⚠️</span>
          <p>{errorMessage}</p>
        </div>
      ) : null}

      <button className="cms-primary-button cms-login-submit" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
