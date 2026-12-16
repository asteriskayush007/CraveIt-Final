import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { sendOtp, verifyOtp } from "@/lib/api";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";

const RESEND_SECONDS = 30;
const OTP_LEN = 6;
const EMPTY_DIGITS = () => Array.from({ length: OTP_LEN }, () => "");

export function AuthSheet() {
  const open = useUi((s) => s.authOpen);
  const setOpen = useUi((s) => s.setAuthOpen);
  const toast = useUi((s) => s.toast);
  const setSession = useUser((s) => s.setSession);
  const hydrateAccount = useUser((s) => s.hydrateAccount);

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [digits, setDigits] = useState<string[]>(EMPTY_DIGITS);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [timer, setTimer] = useState(0);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (open) {
      setStep("phone");
      setDigits(EMPTY_DIGITS());
      setError("");
    }
  }, [open]);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const requestOtp = async (e?: FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendOtp(phone);
      setStep("otp");
      setTimer(RESEND_SECONDS);
      toast(`+91 ${phone} par OTP bhej diya hai.`, "success");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const confirm = async (e?: FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await verifyOtp(phone, digits.join(""));
      setSession({
        accessToken: res.accessToken,
        phone,
        name: res.customer?.full_name || "Customer",
        customerId: res.customer?.id ?? res.user?.id ?? null,
      });
      await hydrateAccount();
      setOpen(false);
      toast("Swagat hai! Ab order karo, bawaal machao.", "success");
    } catch (err) {
      setError((err as Error).message);
      setDigits(EMPTY_DIGITS());
      boxes.current[0]?.focus();
    } finally {
      setBusy(false);
    }
  };

  const setDigit = (i: number, value: string) => {
    const v = value.replace(/\D/g, "").slice(-1);
    setDigits((d) => d.map((x, idx) => (idx === i ? v : x)));
    if (v && i < OTP_LEN - 1) boxes.current[i + 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LEN);
    if (!pasted) return;
    e.preventDefault();
    const next = EMPTY_DIGITS().map((_, idx) => pasted[idx] || "");
    setDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LEN - 1);
    boxes.current[focusIdx]?.focus();
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) boxes.current[i - 1]?.focus();
  };

  return (
    <Sheet open={open} onClose={() => setOpen(false)} title={step === "phone" ? "Login ya signup" : "OTP daalo"} variant="modal">
      {step === "phone" ? (
        <form onSubmit={requestOtp} className="space-y-5" noValidate>
          <Field
            label="Mobile number"
            prefix="+91"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={phone}
            data-autofocus
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, ""));
              setError("");
            }}
            error={error}
          />
          <Button type="submit" size="lg" className="w-full" loading={busy} disabled={phone.length !== 10}>
            OTP bhejo
          </Button>
          <p className="text-center text-small text-ink-soft">
            Ya{" "}
            <a
              href="#/login"
              onClick={() => setOpen(false)}
              className="font-bold text-ink underline"
            >
              Email & Password se Sign In / Register karo
            </a>
          </p>
        </form>
      ) : (
        <form onSubmit={confirm} className="space-y-5">
          <p className="text-muted">
            +91 {phone} par 6-digit code gaya hai.{" "}
            <button type="button" className="font-semibold text-ink underline underline-offset-2" onClick={() => setStep("phone")}>
              Number badlo
            </button>
          </p>
          <div className="flex gap-2" role="group" aria-label="One time password">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  boxes.current[i] = el;
                }}
                value={d}
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                aria-label={`Digit ${i + 1}`}
                data-autofocus={i === 0 ? "" : undefined}
                onPaste={i === 0 ? onPaste : undefined}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKeyDown(i, e)}
                className="h-14 min-w-0 flex-1 rounded-md border border-line-strong bg-surface text-center font-display text-h3 outline-none focus:border-ink focus:ring-2 focus:ring-haldi"
              />
            ))}
          </div>
          {error && (
            <p className="text-small font-medium text-chili-deep" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full" loading={busy} disabled={digits.some((d) => !d)}>
            Verify karo
          </Button>
          <button
            type="button"
            disabled={timer > 0}
            onClick={() => requestOtp()}
            className="min-h-11 w-full text-small font-semibold underline underline-offset-2 disabled:text-muted disabled:no-underline"
          >
            {timer > 0 ? `Dobara bhejo (${timer}s)` : "Dobara bhejo"}
          </button>
        </form>
      )}
    </Sheet>
  );
}
