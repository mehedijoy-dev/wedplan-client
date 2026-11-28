"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Loader2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

type State = "checking" | "active" | "pending";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/sign-in");
      return;
    }

    // Frontend redirect ke bishwash kora hocche na.
    // Premium webhook er por server e activate hoy, tai ekhane sudhu poll kori.
    let stop = false;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;

    const check = async () => {
      try {
        const d = await apiFetch<{ user: { isPremium: boolean } }>("/api/me");
        if (d.user.isPremium) {
          if (!stop) setState("active");
          return;
        }
      } catch {
        /* retry */
      }
      tries += 1;
      if (stop) return;
      if (tries >= 10) setState("pending");
      else timer = setTimeout(check, 2000);
    };
    check();

    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [isPending, session, router]);

  return (
    <main className="flex min-h-[80vh] flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center bg-[#09090b] text-white">
      {/* Ambient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-lg space-y-6 rounded-3xl border border-white/15 bg-[#121216] p-8 sm:p-12 backdrop-blur-2xl shadow-2xl flex flex-col items-center">
        {state === "checking" && (
          <>
            <Loader2 className="size-14 animate-spin text-accent" />
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
              Confirming your <span className="text-accent">payment...</span>
            </h1>
            <p className="max-w-md text-zinc-300 font-light text-sm leading-relaxed">
              We are waiting for Stripe to confirm your payment. This usually
              takes a few seconds.
            </p>
          </>
        )}
        {state === "active" && (
          <>
            <CheckCircle2 className="size-16 text-emerald-400 animate-bounce" />
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
              Payment <span className="text-emerald-400">successful!</span>
            </h1>
            <p className="max-w-md text-zinc-300 font-light text-sm leading-relaxed">
              Your Premium subscription is now active. You can publish unlimited
              services.
            </p>
          </>
        )}
        {state === "pending" && (
          <>
            <Clock className="size-16 text-amber-400" />
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
              Payment is being <span className="text-amber-400">processed</span>
            </h1>
            <p className="max-w-md text-zinc-300 font-light text-sm leading-relaxed">
              Your payment has not been confirmed yet. Premium will activate
              automatically once Stripe confirms it. Please check your
              subscription page in a minute.
            </p>
          </>
        )}

        <div className="pt-4 w-full">
          <Link
            href="/dashboard/vendor/subscription"
            className={buttonVariants({
              className:
                "w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base",
            })}
          >
            Go to Subscription
          </Link>
        </div>
      </div>
    </main>
  );
}
