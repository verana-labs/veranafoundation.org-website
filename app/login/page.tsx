import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Verana Foundation account with Google, GitHub or an email code.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  return (
    <div className="login">
      <div className="w-full max-w-sm mx-auto px-4 py-14 sm:py-20">
          <div className="mb-6">
            <svg width="40" height="38" viewBox="0 0 54 52" aria-hidden="true">
              <path
                fill="#763EF0"
                d="M26.9932 51.6972L5.805 11.0977L2.91263 16.2161L0 10.6048L5.98725 0L26.9932 40.2483L47.9993 0L54 10.6217L51.0773 16.2161L48.1849 11.0977L26.9932 51.6972Z"
              />
              <path
                fill="#1FB57A"
                d="M13.696 0L26.9935 25.4637L39.9367 0H13.696Z"
              />
            </svg>
          </div>
          <h1 className="display text-5xl">Sign in</h1>
          <p className="text-muted mt-3 mb-8">
            Continue to your Verana Foundation account, no password needed.
          </p>
          <LoginForm callbackUrl={callbackUrl ?? "/account"} />
        <p className="text-sm text-muted mt-6">
          New here? Signing in creates your account.
        </p>
      </div>
      <picture>
        <source
          media="(max-width: 64rem)"
          srcSet="/assets/img/engraving/head-join-small.avif"
        />
        <img src="/assets/img/engraving/arch-small.avif" alt="" />
      </picture>
    </div>
  );
}
