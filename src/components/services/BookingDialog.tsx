"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiFetch } from "@/lib/api";

type Props = {
  serviceId: string;
  serviceName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function BookingDialog({
  serviceId,
  serviceName,
  open,
  onOpenChange,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const eventDate = String(form.get("eventDate") ?? "");
    const eventLocation = String(form.get("eventLocation") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!eventDate) return toast.error("Please choose an event date");
    if (eventDate < today)
      return toast.error("Event date cannot be in the past");
    if (!eventLocation) return toast.error("Event location is required");

    setLoading(true);
    try {
      await apiFetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ serviceId, eventDate, eventLocation, message }),
      });
      toast.success("Booking request sent to the vendor!");
      onOpenChange(false);
      router.push("/dashboard/customer/bookings");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to send request",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border border-white/15 bg-[#121216] text-white backdrop-blur-2xl shadow-2xl rounded-3xl sm:max-w-lg">
        <DialogHeader className="space-y-2">
          <DialogTitle className="font-heading text-2xl font-bold text-white tracking-tight">
            Request Booking
          </DialogTitle>
          <DialogDescription className="text-zinc-300 font-light text-sm">
            {serviceName}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          <div className="space-y-2">
            <Label
              htmlFor="eventDate"
              className="text-zinc-200 text-xs uppercase tracking-wider font-medium"
            >
              Event Date
            </Label>
            <Input
              id="eventDate"
              name="eventDate"
              type="date"
              min={today}
              className="bg-white/5 border-white/20 text-white rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="eventLocation"
              className="text-zinc-200 text-xs uppercase tracking-wider font-medium"
            >
              Event Location
            </Label>
            <Input
              id="eventLocation"
              name="eventLocation"
              placeholder="e.g. Hotel Sonargaon, Dhaka"
              className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="message"
              className="text-zinc-200 text-xs uppercase tracking-wider font-medium"
            >
              Additional Message
            </Label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell the vendor about your event..."
              className="w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all duration-300"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base mt-4"
            disabled={loading}
          >
            {loading && <Loader2 className="size-4 animate-spin mr-2" />}
            {loading ? "Sending..." : "Send Booking Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
