import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert } from "lucide-react";
import { useUi } from "@/store/ui";
import { cn } from "@/lib/cn";

export function Toaster() {
  const toasts = useUi((s) => s.toasts);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+152px)] z-[80] flex flex-col items-center gap-2 px-4 md:bottom-8"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className={cn(
              "pointer-events-auto flex max-w-[min(92vw,420px)] items-center gap-3 rounded-md px-4 py-3 text-small font-semibold shadow-lift",
              t.tone === "error" ? "bg-chili-deep text-surface" : "bg-ink text-cream"
            )}
          >
            {t.tone === "error" ? (
              <CircleAlert className="size-4 shrink-0" aria-hidden />
            ) : (
              <Check className="size-4 shrink-0 text-haldi" aria-hidden />
            )}
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
