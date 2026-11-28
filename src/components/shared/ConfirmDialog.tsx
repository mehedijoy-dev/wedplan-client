"use client";

import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
};

export default function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  loading = false,
  onConfirm,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border border-white/15 bg-[#121216] text-white backdrop-blur-2xl shadow-2xl rounded-3xl sm:max-w-md">
        <DialogHeader className="space-y-3">
          <DialogTitle className="font-heading text-xl font-bold text-white tracking-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="text-zinc-300 font-light text-sm leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6 flex gap-3 sm:justify-end">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-2xl bg-red-600/80 hover:bg-red-600 text-white transition-all duration-300 shadow-lg"
          >
            {loading && <Loader2 className="size-4 animate-spin mr-2" />}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
