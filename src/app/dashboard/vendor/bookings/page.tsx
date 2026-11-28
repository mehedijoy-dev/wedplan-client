"use client";

import { useEffect, useState } from "react";
import { Check, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

import PageLoader from "@/components/shared/PageLoader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Booking } from "@/types";

export default function VendorBookingsPage() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ bookings: Booking[] }>("/api/vendor/bookings")
      .then((d) => setBookings(d.bookings))
      .catch((e: Error) => {
        toast.error(e.message);
        setBookings([]);
      });
  }, []);

  async function updateStatus(b: Booking, status: "accepted" | "rejected") {
    setProcessing(b._id);
    try {
      await apiFetch(`/api/vendor/bookings/${b._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setBookings((prev) =>
        prev!.map((x) => (x._id === b._id ? { ...x, status } : x)),
      );
      toast.success(`Booking ${status}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update booking");
    } finally {
      setProcessing(null);
    }
  }

  if (!bookings) return <PageLoader label="Loading booking requests..." />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Booking <span className="text-accent">Requests</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Manage incoming booking requests from customers for your services.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          No booking requests yet.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="space-y-4 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl transition-all duration-300 hover:border-accent/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-heading text-lg font-bold text-white tracking-tight">
                    {b.service?.serviceName ?? "Service removed"}
                  </h2>
                  <StatusBadge status={b.status} />
                </div>
                <p className="text-xs text-zinc-400 font-light">
                  Requested {formatDate(b.createdAt)}
                </p>
              </div>

              <div className="grid gap-3 text-sm text-zinc-300 font-light sm:grid-cols-2">
                <p>
                  <span className="text-zinc-500 uppercase tracking-wider text-xs block mb-0.5">
                    Customer
                  </span>
                  <span className="text-white font-medium">
                    {b.customer?.name}
                  </span>{" "}
                  ({b.customer?.email})
                </p>
                <p>
                  <span className="text-zinc-500 uppercase tracking-wider text-xs block mb-0.5">
                    Event date
                  </span>
                  <span className="text-white font-medium">
                    {formatDate(b.eventDate)}
                  </span>
                </p>
                <p className="sm:col-span-2">
                  <span className="text-zinc-500 uppercase tracking-wider text-xs block mb-0.5">
                    Event location
                  </span>
                  <span className="text-white font-medium">
                    {b.eventLocation}
                  </span>
                </p>
                <p className="whitespace-pre-line sm:col-span-2">
                  <span className="text-zinc-500 uppercase tracking-wider text-xs block mb-0.5">
                    Message
                  </span>
                  <span className="text-zinc-300">
                    {b.message || "No message"}
                  </span>
                </p>
              </div>

              {b.status === "pending" && (
                <div className="flex gap-3 pt-2">
                  <Button
                    size="sm"
                    disabled={processing === b._id}
                    onClick={() => updateStatus(b, "accepted")}
                    className="rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300 transition-all h-10 px-5 font-medium flex items-center gap-2"
                  >
                    {processing === b._id ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Check className="size-3.5" />
                    )}
                    Accept
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={processing === b._id}
                    onClick={() => updateStatus(b, "rejected")}
                    className="rounded-xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all h-10 px-5 font-medium flex items-center gap-2"
                  >
                    {processing === b._id ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <X className="size-3.5" />
                    )}
                    Reject
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
