"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PageLoader from "@/components/shared/PageLoader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { AppUser } from "@/types";

export default function ManageUsersPage() {
  const [users, setUsers] = useState<AppUser[] | null>(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [selected, setSelected] = useState<AppUser | null>(null);
  const [toBlock, setToBlock] = useState<AppUser | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (role) params.set("role", role);
        const d = await apiFetch<{ users: AppUser[] }>(
          `/api/admin/users?${params.toString()}`,
        );
        setUsers(d.users);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Failed to load users");
        setUsers([]);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [search, role]);

  async function setBlocked(u: AppUser, isBlocked: boolean) {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/users/${u._id}/block`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked }),
      });
      setUsers((prev) =>
        prev!.map((x) => (x._id === u._id ? { ...x, isBlocked } : x)),
      );
      toast.success(isBlocked ? "User blocked" : "User unblocked");
      setToBlock(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Manage <span className="text-accent">Users</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Search, filter, view details, and manage platform users and statuses.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="h-12 rounded-2xl border border-white/20 bg-[#121216] px-4 text-sm text-white focus:outline-none focus:border-accent"
        >
          <option value="" className="bg-[#121216]">
            All roles
          </option>
          <option value="customer" className="bg-[#121216]">
            Customers
          </option>
          <option value="vendor" className="bg-[#121216]">
            Vendors
          </option>
          <option value="admin" className="bg-[#121216]">
            Admins
          </option>
        </select>
      </div>

      {!users ? (
        <PageLoader label="Loading users..." />
      ) : users.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          No users found.
        </div>
      ) : (
        <div className="space-y-4">
          {users.map((u) => (
            <div
              key={u._id}
              className="flex flex-col gap-5 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:flex-row sm:items-center backdrop-blur-2xl shadow-2xl transition-all duration-300 hover:border-accent/40"
            >
              <Avatar className="size-14 border border-white/20 shadow-lg">
                <AvatarImage src={u.image ?? undefined} alt={u.name} />
                <AvatarFallback className="bg-white/10 text-white font-bold">
                  {u.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-heading text-lg font-bold text-white tracking-tight truncate">
                    {u.name}
                  </p>
                  <Badge className="rounded-xl bg-accent/10 border border-accent/30 text-accent px-3 py-0.5 text-xs font-medium capitalize">
                    {u.role}
                  </Badge>
                  {u.isBlocked && (
                    <Badge className="rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-0.5 text-xs font-medium">
                      Blocked
                    </Badge>
                  )}
                </div>
                <p className="truncate text-sm text-zinc-400 font-light">
                  {u.email}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 sm:pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelected(u)}
                  className="rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all h-10 px-5 font-medium"
                >
                  Details
                </Button>
                {u.role !== "admin" &&
                  (u.isBlocked ? (
                    <Button
                      size="sm"
                      disabled={busy}
                      onClick={() => setBlocked(u, false)}
                      className="rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300 transition-all h-10 px-5 font-medium"
                    >
                      Unblock
                    </Button>
                  ) : (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setToBlock(u)}
                      className="rounded-xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all h-10 px-5 font-medium"
                    >
                      Block
                    </Button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(o) => !o && setSelected(null)}
      >
        <DialogContent className="rounded-3xl border border-white/15 bg-[#121216] text-white p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
          <DialogHeader className="border-b border-white/10 pb-4">
            <DialogTitle className="font-heading text-xl font-bold text-white">
              User Details
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <dl className="space-y-4 text-sm pt-2">
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Name
                </dt>
                <dd className="text-white font-medium">{selected.name}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Email
                </dt>
                <dd className="text-white font-medium">{selected.email}</dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Role
                </dt>
                <dd className="capitalize text-accent font-medium">
                  {selected.role}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Status
                </dt>
                <dd
                  className={
                    selected.isBlocked
                      ? "text-red-400 font-medium"
                      : "text-emerald-400 font-medium"
                  }
                >
                  {selected.isBlocked ? "Blocked" : "Active"}
                </dd>
              </div>
              {selected.role === "vendor" && (
                <>
                  <div>
                    <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                      Business name
                    </dt>
                    <dd className="text-white font-medium">
                      {selected.businessName || "Not set"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                      Subscription plan
                    </dt>
                    <dd className="capitalize text-white font-medium">
                      {selected.subscriptionPlan || "free"}
                    </dd>
                  </div>
                  {selected.subscriptionExpiresAt && (
                    <div>
                      <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                        Plan expires
                      </dt>
                      <dd className="text-white font-medium">
                        {formatDate(selected.subscriptionExpiresAt)}
                      </dd>
                    </div>
                  )}
                </>
              )}
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Joined
                </dt>
                <dd className="text-zinc-400 font-light">
                  {formatDate(selected.createdAt)}
                </dd>
              </div>
            </dl>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(toBlock)}
        onOpenChange={(o) => !o && setToBlock(null)}
        title={`Block ${toBlock?.name ?? "this user"}?`}
        description="Blocked users cannot access protected features such as dashboards, bookings and service management."
        confirmLabel="Block user"
        loading={busy}
        onConfirm={() => toBlock && setBlocked(toBlock, true)}
      />
    </div>
  );
}
