import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { registerWithEmail } from "@/lib/api";
import { useUser } from "@/store/user";
import { useUi } from "@/store/ui";

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/profile";

  const setSession = useUser((s) => s.setSession);
  const hydrateAccount = useUser((s) => s.hydrateAccount);
  const toast = useUi((s) => s.toast);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await registerWithEmail({ fullName, email, phone, password });
      setSession({
        accessToken: res.accessToken,
        phone: res.customer?.phone || res.user?.phone || phone,
        name: res.customer?.full_name || fullName,
        customerId: res.customer?.id ?? res.user?.id ?? null,
      });
      await hydrateAccount();
      toast("Account created! Welcome to Crave It.", "success");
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
          <h1 className="font-display text-h1 text-ink">Create Account</h1>
          <p className="text-small text-ink-soft">
            Register with Email & Password for instant ordering and 8+1 Loyalty rewards.
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-gulabi-deep bg-gulabi-deep/10 px-4 py-3 text-small font-medium text-gulabi-deep">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <Field
            label="Full name"
            required
            minLength={2}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
          />
          <Field
            label="Email address"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Field
            label="Mobile number"
            prefix="+91"
            inputMode="numeric"
            maxLength={10}
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="10-digit mobile number"
          />
          <Field
            label="Password"
            type="password"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
          />

          <Button
            type="submit"
            size="lg"
            className="w-full"
            loading={busy}
            disabled={phone.length !== 10 || password.length < 6}
          >
            Create Account <ArrowRight className="ml-1 size-4" />
          </Button>
        </form>

        <p className="text-center text-small text-ink-soft">
          Already have an account?{" "}
          <Link to="/login" state={location.state} className="font-bold text-ink underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
