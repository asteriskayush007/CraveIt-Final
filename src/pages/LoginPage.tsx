import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { loginWithEmail, sendOtp, verifyOtp } from "@/lib/api";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/profile";

  const setSession = useUser((s) => s.setSession);
  const hydrateAccount = useUser((s) => s.hydrateAccount);
  const toast = useUi((s) => s.toast);

  const [mode, setMode] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await loginWithEmail({ email, password });
      setSession({
        accessToken: res.accessToken,
        phone: res.customer?.phone || res.user?.phone || "",
        name: res.customer?.full_name || "Customer",
        customerId: res.customer?.id ?? res.user?.id ?? null,
      });
      await hydrateAccount();
      toast("Swagat hai! Signed in successfully.", "success");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await sendOtp(phone);
      setOtpSent(true);
      toast(`+91 ${phone} par OTP bhej diya hai.`, "success");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await verifyOtp(phone, otp);
      setSession({
        accessToken: res.accessToken,
        phone,
        name: res.customer?.full_name || "Customer",
        customerId: res.customer?.id ?? res.user?.id ?? null,
      });
      await hydrateAccount();
      toast("Swagat hai! Ab order karo.", "success");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-gutter py-12">
      <div className="rounded-3xl border-2 border-ink bg-surface p-6 sm:p-8 shadow-pop space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-tiny uppercase tracking-wider text-muted">
            Crave It Customer Account
          </p>
          <h1 className="font-display text-h1 text-ink">Sign In</h1>
          <p className="text-small text-ink-soft">
            Access your saved addresses, order tracking, and profile.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-deep p-1">
          <button
            type="button"
            onClick={() => {
              setMode("email");
              setError("");
            }}
            className={`rounded-xl py-2 text-small font-bold transition ${
              mode === "email" ? "bg-ink text-haldi" : "text-ink-soft"
            }`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("otp");
              setError("");
            }}
            className={`rounded-xl py-2 text-small font-bold transition ${
              mode === "otp" ? "bg-ink text-haldi" : "text-ink-soft"
            }`}
          >
            Phone OTP
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-gulabi-deep bg-gulabi-deep/10 px-4 py-3 text-small font-medium text-gulabi-deep">
            {error}
          </div>
        )}

        {mode === "email" ? (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <Field
              label="Email address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <Field
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
            <Button type="submit" size="lg" className="w-full" loading={busy}>
              Sign In <ArrowRight className="ml-1 size-4" />
            </Button>
          </form>
        ) : !otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <Field
              label="Mobile number"
              prefix="+91"
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            />
            <Button
              type="submit"
              size="lg"
              className="w-full"
              loading={busy}
              disabled={phone.length !== 10}
            >
              Send OTP
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <Field
              label="6-digit OTP"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="123456"
            />
            <Button type="submit" size="lg" className="w-full" loading={busy}>
              Verify & Sign In
            </Button>
          </form>
        )}

        <p className="text-center text-small text-ink-soft">
          New here?{" "}
          <Link to="/register" state={location.state} className="font-bold text-ink underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}
