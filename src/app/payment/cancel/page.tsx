import Link from "next/link";
import { XCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-[80vh] flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center bg-[#09090b] text-white">
      {/* Ambient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-lg space-y-6 rounded-3xl border border-white/15 bg-[#121216] p-8 sm:p-12 backdrop-blur-2xl shadow-2xl flex flex-col items-center">
        <XCircle className="size-16 text-red-400" />

        <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
          Payment <span className="text-red-400">cancelled</span>
        </h1>

        <p className="max-w-md text-zinc-300 font-light text-sm leading-relaxed">
          No payment was made and your plan has not changed. You can upgrade any
          time.
        </p>

        <div className="pt-4 w-full">
          <Link
            href="/dashboard/vendor/subscription"
            className={buttonVariants({
              className:
                "w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base",
            })}
          >
            Back to Subscription
          </Link>
        </div>
      </div>
    </main>
  );
}
