"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const result =
      mode === "login"
        ? await signIn.email({ email, password })
        : await signUp.email({ name, email, password });
    if (result.error) setError(result.error.message || "Something went wrong");
    else {
      const next = new URLSearchParams(window.location.search).get("next");
      const safe =
        next && next.startsWith("/") && !next.startsWith("//")
          ? next
          : "/dashboard";
      router.push(safe);
    }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" && (
        <label className="block text-sm">
          Full name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field mt-2"
            placeholder="Your name"
          />
        </label>
      )}
      <label className="block text-sm">
        Email
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field mt-2"
          placeholder="you@example.com"
        />
      </label>
      <label className="block text-sm">
        Password
        <input
          required
          minLength={8}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field mt-2"
          placeholder="At least 8 characters"
        />
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button disabled={busy} className="w-full">
        {busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
      </Button>
      <p className="text-center text-sm text-zinc-500">
        {mode === "login" ? "New to IRONFORGE? " : "Already a member? "}
        <Link
          className="text-orange-400"
          href={mode === "login" ? "/register" : "/login"}
        >
          {mode === "login" ? "Create account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
