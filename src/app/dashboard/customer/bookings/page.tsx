"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PageLoader from "@/components/shared/PageLoader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import type { Booking } from "@/types";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [toCancel, setToCancel] = useState<Booking | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch<{ bookings: Booking[] }>("/api/bookings")
      .then((d) => setBookings(d.bookings))
      .catch((e: Error) => {
        toast.error(e.message);
        setBookings([]);
      });
  }, []);

  async function confirmCancel() {
    if (!toCancel) return;
    setBusy(true);
    try {
      await apiFetch(`/api/bookings/${toCancel._id}/cancel`, {
        method: "PATCH",
      });
      setBookings((prev) =>
        prev!.map((b) =>
          b._id === toCancel._id ? { ...b, status: "cancelled" } : b,
        ),
      );
      toast.success("Booking cancelled");
      setToCancel(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to cancel");
    } finally {
      setBusy(false);
    }
  }

  if (!bookings) return <PageLoader label="Loading your bookings..." />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          My <span className="text-accent">Bookings</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Track and manage all your service booking requests and statuses.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          You have not made any booking requests yet.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="flex flex-col gap-5 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:flex-row sm:items-center backdrop-blur-2xl shadow-2xl transition-all duration-300 hover:border-accent/40"
            >
              {b.service?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={b.service.image}
                  alt={b.service.serviceName}
                  className="h-32 w-full rounded-2xl border border-white/15 object-cover sm:size-24 shadow-lg shrink-0"
                />
              )}
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-heading text-lg font-bold text-white tracking-tight truncate">
                    {b.service?.serviceName ?? "Service removed"}
                  </h2>
                  <StatusBadge status={b.status} />
                </div>
                <p className="text-sm text-zinc-300 font-light">
                  <span className="text-zinc-500 text-xs uppercase tracking-wider block mb-0.5">
                    Vendor
                  </span>
                  <span className="text-white font-medium">
                    {b.vendor?.businessName || b.vendor?.name || "Unknown"}
                  </span>
                </p>
                <p className="text-sm text-zinc-400 font-light">
                  Event:{" "}
                  <span className="text-white font-medium">
                    {formatDate(b.eventDate)}
                  </span>{" "}
                  · {b.eventLocation}
                </p>
                <p className="text-xs text-zinc-500 font-light">
                  Requested on {formatDate(b.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2 sm:pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelected(b)}
                  className="rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all h-10 px-5 font-medium"
                >
                  Details
                </Button>
                {b.status === "pending" && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setToCancel(b)}
                    className="rounded-xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all h-10 px-5 font-medium"
                  >
                    Cancel
                  </Button>
                )}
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
          <DialogHeader className="space-y-2 border-b border-white/10 pb-4">
            <DialogTitle className="font-heading text-xl font-bold text-white">
              {selected?.service?.serviceName ?? "Booking details"}
            </DialogTitle>
            <DialogDescription className="text-zinc-400 font-light text-sm">
              {selected?.service &&
                `${selected.service.category} · ${formatPrice(selected.service.price)}`}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <dl className="space-y-4 text-sm pt-2">
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Status
                </dt>
                <dd>
                  <StatusBadge status={selected.status} />
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Vendor
                </dt>
                <dd className="text-white font-medium">
                  {selected.vendor?.businessName || selected.vendor?.name}
                  {selected.vendor?.email && (
                    <span className="text-zinc-400 font-light">
                      {" "}
                      ({selected.vendor.email})
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Event date
                </dt>
                <dd className="text-white font-medium">
                  {formatDate(selected.eventDate)}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Event location
                </dt>
                <dd className="text-white font-medium">
                  {selected.eventLocation}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Your message
                </dt>
                <dd className="whitespace-pre-line text-zinc-300 font-light bg-white/5 border border-white/10 p-3 rounded-xl">
                  {selected.message || "No message"}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Requested on
                </dt>
                <dd className="text-zinc-400 font-light text-xs">
                  {formatDate(selected.createdAt)}
                </dd>
              </div>
            </dl>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(toCancel)}
        onOpenChange={(o) => !o && setToCancel(null)}
        title="Cancel this booking request?"
        description="The vendor will no longer see this request as pending."
        confirmLabel="Yes, cancel"
        loading={busy}
        onConfirm={confirmCancel}
      />
    </div>
  );
}
