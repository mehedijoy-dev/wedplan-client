import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <main className="min-h-[80vh] bg-[#09090b] text-white mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-16 sm:px-6">
      {/* Header */}
      <div className="space-y-3 border-b border-white/10 pb-6">
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Terms of <span className="text-accent">Service</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light">
          Last updated: November 2026
        </p>
      </div>

      <div className="space-y-8 text-zinc-300 font-light leading-relaxed">
        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Using WedPlan
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            WedPlan connects customers with wedding service vendors. By creating
            an account you agree to provide accurate information and to use the
            platform lawfully.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Bookings
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            A booking request is not a confirmed booking until the vendor
            accepts it. WedPlan is not responsible for services delivered by
            vendors.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Vendors
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            Vendors are responsible for the accuracy of their listings. Services
            are reviewed by an administrator and may be rejected or removed if
            they violate platform rules. Premium subscriptions are billed
            through Stripe.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Accounts
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            We may block accounts that misuse the platform.
          </p>
        </section>
      </div>
    </main>
  );
}
