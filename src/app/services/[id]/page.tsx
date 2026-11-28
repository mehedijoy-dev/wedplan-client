"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Crown, MapPin } from "lucide-react";
import { toast } from "sonner";

import BookingDialog from "@/components/services/BookingDialog";
import PageLoader from "@/components/shared/PageLoader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";
import { API_URL } from "@/lib/config";

export default function ServiceDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const signedIn = Boolean(session);

  const [service, setService] = useState<Service | null>(null);
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!signedIn) {
      toast.error("Please sign in to view service details");
      router.replace(`/sign-in?redirect=/services/${id}`);
      return;
    }
    fetch(`${API_URL}/api/services/${id}`)
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.message || "Failed to load service");
        setService(json.service);
      })
      .catch((e: Error) => setError(e.message));
  }, [isPending, signedIn, id, router]);

  if (isPending || !signedIn) return <PageLoader />;

  if (error) {
    return (
      <main className="flex min-h-[70vh] flex-1 flex-col items-center justify-center gap-4 p-8 text-center bg-[#09090b] text-white">
        <h1 className="font-heading text-3xl font-bold text-white">
          Service not found
        </h1>
        <p className="text-zinc-400 font-light">{error}</p>
        <Link
          href="/services"
          className={buttonVariants({
            className:
              "rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium",
          })}
        >
          Back to Browse Services
        </Link>
      </main>
    );
  }

  if (!service) return <PageLoader label="Loading service..." />;

  const role = session?.user.role as string | undefined;
  const isOwner = session?.user.id === service.vendorId;
  const vendorName =
    service.vendor?.businessName || service.vendor?.name || "Vendor";

  return (
    <main className="min-h-screen bg-[#09090b] text-white mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6">
      <Link
        href="/services"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-accent transition-colors font-light"
      >
        <ArrowLeft className="size-4" /> Back to services
      </Link>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Gallery */}
        <div className="space-y-4 lg:col-span-3">
          <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 bg-[#121216] shadow-2xl backdrop-blur-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.images[active]}
              alt={service.serviceName}
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          {service.images.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {service.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActive(i)}
                  className={cn(
                    "size-20 overflow-hidden rounded-2xl border-2 transition-all duration-300 shadow-lg",
                    i === active
                      ? "border-accent scale-105"
                      : "border-white/15 opacity-60 hover:opacity-100",
                  )}
                  aria-label={`Show image ${i + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6 lg:col-span-2 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <Badge className="rounded-xl bg-white/10 border border-white/20 text-accent font-medium px-3 py-1">
              {service.category}
            </Badge>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold leading-tight text-white">
              {service.serviceName}
            </h1>
            <p className="text-3xl font-bold font-heading text-accent">
              {formatPrice(service.price)}
            </p>
            <p className="flex items-center gap-2 text-zinc-300 font-light text-sm">
              <MapPin className="size-4 text-accent shrink-0" />{" "}
              {service.location}
            </p>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 shadow-inner">
              <Avatar className="border border-white/20">
                <AvatarImage
                  src={service.vendor?.image ?? undefined}
                  alt={vendorName}
                />
                <AvatarFallback className="bg-white/10 text-white font-medium">
                  {vendorName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="flex items-center gap-1.5 font-medium text-white">
                  {vendorName}
                  {service.vendor?.isPremium && (
                    <Crown
                      className="size-4 text-accent"
                      aria-label="Premium vendor"
                    />
                  )}
                </p>
                <p className="text-xs text-zinc-400 font-light">
                  Service provider
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            {role === "vendor" ? (
              <p className="rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-zinc-300 font-light">
                {isOwner
                  ? "This is your own service. You cannot book it."
                  : "Vendor accounts cannot submit booking requests. Please use a customer account."}
              </p>
            ) : role === "admin" ? (
              <p className="rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-zinc-300 font-light">
                Admin accounts cannot submit booking requests.
              </p>
            ) : (
              <Button
                size="lg"
                className="w-full h-12 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base"
                onClick={() => setBookOpen(true)}
              >
                Request Booking
              </Button>
            )}
          </div>
        </div>
      </div>

      <section className="mt-16 space-y-4 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
        <h2 className="font-heading text-2xl font-bold text-white tracking-tight">
          About this service
        </h2>
        <p className="whitespace-pre-line leading-relaxed text-zinc-300 font-light text-base">
          {service.description}
        </p>
      </section>

      <BookingDialog
        serviceId={service._id}
        serviceName={service.serviceName}
        open={bookOpen}
        onOpenChange={setBookOpen}
      />
    </main>
  );
}
