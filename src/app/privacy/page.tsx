import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main className="min-h-[80vh] bg-[#09090b] text-white mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-16 sm:px-6">
      {/* Header */}
      <div className="space-y-3 border-b border-white/10 pb-6">
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Privacy <span className="text-accent">Policy</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light">
          Last updated: November 2026
        </p>
      </div>

      <div className="space-y-8 text-zinc-300 font-light leading-relaxed">
        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Information we collect
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            When you create a WedPlan account we collect your name, email
            address, password (stored securely hashed) and an optional profile
            image. If you sign in with Google, we receive your name, email
            address and profile picture from your Google account. We do not
            access any other Google data.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            How we use it
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            We use your information to create and secure your account, show your
            profile to the vendors and customers you interact with, process
            booking requests and manage vendor subscriptions.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Payments
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            Vendor subscription payments are processed by Stripe. WedPlan does
            not store your card details.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Sharing
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            We do not sell your personal information. Booking details are shared
            only between the customer and the vendor involved in that booking.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
            Contact
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            For any privacy question, contact us at{" "}
            <a
              href="mailto:hello@wedplan.com"
              className="text-accent hover:underline font-medium"
            >
              hello@wedplan.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
