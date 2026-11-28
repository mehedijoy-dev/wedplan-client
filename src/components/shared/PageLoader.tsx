import { Loader2 } from "lucide-react";

export default function PageLoader({
  label = "Loading...",
}: {
  label?: string;
}) {
  return (
    <div className="flex min-h-[40vh] flex-1 flex-col items-center justify-center gap-3 text-zinc-400">
      <Loader2 className="size-7 animate-spin text-accent" />
      <p className="text-sm font-light text-zinc-300">{label}</p>
    </div>
  );
}
