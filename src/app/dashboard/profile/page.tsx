"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import PageLoader from "@/components/shared/PageLoader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, useSession } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";

export default function ProfileSettingsPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const user = session?.user;

  if (!user) return <PageLoader label="Loading profile..." />;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const businessName = String(form.get("businessName") ?? "").trim();

    if (name.length < 2)
      return toast.error("Name must be at least 2 characters");
    if (user!.role === "vendor" && !businessName)
      return toast.error("Business name is required for vendors");

    setLoading(true);
    try {
      let image = user!.image ?? undefined;
      if (file) image = await uploadImage(file);

      const { error } = await authClient.updateUser({
        name,
        image,
        ...(user!.role === "vendor" ? { businessName } : {}),
      });
      if (error) throw new Error(error.message ?? "Failed to update profile");

      toast.success("Profile updated successfully");
      setFile(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Profile <span className="text-accent">Settings</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Manage your account profile information and preferences.
        </p>
      </div>

      <div className="flex items-center gap-5 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <Avatar className="size-20 border-2 border-accent/40 shadow-xl">
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="bg-white/10 text-white text-2xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 space-y-1">
          <p className="truncate font-heading text-xl font-bold text-white tracking-tight">
            {user.name}
          </p>
          <p className="truncate text-sm text-zinc-400 font-light">
            {user.email}
          </p>
          <Badge className="mt-2 rounded-xl bg-accent/10 border border-accent/30 text-accent px-3 py-0.5 text-xs font-medium capitalize">
            {user.role}
          </Badge>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl"
      >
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
            defaultValue={user.name}
            className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
          >
            Email
          </Label>
          <Input
            id="email"
            value={user.email}
            disabled
            readOnly
            className="bg-white/5 border-white/10 text-zinc-400 rounded-2xl h-12 cursor-not-allowed"
          />
        </div>

        {user.role === "vendor" && (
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
              defaultValue={user.businessName ?? ""}
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label
            htmlFor="image"
            className="text-zinc-300 text-xs uppercase tracking-wider font-medium"
          >
            Profile Image
          </Label>
          <Input
            id="image"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="bg-white/5 border-white/20 text-white file:text-white file:bg-white/10 file:border-0 file:rounded-xl file:px-3 file:py-1 file:mr-3 rounded-2xl h-12 cursor-pointer"
          />
          {file && (
            <p className="text-xs text-zinc-400 font-light">
              Selected:{" "}
              <span className="text-white font-medium">{file.name}</span>
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base mt-2"
        >
          {loading && <Loader2 className="size-4 animate-spin mr-2" />}
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </div>
  );
}
