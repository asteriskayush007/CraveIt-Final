import { useEffect, useMemo, useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { VegMark } from "@/components/ui/VegMark";
import { useUi } from "@/store/ui";
import { addToCart } from "@/features/cart/actions";
import { lineFromDish } from "@/lib/pricing";
import { rupee } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { MenuDish } from "@/types";

const defaults = (dish: MenuDish | null) =>
  (dish?.groups ?? []).filter((g) => g.required && g.type === "single").map((g) => `${g.id}:${g.options[0].id}`);

export function CustomizeSheet() {
  const current = useUi((s) => s.customizing);
  const customize = useUi((s) => s.customize);
  const [last, setLast] = useState<MenuDish | null>(null);
  useEffect(() => {
    if (current) setLast(current);
  }, [current]);
  const dish = current ?? last;
  const toast = useUi((s) => s.toast);
  const [selected, setSelected] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelected(defaults(current));
    setQty(1);
  }, [current]);

  const line = useMemo(() => (dish ? lineFromDish(dish, selected) : null), [dish, selected]);
  const close = () => customize(null);

  const choose = (groupId: string, optionId: string, type: "single" | "multi") => {
    const id = `${groupId}:${optionId}`;
    setSelected((cur) =>
      type === "single"
        ? [...cur.filter((c) => !c.startsWith(`${groupId}:`)), id]
        : cur.includes(id)
          ? cur.filter((c) => c !== id)
          : [...cur, id]
    );
  };

  return (
    <Sheet
      open={!!current}
      onClose={close}
      title={dish?.name ?? "Customise"}
      variant="modal"
      footer={
        line && (
          <div className="flex items-center gap-3">
            <Stepper qty={qty} dishName={dish?.name ?? ""} onInc={() => setQty((q) => Math.min(q + 1, 20))} onDec={() => setQty((q) => Math.max(q - 1, 1))} />
            <Button
              className="flex-1"
              size="lg"
              disabled={!!dish?.soldOut}
              onClick={() => {
                if (dish?.soldOut) return;
                if (addToCart(line, qty)) toast(`${dish?.name} cart mein`, "success");
                close();
              }}
            >
              {dish?.soldOut ? "Sold out" : `Add · ${rupee(line.unitPrice * qty)}`}
            </Button>
          </div>
        )
      }
    >
      {dish && (
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <VegMark veg={dish.veg} className="mt-1" />
            <p className="text-muted">{dish.desc}</p>
          </div>
          {dish.groups?.map((g) => (
            <fieldset key={g.id}>
              <legend className="mb-3 flex w-full items-baseline justify-between font-display text-h3">
                {g.name}
                <span className="font-body text-tiny font-semibold text-muted">{g.required ? "Zaroori" : "Optional"}</span>
              </legend>
              <div className="space-y-2">
                {g.options.map((o) => {
                  const on = selected.includes(`${g.id}:${o.id}`);
                  return (
                    <label
                      key={o.id}
                      className={cn(
                        "flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2",
                        on ? "border-ink bg-haldi-soft" : "border-line-strong hover:border-ink"
                      )}
                    >
                      <input
                        type={g.type === "single" ? "radio" : "checkbox"}
                        name={g.id}
                        checked={on}
                        onChange={() => choose(g.id, o.id, g.type)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-5 shrink-0 place-items-center border-[1.5px] border-ink",
                          g.type === "single" ? "rounded-full" : "rounded-[5px]",
                          on && "bg-ink"
                        )}
                      >
                        {on && <span className={cn("bg-haldi", g.type === "single" ? "size-2 rounded-full" : "size-2 rounded-[2px]")} />}
                      </span>
                      <span className="flex-1 font-semibold">{o.name}</span>
                      <span className="font-display text-small font-bold tabular-nums text-muted">{o.price ? `+${rupee(o.price)}` : "Included"}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      )}
    </Sheet>
  );
}
