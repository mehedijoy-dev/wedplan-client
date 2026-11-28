"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PageLoader from "@/components/shared/PageLoader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { FREE_PLAN_LIMIT } from "@/lib/constants";
import type { Service } from "@/types";

export default function MyServicesPage() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [toDelete, setToDelete] = useState<Service | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch<{ services: Service[] }>("/api/vendor/services")
      .then((d) => setServices(d.services))
      .catch((e: Error) => {
        toast.error(e.message);
        setServices([]);
      });
  }, []);

  async function toggleAvailability(s: Service) {
    try {
      await apiFetch(`/api/vendor/services/${s._id}/availability`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !s.isActive }),
      });
      setServices((prev) =>
        prev!.map((x) =>
          x._id === s._id ? { ...x, isActive: !s.isActive } : x,
        ),
      );
      toast.success(s.isActive ? "Service paused" : "Service is now active");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update");
    }
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setBusy(true);
    try {
      await apiFetch(`/api/vendor/services/${toDelete._id}`, {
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

  if (!services) return <PageLoader label="Loading your services..." />;

  const activeCount = services.filter(
    (s) => s.isActive && s.status !== "rejected",
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
            My <span className="text-accent">Services</span>
          </h1>
          <p className="text-sm text-zinc-400 font-light mt-1">
            Active services:{" "}
            <span className="text-white font-medium">{activeCount}</span> (Free
            plan limit:{" "}
            <span className="text-white font-medium">{FREE_PLAN_LIMIT}</span>)
          </p>
        </div>
        <Link
          href="/dashboard/vendor/services/add"
          className={buttonVariants({
            className:
              "rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium px-6 h-12",
          })}
        >
          Add Service
        </Link>
      </div>

      {services.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          You have not added any services yet.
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
                  <h2 className="truncate font-heading text-lg font-bold text-white tracking-tight">
                    {s.serviceName}
                  </h2>
                  <StatusBadge status={s.status} />
                  {!s.isActive && (
                    <span className="text-xs text-zinc-500 font-light">
                      (Paused)
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-400 font-light">
                  {s.category} · {s.location}
                </p>
                <p className="text-base font-bold font-heading text-accent">
                  ৳{s.price.toLocaleString()}
                </p>
                {s.status === "rejected" && (
                  <p className="text-xs text-red-400 font-light">
                    Rejected by admin, not visible to customers.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 sm:pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleAvailability(s)}
                  className="rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all h-10 px-4"
                >
                  {s.isActive ? "Pause" : "Activate"}
                </Button>
                <Link
                  href={`/dashboard/vendor/services/${s._id}/edit`}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className:
                      "rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all h-10 px-4 flex items-center gap-2",
                  })}
                >
                  <Pencil className="size-3.5 text-accent" /> Edit
                </Link>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setToDelete(s)}
                  className="rounded-xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all h-10 px-4 flex items-center gap-2"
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
        description={`"${toDelete?.serviceName ?? ""}" will be permanently removed. This cannot be undone.`}
        confirmLabel="Delete"
        loading={busy}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
