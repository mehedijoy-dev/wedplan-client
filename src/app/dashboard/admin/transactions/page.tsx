"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageLoader from "@/components/shared/PageLoader";
import StatusBadge from "@/components/shared/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Transaction } from "@/types";

export default function AdminTransactionsPage() {
  const [items, setItems] = useState<Transaction[] | null>(null);

  useEffect(() => {
    apiFetch<{ transactions: Transaction[] }>("/api/admin/transactions")
      .then((d) => setItems(d.transactions))
      .catch((e: Error) => {
        toast.error(e.message);
        setItems([]);
      });
  }, []);

  if (!items) return <PageLoader label="Loading transactions..." />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Transactions <span className="text-accent">& Billing</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          Monitor all subscription payments and financial transactions on the
          platform.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#121216] p-12 text-center text-zinc-400 font-light shadow-2xl backdrop-blur-2xl">
          No transactions yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/15 bg-[#121216] shadow-2xl backdrop-blur-2xl">
          <table className="w-full min-w-[700px] text-left text-sm text-zinc-300">
            <thead className="border-b border-white/10 bg-white/5 text-zinc-400 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Vendor</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {items.map((t) => (
                <tr key={t._id} className="transition-colors hover:bg-white/5">
                  <td className="px-6 py-4">
                    <p className="font-heading font-bold text-white tracking-tight">
                      {t.vendor?.businessName || t.vendor?.name || "Unknown"}
                    </p>
                    <p className="text-xs text-zinc-400 font-light">
                      {t.vendor?.email}
                    </p>
                  </td>
                  <td className="px-6 py-4 capitalize text-white font-medium">
                    {t.plan}
                  </td>
                  <td className="px-6 py-4 text-accent font-heading font-bold">
                    {t.currency.toUpperCase()} {t.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-6 py-4 text-zinc-400 font-light text-xs">
                    {formatDate(t.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
