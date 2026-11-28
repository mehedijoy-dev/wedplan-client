"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  Flower2,
  Landmark,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import FadeIn from "@/components/home/FadeIn";

const items: {
  name: string;
  icon: LucideIcon;
  blurb: string;
  bgImage: string;
}[] = [
  {
    name: "Photography & Videography",
    icon: Camera,
    blurb: "Capture every timeless moment",
    bgImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Wedding Venues",
    icon: Landmark,
    blurb: "Find majestic settings & halls",
    bgImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200",
  },
  {
    name: "Decoration & Florist",
    icon: Flower2,
    blurb: "Bespoke floral & aesthetic styling",
    bgImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Catering Services",
    icon: UtensilsCrossed,
    blurb: "Exquisite culinary menus & feasts",
    bgImage:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Makeup & Styling",
    icon: Sparkles,
    blurb: "Look radiant on your big day",
    bgImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Wedding Fashion",
    icon: Shirt,
    blurb: "Couture outfits & traditional wear",
    bgImage:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Categories() {
  return (
    <section className="relative bg-[#09090b] py-28 overflow-hidden border-t border-white/10">
      {/* Ambient Luxury Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Section Heading with Luxury Badge */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-accent text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg"
          >
            <Sparkles className="size-4 animate-pulse" />
            <span>Curated Collections</span>
          </motion.div>

          <div className="space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Explore by <span className="text-accent">Category</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto">
              Everything you need for your luxury wedding, meticulously
              organized by service type.
            </p>
          </div>
        </div>

        {/* Categories Rich Image Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.05}>
              <Link
                href={`/services?category=${encodeURIComponent(c.name)}`}
                className="group relative flex flex-col justify-end h-80 rounded-3xl overflow-hidden border border-white/25 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-accent"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={c.bgImage}
                    alt={c.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Dark Gradient Overlay for readability */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/50 to-black/20" />

                {/* Content inside Card */}
                <div className="p-6 sm:p-8 relative z-20 flex flex-col justify-end h-full">
                  {/* Glowing Icon Container */}
                  <div className="mb-auto">
                    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/20 border border-white/30 text-white backdrop-blur-xl transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110 shadow-xl">
                      <c.icon className="size-7" />
                    </span>
                  </div>

                  {/* Text & Arrow */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                        {c.name}
                      </h3>
                      <div className="size-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center text-white backdrop-blur-md opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-3 transition-all duration-300">
                        <ArrowRight className="size-4 text-accent" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-200 font-light line-clamp-2">
                      {c.blurb}
                    </p>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
