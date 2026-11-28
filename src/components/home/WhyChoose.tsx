"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  Search,
  ShieldCheck,
  Tag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const reasons: {
  title: string;
  text: string;
  icon: LucideIcon;
  badge: string;
}[] = [
  {
    title: "Reviewed Vendors",
    text: "Every service is rigorously reviewed by our admin team before it goes live.",
    icon: ShieldCheck,
    badge: "01",
  },
  {
    title: "Easy Discovery",
    text: "Search, filter by category and location, and sort by price in seconds.",
    icon: Search,
    badge: "02",
  },
  {
    title: "Simple Booking",
    text: "Send a booking request with your date and venue and track its status.",
    icon: CalendarCheck,
    badge: "03",
  },
  {
    title: "Clear Pricing",
    text: "See prices upfront so you can plan your luxury budget with complete confidence.",
    icon: Tag,
    badge: "04",
  },
];

export default function WhyChoose() {
  // Double the array to create a seamless infinite loop effect
  const duplicatedReasons = [...reasons, ...reasons];

  return (
    <section className="relative bg-[#09090b] py-28 overflow-hidden border-t border-white/10">
      {/* Ambient Luxury Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 mb-16">
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-accent text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg"
          >
            <Sparkles className="size-4 animate-pulse" />
            <span>The WedPlan Advantage</span>
          </motion.div>

          <div className="space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Why Choose <span className="text-accent">WedPlan?</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto">
              Planning a wedding is stressful enough. We make finding the right
              vendors effortless and exquisite.
            </p>
          </div>
        </div>
      </div>

      {/* Infinite Auto-Scrolling Marquee Container */}
      <div className="relative w-full overflow-hidden flex">
        {/* Gradient Fades on Left & Right for Smooth Edge Masking */}
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 py-4 px-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
          style={{ width: "max-content" }}
        >
          {duplicatedReasons.map((r, i) => (
            <div
              key={`${r.title}-${i}`}
              className="w-[320px] sm:w-[360px] flex-shrink-0"
            >
              <div className="group relative h-full rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent p-8 text-left transition-all duration-500 hover:border-accent shadow-2xl backdrop-blur-xl flex flex-col justify-between overflow-hidden">
                {/* Top Glowing Line on Hover */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="space-y-6">
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110 shadow-xl backdrop-blur-md">
                      <r.icon className="size-7" />
                    </span>
                    <span className="font-heading text-2xl font-bold text-white/20 group-hover:text-accent/60 transition-colors">
                      {r.badge}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold text-white group-hover:text-accent transition-colors">
                      {r.title}
                    </h3>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">
                      {r.text}
                    </p>
                  </div>
                </div>

                {/* Bottom link indicator */}
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 group-hover:text-accent transition-colors">
                  <span>Verified Feature</span>
                  <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
