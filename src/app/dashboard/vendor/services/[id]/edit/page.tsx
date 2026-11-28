"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ServiceForm from "@/components/dashboard/ServiceForm";
import PageLoader from "@/components/shared/PageLoader";
import { apiFetch } from "@/lib/api";
import type { Service } from "@/types";

export default function EditServicePage() {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch<{ service: Service }>(`/api/vendor/services/${id}`)
      .then((d) => setService(d.service))
      .catch((e: Error) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-8 text-center">
        <div className="rounded-3xl border border-red-500/30 bg-[#121216] p-8 shadow-2xl backdrop-blur-2xl">
          <p className="text-red-400 font-light text-base">{error}</p>
        </div>
      </div>
    );
  }

  if (!service) return <PageLoader label="Loading service..." />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Edit <span className="text-accent">Service</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Update your service details and listing information.
        </p>
      </div>
      <ServiceForm service={service} />
    </div>
  );
}
