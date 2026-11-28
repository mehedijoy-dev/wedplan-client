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

const passwordRule = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"customer" | "vendor">("customer");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const businessName = String(form.get("businessName") ?? "").trim();
    const file = form.get("image");

    if (!name) return toast.error("Full name is required");
    if (!email) return toast.error("Email is required");
    if (!passwordRule.test(password)) {
      return toast.error(
        "Password must be 6+ characters with one uppercase and one lowercase letter",
      );
    }
    if (role === "vendor" && !businessName) {
      return toast.error("Business name is required for vendors");
    }

    setLoading(true);
    try {
      let image: string | undefined;
      if (file instanceof File && file.size > 0) {
        const fd = new FormData();
        fd.append("image", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Image upload failed");
        image = data.url;
      }

      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
        role,
        ...(role === "vendor" ? { businessName } : {}),
      });

      if (error) {
        toast.error(error.message ?? "Sign up failed");
        return;
      }

      toast.success("Account created successfully!");
      router.push(getRedirectTarget());
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: getRedirectTarget(),
    });
    if (error) toast.error(error.message ?? "Google sign up failed");
  }

  return (
    <main className="flex min-h-[85vh] flex-1 items-center justify-center px-4 py-16 bg-[#09090b] text-white">
      {/* Ambient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-md space-y-6 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
            Create your <span className="text-accent">account</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light">
            Join WedPlan as a customer or a vendor
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {(["customer", "vendor"] as const).map((r) => (
              <label
                key={r}
                className="cursor-pointer rounded-2xl border border-white/20 bg-white/5 p-3 text-center text-sm font-medium capitalize transition-all duration-300 hover:bg-white/10 has-[:checked]:border-accent has-[:checked]:bg-accent/10 has-[:checked]:text-accent text-zinc-300 shadow-lg"
              >
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={() => setRole(r)}
                  className="sr-only"
                />
                {r}
              </label>
            ))}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
            >
              Full Name
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Your full name"
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          {role === "vendor" && (
            <div className="space-y-2">
              <Label
                htmlFor="businessName"
                className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
              >
                Business Name
              </Label>
              <Input
                id="businessName"
                name="businessName"
                placeholder="e.g. Dream Moments Studio"
                className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
              />
            </div>
          )}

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
              placeholder="Min 6 chars, upper and lower case"
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="image"
              className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
            >
              Profile Image (optional)
            </Label>
            <Input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              className="bg-white/5 border-white/20 text-white file:text-white file:bg-white/10 file:border-0 file:rounded-xl file:px-3 file:py-1 file:mr-3 rounded-2xl h-12 cursor-pointer"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base mt-2"
            disabled={loading}
          >
            {loading && <Loader2 className="size-4 animate-spin mr-2" />}
            {loading ? "Creating account..." : "Sign Up"}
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
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-accent hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
