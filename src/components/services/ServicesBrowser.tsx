"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import PageLoader from "@/components/shared/PageLoader";
import ServiceCard from "@/components/shared/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/lib/constants";
import type { Service } from "@/types";
import { API_URL } from "@/lib/config";

type Result = { services: Service[]; total: number; limit: number };

const selectClass =
  "h-12 w-full rounded-2xl border border-white/20 bg-white/5 px-4 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all duration-300 [&>option]:bg-[#121216] [&>option]:text-white";

export default function ServicesBrowser() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const q = new URLSearchParams({ sort, page: String(page), limit: "9" });
        if (search) q.set("search", search);
        if (category !== "all") q.set("category", category);
        if (location) q.set("location", location);

        const res = await fetch(`${API_URL}/api/services?${q.toString()}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load services");
        if (!cancelled) setData(json);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load services");
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [search, category, location, sort, page]);

  const totalPages = data ? Math.max(Math.ceil(data.total / data.limit), 1) : 1;

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="space-y-3 text-center">
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Browse Wedding <span className="text-accent">Services</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto">
          Find photographers, venues, decorators and more for your big day.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="grid gap-4 rounded-3xl border border-white/15 bg-[#121216] p-6 sm:grid-cols-2 lg:grid-cols-4 backdrop-blur-2xl shadow-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-11 bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
          />
        </div>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <Input
          placeholder="Location (e.g. Dhaka)"
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            setPage(1);
          }}
          className="bg-white/5 border-white/20 text-white placeholder:text-zinc-500 rounded-2xl h-12 focus-visible:ring-accent"
        />

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <PageLoader label="Loading services..." />
      ) : error ? (
        <div className="rounded-3xl border border-dashed border-red-500/30 bg-red-500/5 p-12 text-center text-red-400 backdrop-blur-xl">
          {error}
        </div>
      ) : !data || data.services.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 backdrop-blur-xl">
          No services match your search. Try changing the filters.
        </div>
      ) : (
        <>
          <p className="text-sm text-zinc-400 font-light">
            {data.total} service{data.total === 1 ? "" : "s"} found
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Previous
              </Button>
              <span className="text-sm text-zinc-300 font-light">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
