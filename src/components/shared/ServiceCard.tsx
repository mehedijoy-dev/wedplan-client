import Link from "next/link";
import { Crown, MapPin } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

export default function ServiceCard({ service }: { service: Service }) {
  const vendorName =
    service.vendor?.businessName || service.vendor?.name || "Vendor";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121216] transition-all duration-500 hover:-translate-y-2 hover:border-accent shadow-2xl backdrop-blur-xl">
      <div className="aspect-[4/3] overflow-hidden bg-white/5 relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.images[0]}
          alt={service.serviceName}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay for image depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-60" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <Badge
          variant="secondary"
          className="w-fit bg-white/10 text-accent border border-white/20 backdrop-blur-md"
        >
          {service.category}
        </Badge>

        <h3 className="line-clamp-1 font-heading text-xl font-bold text-white group-hover:text-accent transition-colors">
          {service.serviceName}
        </h3>

        <div className="flex items-center justify-between text-sm">
          <span className="font-heading text-lg font-bold text-accent">
            {formatPrice(service.price)}
          </span>
          <span className="flex items-center gap-1.5 text-zinc-300 font-light text-xs">
            <MapPin className="size-3.5 text-accent" /> {service.location}
          </span>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-sm mt-auto">
          <Avatar className="size-7 border border-white/20">
            <AvatarImage
              src={service.vendor?.image ?? undefined}
              alt={vendorName}
            />
            <AvatarFallback className="text-xs bg-white/10 text-white">
              {vendorName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="truncate text-zinc-300 font-light text-xs">
            {vendorName}
          </span>
          {service.vendor?.isPremium && (
            <Crown
              className="size-3.5 shrink-0 text-accent"
              aria-label="Premium vendor"
            />
          )}
        </div>

        <Link
          href={`/services/${service._id}`}
          className={buttonVariants({
            className:
              "w-full rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium mt-2",
          })}
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
