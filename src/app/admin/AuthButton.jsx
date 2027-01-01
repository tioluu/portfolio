"use client";

import { signIn, signOut } from "next-auth/react";
import { primaryButton } from "./styles";

export function SignInButton() {
  return (
    <button
      type="button"
      className={primaryButton}
      onClick={() => signIn("github", { callbackUrl: "/admin" })}
    >
      Sign in with GitHub
    </button>
  );
}

export function SignOutButton() {
  return (
    <button
      type="button"
      className="cursor-pointer py-2.5 text-faint hover:text-accent"
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      Sign out
    </button>
  );
}
