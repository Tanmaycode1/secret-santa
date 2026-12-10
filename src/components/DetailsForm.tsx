"use client";

import { useEffect, useRef, useState } from "react";

export interface Details {
  name: string;
  address: string;
  phone: string;
  budget: string;
  revealDate: string;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function defaultRevealDate() {
  const now = new Date();
  const year = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  return `${year}-12-25`;
}

function problemWith(v: Details, withRoom: boolean): string | null {
  if (!v.name.trim()) return "Add your name.";
  if (v.address.trim().length < 8) return "Add your full address, with city and PIN code.";
  const digits = v.phone.replace(/\D/g, "").length;
  if (digits < 7 || digits > 15) return "That phone number doesn't look right.";
  if (withRoom && !v.budget.trim()) return "Set a budget, like ₹500.";
  if (withRoom && !v.revealDate) return "Pick the day gifts get opened.";
  return null;
}

/** Name, address, phone. With `withRoom`, also the budget and the day gifts open. */
export default function DetailsForm({
  withRoom,
  submitLabel,
  busyLabel,
  onSubmit,
}: {
  withRoom: boolean;
  submitLabel: string;
  busyLabel: string;
  onSubmit: (details: Details) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const date = useRef<HTMLInputElement>(null);

  // Dates depend on the visitor's clock, so they are filled in after the page loads.
  useEffect(() => {
    if (!date.current) return;
    date.current.min = today();
    if (!date.current.value) date.current.value = defaultRevealDate();
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const details: Details = {
      name: String(form.get("name") ?? ""),
      address: String(form.get("address") ?? ""),
      phone: String(form.get("phone") ?? ""),
      budget: String(form.get("budget") ?? ""),
      revealDate: String(form.get("revealDate") ?? ""),
    };
    const problem = problemWith(details, withRoom);
    if (problem) return setError(problem);
    setBusy(true);
    setError(null);
    try {
      await onSubmit(details);
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-4" onChange={() => error && setError(null)}>
      <div>
        <label className="field-label" htmlFor="name">
          Your name
        </label>
        <input id="name" name="name" className="field" maxLength={40} autoComplete="name" placeholder="Asha" />
      </div>
      <div>
        <label className="field-label" htmlFor="address">
          Where your gift goes
        </label>
        <textarea id="address" name="address" className="field" rows={2} maxLength={240} autoComplete="street-address" placeholder="Flat, street, city, PIN code" />
      </div>
      <div>
        <label className="field-label" htmlFor="phone">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" className="field" maxLength={20} autoComplete="tel" placeholder="98765 43210" />
        <p className="field-note">Only your Santa sees your address and phone.</p>
      </div>
      {withRoom && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="field-label" htmlFor="budget">
              Budget
            </label>
            <input id="budget" name="budget" className="field" maxLength={24} placeholder="₹500" />
          </div>
          <div>
            <label className="field-label" htmlFor="revealDate">
              Open gifts on
            </label>
            <input ref={date} id="revealDate" name="revealDate" type="date" className="field" />
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="problem self-start">
          {error}
        </p>
      )}
      <button type="submit" className="cta cta-ink mt-1 w-full" disabled={busy}>
        {busy ? busyLabel : submitLabel}
      </button>
    </form>
  );
}
