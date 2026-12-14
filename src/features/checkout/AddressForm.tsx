import { useState, type FormEvent } from "react";
import type { Address } from "@/types";
import { cities } from "@/data/cities";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { uid } from "@/lib/format";
import { useUser } from "@/store/user";

type Errors = Partial<Record<"name" | "phone" | "line1" | "area" | "pincode", string>>;

export function validateAddress(v: Omit<Address, "id" | "label" | "city">): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Naam toh batao.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) errors.phone = "10 digit ka sahi mobile number.";
  if (v.line1.trim().length < 5) errors.line1 = "Flat, building ya gali ka naam likho.";
  if (v.area.trim().length < 2) errors.area = "Area ya locality daalo.";
  if (!/^\d{6}$/.test(v.pincode)) errors.pincode = "6 digit ka pincode chahiye.";
  return errors;
}

export function AddressForm({ onSave, onCancel }: { onSave: (a: Address) => void; onCancel?: () => void }) {
  const { name: profileName, phone: profilePhone, city: currentCity } = useUser();
  const [label, setLabel] = useState<Address["label"]>("Home");
  const [city, setCity] = useState(currentCity);
  const [form, setForm] = useState({ name: profileName, phone: profilePhone, line1: "", area: "", pincode: "" });
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateAddress(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSave({ id: uid("addr-"), label, city, ...form, line1: form.line1.trim(), area: form.area.trim() });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-card border border-line bg-cream p-4 sm:p-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Address type">
        {(["Home", "Work", "Other"] as const).map((l) => (
          <Chip key={l} selected={label === l} onClick={() => setLabel(l)}>
            {l}
          </Chip>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Naam" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" />
        <Field label="Mobile" prefix="+91" value={form.phone} onChange={set("phone")} error={errors.phone} inputMode="numeric" maxLength={10} autoComplete="tel-national" />
      </div>
      <Field label="Flat, building, gali" value={form.line1} onChange={set("line1")} error={errors.line1} autoComplete="address-line1" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Area" value={form.area} onChange={set("area")} error={errors.area} autoComplete="address-line2" />
        <div>
          <label htmlFor="addr-city" className="mb-1.5 block text-small font-semibold">
            Sheher
          </label>
          <select
            id="addr-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="min-h-12 w-full rounded-md border border-line-strong bg-surface px-3 outline-none focus:border-ink focus:ring-2 focus:ring-haldi"
          >
            {cities.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <Field label="Pincode" value={form.pincode} onChange={set("pincode")} error={errors.pincode} inputMode="numeric" maxLength={6} autoComplete="postal-code" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Address save karo</Button>
        {onCancel && (
          <Button variant="ghost" onClick={onCancel}>
            Rehne do
          </Button>
        )}
      </div>
    </form>
  );
}
