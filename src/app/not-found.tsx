import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-1 flex-col items-center justify-center gap-6 px-4 py-20 text-center bg-[#09090b] text-white">
      {/* Ambient Glow Effect */}
      <div className="absolute w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <p className="font-heading text-8xl font-black tracking-tight text-accent animate-pulse">
        404
      </p>

      <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
        Page not found
      </h1>

      <p className="max-w-md text-zinc-300 font-light text-base leading-relaxed">
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        href="/"
        className={buttonVariants({
          className:
            "mt-4 rounded-2xl bg-white/10 border border-white/20 px-8 py-6 text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 shadow-xl font-medium text-base",
        })}
      >
        Back to Home
      </Link>
    </main>
  );
}
