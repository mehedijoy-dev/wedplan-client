"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageLoader from "@/components/shared/PageLoader";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiFetch } from "@/lib/api";

type Props = {
  title: string;
  endpoint: string;
  cards: { key: string; label: string }[];
};

export default function StatsOverview({ title, endpoint, cards }: Props) {
  const [data, setData] = useState<Record<string, string | number> | null>(
    null,
  );

  useEffect(() => {
    apiFetch<Record<string, string | number>>(endpoint)
      .then(setData)
      .catch((e: Error) => {
        toast.error(e.message);
        setData({});
      });
  }, [endpoint]);

  if (!data) return <PageLoader label="Loading dashboard..." />;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Card
            key={c.key}
            className="rounded-3xl border border-white/15 bg-[#121216] p-2 backdrop-blur-2xl shadow-2xl transition-all duration-300 hover:border-accent/40"
          >
            <CardHeader className="space-y-2">
              <CardDescription className="text-zinc-400 text-sm font-light tracking-wide uppercase">
                {c.label}
              </CardDescription>
              <CardTitle className="text-3xl sm:text-4xl font-bold font-heading text-white capitalize">
                {data[c.key] ?? 0}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
