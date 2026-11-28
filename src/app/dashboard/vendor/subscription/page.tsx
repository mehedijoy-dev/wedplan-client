"use client";

import { useEffect, useState } from "react";
import { Check, Crown, Loader2 } from "lucide-react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PageLoader from "@/components/shared/PageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";

type Me = { isPremium: boolean; subscriptionExpiresAt: string | null };

const freeFeatures = [
  "Maximum 3 active services",
  "Basic vendor dashboard",
  "Booking request management",
];
const premiumFeatures = [
  "Unlimited active services",
  "Premium Vendor badge",
  "All Free plan features",
];

export default function SubscriptionPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [busy, setBusy] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  useEffect(() => {
    apiFetch<{ user: Me }>("/api/me")
      .then((d) => setMe(d.user))
      .catch((e: Error) => toast.error(e.message));
  }, []);

  async function upgrade() {
    setBusy(true);
    try {
      const { url } = await apiFetch<{ url: string }>(
        "/api/payments/create-checkout-session",
        { method: "POST" },
      );
      window.location.href = url;
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not start checkout");
      setBusy(false);
    }
  }

  async function cancelSubscription() {
    setBusy(true);
    try {
      const d = await apiFetch<{ message: string }>(
        "/api/payments/cancel-subscription",
        { method: "POST" },
      );
      toast.success(d.message);
      setCancelOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not cancel");
    } finally {
      setBusy(false);
    }
  }

  if (!me) return <PageLoader label="Loading subscription..." />;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Subscription <span className="text-accent">Plans</span>
        </h1>
        {me.isPremium && (
          <Badge className="gap-1.5 rounded-xl bg-accent/10 border border-accent/30 text-accent px-3 py-1 font-medium">
            <Crown className="size-4 text-accent" /> Premium Vendor
          </Badge>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Free */}
        <div className="flex flex-col gap-6 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl justify-between">
          <div className="space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Free Plan
              </h2>
              <p className="text-4xl font-bold font-heading text-white mt-1">
                $0
              </p>
            </div>
            <ul className="space-y-3 text-sm text-zinc-300 font-light">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="flex size-6 items-center justify-center rounded-full bg-white/5 border border-white/10 text-accent">
                    <Check className="size-3.5" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Button
            variant="outline"
            disabled
            className="w-full h-12 rounded-2xl border-white/20 bg-white/5 text-zinc-400 font-medium cursor-not-allowed"
          >
            {me.isPremium ? "Free plan" : "Current plan"}
          </Button>
        </div>

        {/* Premium */}
        <div className="flex flex-col gap-6 rounded-3xl border-2 border-accent bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl justify-between relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute w-[250px] h-[250px] bg-accent/10 rounded-full blur-[80px] pointer-events-none -top-10 -right-10" />

          <div className="space-y-4 relative z-10">
            <div>
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-white">
                Premium Plan <Crown className="size-5 text-accent" />
              </h2>
              <p className="text-4xl font-bold font-heading text-white mt-1">
                $10
                <span className="text-base font-light text-zinc-400">
                  {" "}
                  / month
                </span>
              </p>
            </div>
            <ul className="space-y-3 text-sm text-zinc-300 font-light">
              {premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="flex size-6 items-center justify-center rounded-full bg-accent/20 border border-accent/40 text-accent">
                    <Check className="size-3.5" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 relative z-10">
            {me.isPremium ? (
              <div className="space-y-3">
                {me.subscriptionExpiresAt && (
                  <p className="text-xs text-zinc-400 font-light">
                    Active until{" "}
                    <span className="text-white font-medium">
                      {formatDate(me.subscriptionExpiresAt)}
                    </span>
                  </p>
                )}
                <Button
                  variant="outline"
                  onClick={() => setCancelOpen(true)}
                  className="w-full h-12 rounded-2xl border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all font-medium"
                >
                  Cancel Subscription
                </Button>
              </div>
            ) : (
              <Button
                onClick={upgrade}
                disabled={busy}
                className="w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base"
              >
                {busy && <Loader2 className="size-4 animate-spin mr-2" />}
                {busy ? "Redirecting to Stripe..." : "Upgrade to Premium"}
              </Button>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel your Premium subscription?"
        description="You will keep Premium benefits until the end of the current billing period."
        confirmLabel="Yes, cancel"
        loading={busy}
        onConfirm={cancelSubscription}
      />
    </div>
  );
}
