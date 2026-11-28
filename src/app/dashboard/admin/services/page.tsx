"use client";

import { useEffect, useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PageLoader from "@/components/shared/PageLoader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";
import type { Service } from "@/types";

type Status = "pending" | "approved" | "rejected";

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [toDelete, setToDelete] = useState<Service | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (status) params.set("status", status);
        const d = await apiFetch<{ services: Service[] }>(
          `/api/admin/services?${params.toString()}`,
        );
        setServices(d.services);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Failed to load services");
        setServices([]);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [search, status]);

  async function setServiceStatus(s: Service, next: Status) {
    try {
      await apiFetch(`/api/admin/services/${s._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      setServices((prev) =>
        prev!.map((x) => (x._id === s._id ? { ...x, status: next } : x)),
      );
      toast.success(`Service ${next}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update status");
    }
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setBusy(true);
    try {
      await apiFetch(`/api/admin/services/${toDelete._id}`, {
        method: "DELETE",
      });
      setServices((prev) => prev!.filter((x) => x._id !== toDelete._id));
      toast.success("Service deleted");
      setToDelete(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to delete");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Manage <span className="text-accent">Services</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Review, approve, reject, and moderate all vendor service listings.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          placeholder="Search by service name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-12 rounded-2xl border border-white/20 bg-[#121216] px-4 text-sm text-white focus:outline-none focus:border-accent"
        >
          <option value="" className="bg-[#121216]">
            All statuses
          </option>
          <option value="pending" className="bg-[#121216]">
            Pending
          </option>
          <option value="approved" className="bg-[#121216]">
            Approved
          </option>
          <option value="rejected" className="bg-[#121216]">
            Rejected
          </option>
        </select>
      </div>

      {!services ? (
        <PageLoader label="Loading services..." />
      ) : services.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          No services found.
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((s) => (
            <div
              key={s._id}
              className="flex flex-col gap-5 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:flex-row sm:items-center backdrop-blur-2xl shadow-2xl transition-all duration-300 hover:border-accent/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.images[0]}
                alt={s.serviceName}
                className="h-32 w-full rounded-2xl border border-white/15 object-cover sm:size-24 shadow-lg shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-heading text-lg font-bold text-white tracking-tight truncate">
                    {s.serviceName}
                  </h2>
                  <StatusBadge status={s.status} />
                </div>
                <p className="text-sm text-zinc-300 font-light">
                  {s.category} · {s.location} ·{" "}
                  <span className="text-accent font-heading font-bold">
                    ৳{s.price.toLocaleString()}
                  </span>
                </p>
                <p className="text-xs text-zinc-400 font-light">
                  Vendor:{" "}
                  <span className="text-white font-medium">
                    {s.vendor?.businessName || s.vendor?.name || "Unknown"}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 sm:pt-0">
                {s.status !== "approved" && (
                  <Button
                    size="sm"
                    onClick={() => setServiceStatus(s, "approved")}
                    className="rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300 transition-all h-10 px-4 font-medium flex items-center gap-2"
                  >
                    <Check className="size-3.5" /> Approve
                  </Button>
                )}
                {s.status !== "rejected" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setServiceStatus(s, "rejected")}
                    className="rounded-xl border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300 transition-all h-10 px-4 font-medium flex items-center gap-2"
                  >
                    <X className="size-3.5" /> Reject
                  </Button>
                )}
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setToDelete(s)}
                  className="rounded-xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all h-10 px-4 font-medium flex items-center gap-2"
                >
                  <Trash2 className="size-3.5" /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this service?"
        description={`"${toDelete?.serviceName ?? ""}" will be permanently removed from the platform.`}
        confirmLabel="Delete"
        loading={busy}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
