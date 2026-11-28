"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

import FadeIn from "@/components/home/FadeIn";
import PageLoader from "@/components/shared/PageLoader";
import ServiceCard from "@/components/shared/ServiceCard";
import { buttonVariants } from "@/components/ui/button";
import type { Service } from "@/types";
import { API_URL } from "@/lib/config";

export default function FeaturedServices() {
  const [services, setServices] = useState<Service[] | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/api/services?limit=6&sort=newest`)
      .then((r) => r.json())
      .then((d) => setServices(d.services ?? []))
      .catch(() => setServices([]));
  }, []);

  return (
    <section className="relative bg-[#09090b] py-28 overflow-hidden border-t border-white/10">
      {/* Background Subtle Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Section Header with Luxury Badge */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-accent text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg"
          >
            <Sparkles className="size-4 animate-pulse" />
            <span>Curated Excellence</span>
          </motion.div>

          <div className="space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Featured Wedding <span className="text-accent">Services</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto">
              Hand-picked services from trusted vendors, ready to elevate your
              celebration.
            </p>
          </div>
        </div>

        {!services ? (
          <PageLoader label="Loading services..." />
        ) : services.length === 0 ? (
          <div className="rounded-3xl border border-white/20 bg-[#121216] p-12 text-center text-zinc-400 shadow-xl backdrop-blur-xl">
            No services published yet. Please check back soon.
          </div>
        ) : (
          <>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <FadeIn key={s._id} delay={i * 0.05}>
                  <div className="group relative rounded-3xl transition-all duration-300 hover:-translate-y-1">
                    <ServiceCard service={s} />
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* View All Services Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-16 text-center"
            >
              <Link
                href="/services"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-14 px-8 rounded-full border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl group text-base font-medium",
                })}
              >
                <span>View All Services</span>
                <ArrowRight className="size-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
