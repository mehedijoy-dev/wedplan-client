"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, UserCog } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Browse Services" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user ?? null;
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Bespoke Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-accent transition-transform duration-300 group-hover:scale-110 shadow-xl backdrop-blur-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5 text-accent"
            >
              <circle cx="9" cy="13" r="6" />
              <circle cx="15" cy="11" r="6" />
              <path d="M15 5l1.5-2.5L18 5" />
            </svg>
          </div>
          <span className="font-heading text-2xl font-bold tracking-tight text-white">
            Wed<span className="text-accent">Plan</span>
          </span>
        </Link>

        {/* Desktop links (always centered) */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                isActive(link.href)
                  ? "text-accent font-semibold"
                  : "text-zinc-300 font-light",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <Avatar className="border border-white/20">
                  <AvatarImage src={user.image ?? undefined} alt={user.name} />
                  <AvatarFallback className="bg-white/10 text-white font-medium">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 border border-white/15 bg-[#121216] text-white shadow-2xl rounded-2xl backdrop-blur-2xl p-2"
              >
                <div className="px-2 py-2">
                  <p className="truncate text-sm font-medium text-white">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-zinc-400 font-light">
                    {user.email}
                  </p>
                </div>
                <DropdownMenuSeparator className="bg-white/10 my-1" />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="rounded-xl px-3 py-2 text-sm text-zinc-200 focus:bg-white/10 focus:text-white cursor-pointer"
                >
                  <LayoutDashboard className="size-4 mr-2 text-accent" />{" "}
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/profile")}
                  className="rounded-xl px-3 py-2 text-sm text-zinc-200 focus:bg-white/10 focus:text-white cursor-pointer"
                >
                  <UserCog className="size-4 mr-2 text-accent" /> Profile
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10 my-1" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="rounded-xl px-3 py-2 text-sm text-red-400 focus:bg-red-500/10 focus:text-red-300 cursor-pointer"
                >
                  <LogOut className="size-4 mr-2" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="/sign-in"
                className={buttonVariants({
                  variant: "ghost",
                  className:
                    "text-zinc-300 hover:text-white hover:bg-white/10 rounded-2xl h-11 px-5",
                })}
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className={buttonVariants({
                  className:
                    "rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium h-11 px-6",
                })}
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-2xl border border-white/20 bg-white/5 text-white hover:bg-white/10 size-10"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-80 border-l border-white/15 bg-[#121216] text-white p-6 shadow-2xl backdrop-blur-3xl"
        >
          <SheetTitle className="px-2 pt-2 font-heading text-2xl font-bold text-white tracking-tight">
            Wed<span className="text-accent">Plan</span>
          </SheetTitle>
          <nav className="flex flex-col gap-2 mt-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-white/10 text-accent font-semibold"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-4 h-[1px] bg-white/10" />

            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/profile"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  Profile Settings
                </Link>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="rounded-2xl px-4 py-3 text-left text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors mt-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href="/sign-in"
                  onClick={() => setOpen(false)}
                  className="w-full text-center rounded-2xl border border-white/20 bg-white/5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setOpen(false)}
                  className="w-full text-center rounded-2xl bg-white/10 border border-white/20 py-3 text-sm font-medium text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all shadow-xl"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
