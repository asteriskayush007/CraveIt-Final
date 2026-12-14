import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

interface StepperProps {
  qty: number;
  onInc: () => void;
  onDec: () => void;
  dishName: string;
  className?: string;
}

const stepBtn =
  "relative grid size-10 place-items-center text-cream transition active:scale-90 before:absolute before:-inset-0.5 before:content-['']";

/** The −/qty/+ control used in the cart and on dish cards. */
export function Stepper({ qty, onInc, onDec, dishName, className }: StepperProps) {
  return (
    <div role="group" aria-label={`${dishName} quantity`} className={cn("inline-flex items-center rounded-md bg-ink", className)}>
      <button type="button" onClick={onDec} aria-label={`Remove one ${dishName}`} className={stepBtn}>
        <Minus className="size-4" aria-hidden />
      </button>
      <span className="relative grid h-10 min-w-7 place-items-center overflow-hidden font-display text-small font-bold text-haldi" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={qty}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            {qty}
          </motion.span>
        </AnimatePresence>
      </span>
      <button type="button" onClick={onInc} aria-label={`Add one more ${dishName}`} className={stepBtn}>
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}

interface AddProps extends Omit<StepperProps, "className"> {
  onAdd: () => void;
  customizable?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Add button that morphs into a stepper once the dish is in the cart. */
export function AddButton({ qty, onAdd, onInc, onDec, dishName, customizable, disabled, className }: AddProps) {
  if (disabled) {
    return (
      <div className={cn("relative grid h-10 w-[104px] place-items-center", className)}>
        <button
          type="button"
          disabled
          aria-label={`${dishName} sold out`}
          className="flex h-10 w-full cursor-not-allowed items-center justify-center rounded-md border border-line-strong bg-cream-deep font-display text-tiny font-bold uppercase tracking-wide text-muted opacity-85"
        >
          Sold out
        </button>
      </div>
    );
  }

  return (
    <div className={cn("relative grid h-10 w-[104px] place-items-center", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add"
            type="button"
            onClick={onAdd}
            aria-label={`Add ${dishName}${customizable ? ", customisable" : ""}`}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="relative flex h-10 w-full items-center justify-center gap-1 rounded-md border-[1.5px] border-ink bg-haldi font-display text-small font-extrabold uppercase tracking-wide text-ink shadow-pop transition hover:bg-haldi-deep active:translate-x-[2px] active:translate-y-[2px] active:shadow-none before:absolute before:-inset-0.5 before:content-['']"
          >
            Add
            <Plus className="size-4" aria-hidden />
            {customizable && <span className="absolute -right-1 -top-1 size-2.5 rounded-full border border-ink bg-gulabi" aria-hidden />}
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <Stepper qty={qty} onInc={onInc} onDec={onDec} dishName={dishName} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
