"use client";
import { getRedirectTarget } from "@/lib/redirect";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (!email || !password) {
      return toast.error("Email and password are required");
    }

    setLoading(true);
    try {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) {
        toast.error(error.message ?? "Invalid email or password");
        return;
      }
      toast.success("Welcome back!");
      router.push(getRedirectTarget());
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: getRedirectTarget(),
    });
    if (error) toast.error(error.message ?? "Google sign in failed");
  }

  return (
    <main className="flex min-h-[85vh] flex-1 items-center justify-center px-4 py-16 bg-[#09090b] text-white">
      {/* Ambient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-md space-y-6 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
            Welcome <span className="text-accent">back</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light">
            Sign in to continue planning
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
            >
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
            >
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Your password"
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base mt-2"
            disabled={loading}
          >
            {loading && <Loader2 className="size-4 animate-spin mr-2" />}
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <div className="h-px flex-1 bg-white/10" /> OR{" "}
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <Button
          variant="outline"
          className="w-full h-12 rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all duration-300 shadow-lg"
          onClick={handleGoogle}
        >
          Continue with Google
        </Button>

        <p className="text-center text-sm text-zinc-400 font-light">
          New to WedPlan?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-accent hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}
