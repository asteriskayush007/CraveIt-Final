import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, Store } from "lucide-react";
import { Sticker } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { useUi } from "@/store/ui";

const topics = ["Order support", "Partner restaurant banna hai", "Feedback & suggestions", "Press ya kuch aur"];

export default function ContactPage() {
  const toast = useUi((s) => s.toast);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Apna naam likho (kam se kam 2 letters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Sahi email address daalo.";
    if (message.trim().length < 10) next.message = "Thoda aur detail mein likho (kam se kam 10 letters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSent(true);
    toast("Message pahunch gaya! Jaldi reply aayega.", "success");
  };

  return (
    <div className="mx-auto max-w-page space-y-10 px-gutter pt-8 lg:pt-12">
      <header className="max-w-2xl">
        <Sticker tone="haldi" tilt={-2}>
          Baat Cheet
        </Sticker>
        <h1 className="mt-4 text-h1">Seedha dil ki baat likho.</h1>
        <p className="mt-3 text-body text-muted">
          Order mein madad chahiye, naya kitchen partner karwana hai, ya bas biryani ki tareef karni hai — hum sun rahe hain.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <section aria-label="Contact form" className="rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-8">
          {sent ? (
            <div className="space-y-4 py-8 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full border-2 border-ink bg-pudina-soft text-pudina-deep">
                <CheckCircle2 className="size-7" aria-hidden />
              </span>
              <h2 className="text-h2">Shukriya, {name}!</h2>
              <p className="mx-auto max-w-md text-muted">
                Aapka message (<strong className="text-ink">{topic}</strong>) note kar liya hai. Demo team 24 ghante mein{" "}
                <strong className="text-ink">{email}</strong> par jawab degi.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                >
                  Ek aur message bhejo
                </Button>
                <Link to="/" className={buttonStyles({ variant: "outline" })}>
                  Home wapas chalo
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Aapka naam"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((p) => ({ ...p, name: "" }));
                  }}
                  placeholder="Jaise: Aarav Sharma"
                  error={errors.name}
                />
                <Field
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((p) => ({ ...p, email: "" }));
                  }}
                  placeholder="aap@example.com"
                  error={errors.email}
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="mb-1.5 block text-small font-semibold">
                  Baat kis baare mein hai?
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-12 w-full rounded-md border border-line-strong bg-surface px-3 text-body outline-none transition focus:border-ink focus:ring-2 focus:ring-haldi"
                >
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-small font-semibold">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((p) => ({ ...p, message: "" }));
                  }}
                  placeholder="Yahan likho..."
                  aria-invalid={!!errors.message}
                  className="w-full rounded-md border border-line-strong bg-surface px-3 py-2.5 text-body outline-none transition placeholder:text-muted/70 focus:border-ink focus:ring-2 focus:ring-haldi"
                />
                {errors.message && <p className="mt-1.5 text-small font-medium text-chili-deep">{errors.message}</p>}
              </div>

              <Button type="submit" size="lg">
                <Send className="size-4" aria-hidden /> Message bhejo
              </Button>
            </form>
          )}
        </section>

        <aside className="space-y-5">
          <div className="space-y-4 rounded-xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="text-h3">Seedha sampark</h2>
            <ul className="space-y-3 text-small">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gulabi-deep" aria-hidden />
                <div>
                  <p className="font-semibold">Toll-free helpline</p>
                  <a href="tel:1800000123" className="text-muted hover:text-ink">
                    1800 000 123
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gulabi-deep" aria-hidden />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:madad@bawaal.food" className="text-muted hover:text-ink">
                    madad@bawaal.food
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gulabi-deep" aria-hidden />
                <div>
                  <p className="font-semibold">Headquarters</p>
                  <p className="text-muted">42 Masala Arcade, Hazratganj, Lucknow 226001</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gulabi-deep" aria-hidden />
                <div>
                  <p className="font-semibold">Support hours</p>
                  <p className="text-muted">Subah 9 se raat 11 baje tak, roz</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border-2 border-ink bg-gulabi-soft p-6 shadow-pop">
            <span className="inline-flex items-center gap-2 font-display text-h3 font-extrabold">
              <Store className="size-5" aria-hidden /> Kitchen partner banoge?
            </span>
            <p className="mt-2 text-small text-ink-soft">
              Apna dhaba, cloud kitchen ya mithai dukaan Bawaal par list karne ke liye topic mein “Partner restaurant” chuno.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
