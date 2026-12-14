import { useEffect, useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { useUi } from "@/store/ui";

export function ReplaceDialog() {
  const current = useUi((s) => s.replacePrompt);
  const askReplace = useUi((s) => s.askReplace);
  const [prompt, setPrompt] = useState(current);
  useEffect(() => {
    if (current) setPrompt(current);
  }, [current]);
  const close = () => askReplace(null);

  return (
    <Sheet open={!!current} onClose={close} title="Naya restaurant?" variant="modal">
      <p className="text-muted">
        Cart mein abhi <strong className="text-ink">{prompt?.restaurantName}</strong> ka khana hai. Ek order mein ek hi restaurant. Purana hata ke naya shuru karein?
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button variant="outline" onClick={close}>
          Rehne do
        </Button>
        <Button
          onClick={() => {
            prompt?.confirm();
            close();
          }}
        >
          Haan, naya cart
        </Button>
      </div>
    </Sheet>
  );
}
