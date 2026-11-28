"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import FadeIn from "@/components/home/FadeIn";
import SectionHeading from "@/components/home/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Browse Collections",
    text: "Explore curated photographers, majestic venues, bespoke decorators, and caterers.",
  },
  {
    step: "02",
    title: "Request & Connect",
    text: "Pick your luxury event date and location to securely connect with verified vendors.",
  },
  {
    step: "03",
    title: "Celebrate in Style",
    text: "Once confirmed, relax and let the masters bring your dream celebration to life.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-[#09090b] py-28 overflow-hidden border-t border-white/10">
      {/* Ambient Luxury Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Section Heading with Luxury Badge */}
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-accent text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg"
          >
            <Sparkles className="size-4 animate-pulse" />
            <span>Seamless Experience</span>
          </motion.div>

          <div className="space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              How WedPlan <span className="text-accent">Works</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto">
              Three effortless steps from your initial vision to a flawlessly
              booked celebration.
            </p>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1}>
              <div className="group relative rounded-3xl border border-white/20 bg-[#121216] p-8 pt-14 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent shadow-2xl h-full flex flex-col justify-between">
                {/* Glowing Step Number Badge */}
                <div className="absolute -top-6 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-accent text-accent-foreground font-heading text-xl font-bold shadow-xl transition-transform duration-300 group-hover:scale-110">
                  {s.step}
                </div>

                <div className="space-y-3 mt-2">
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {s.text}
                  </p>
                </div>

                {/* Bottom subtle accent line */}
                <div className="mt-8 h-1 w-12 mx-auto rounded-full bg-white/20 group-hover:bg-accent transition-colors duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
