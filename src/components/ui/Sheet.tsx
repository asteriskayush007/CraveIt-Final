import { useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** drawer: right side on desktop. modal: centred on desktop. Both are bottom sheets on mobile. */
  variant?: "drawer" | "modal";
  footer?: ReactNode;
  children: ReactNode;
  /** Hide the visible title (kept for screen readers) */
  hideTitle?: boolean;
}

export function Sheet(props: SheetProps) {
  return createPortal(<AnimatePresence>{props.open && <Panel key="panel" {...props} />}</AnimatePresence>, document.body);
}

function Panel({ onClose, title, variant = "drawer", footer, children, hideTitle }: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const drag = useDragControls();
  useFocusTrap(ref, true, onClose);

  const initial = desktop ? (variant === "drawer" ? { x: "100%" } : { opacity: 0, scale: 0.96, y: 12 }) : { y: "100%" };
  const target = desktop ? (variant === "drawer" ? { x: 0 } : { opacity: 1, scale: 1, y: 0 }) : { y: 0 };

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-ink/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex",
          desktop ? (variant === "drawer" ? "justify-end" : "items-center justify-center p-6") : "items-end"
        )}
      >
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          tabIndex={-1}
          initial={initial}
          animate={target}
          exit={initial}
          transition={{ type: "spring", damping: 32, stiffness: 340 }}
          drag={desktop ? false : "y"}
          dragControls={drag}
          dragListener={false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.6 }}
          onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
          className={cn(
            "pointer-events-auto relative flex w-full flex-col bg-surface shadow-sheet outline-none",
            desktop
              ? variant === "drawer"
                ? "h-full max-w-[460px]"
                : "max-h-[min(90dvh,760px)] max-w-lg rounded-sheet"
              : "max-h-[92dvh] rounded-t-sheet"
          )}
        >
          <div
            className="flex shrink-0 touch-none items-center justify-between gap-4 px-5 pb-2 pt-3 md:pt-5"
            onPointerDown={(e) => !desktop && drag.start(e)}
          >
            <div className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-line-strong md:hidden" aria-hidden />
            <h2 className={cn("pt-3 text-h3 md:pt-0", hideTitle && "sr-only")}>{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="mt-3 grid size-11 shrink-0 place-items-center rounded-full text-ink transition hover:bg-cream-deep md:mt-0"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>
          {footer && <div className="shrink-0 border-t border-line bg-surface px-5 pt-4 [padding-bottom:max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
        </motion.div>
      </div>
    </div>
  );
}
