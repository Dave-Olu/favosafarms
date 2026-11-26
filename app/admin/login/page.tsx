import type { Metadata } from "next";
import Link from "next/link";
import { isSupabaseConfigured } from "../../../lib/supabase/env";
import SignInForm from "./SignInForm";

export const metadata: Metadata = {
  title: "CMS Sign In | Favosa Farms",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const destination =
    params.next?.startsWith("/admin") && params.next !== "/admin/login"
      ? params.next
      : "/admin";

  return (
    <main className="cms-login-page">
      <div className="cms-login-card">
        <div className="cms-login-brand">
          <div className="cms-login-logo">
            <span className="cms-brand-leaf" aria-hidden="true">🌱</span>
          </div>
          <span className="cms-login-badge">Favosa Farms CMS</span>
        </div>

        <h1 className="cms-login-title">Admin sign in</h1>
        <p className="cms-login-subtitle">
          Sign in with an account that has been granted CMS access.
        </p>

        {params.error === "access_denied" ? (
          <div className="cms-alert cms-alert-error" role="alert">
            <span className="cms-alert-icon" aria-hidden="true">🔒</span>
            <p>
              This account is not authorized to manage the site. Ask an existing
              project owner to grant CMS access.
            </p>
          </div>
        ) : null}

        {isSupabaseConfigured() ? (
          <SignInForm destination={destination} />
        ) : (
          <div className="cms-alert cms-alert-warning" role="alert">
            <p>
              Configure the Supabase environment variables and apply the database
              migration before signing in. See <code>supabase/README.md</code>.
            </p>
          </div>
        )}

        <div className="cms-login-footer">
          <Link className="cms-back-link" href="/">
            <span aria-hidden="true">←</span> Back to the website
          </Link>
        </div>
      </div>
    </main>
  );
}
