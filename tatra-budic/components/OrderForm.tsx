"use client";

import { useEffect, useState, type FormEvent } from "react";

export interface Flavor {
  slug: string;
  name: string;
  price: number;
  image_url: string;
}

type Status = "idle" | "loading" | "success" | "error";
type Field = "items" | "customer_name" | "email" | "consent";
type Errors = Partial<Record<Field, string>>;

type Confirmation = {
  id: number;
  name: string;
  email: string;
  lines: { name: string; quantity: number }[];
  total: number;
  price: number;
};

const MAX_TOTAL = 99; // rovnaký limit ako v databáze (total_items 1–99)
const PRESETS = [4, 6, 12];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER: Field[] = ["items", "customer_name", "email", "consent"];
const FIELD_ID: Record<Field, string> = {
  items: "order-items",
  customer_name: "customer_name",
  email: "email",
  consent: "consent",
};

const INITIAL_FORM = { customer_name: "", email: "", message: "", consent: false, website: "" };

const shortName = (name: string) => name.replace(/^Tatra Budič\s+/i, "");
const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

const inputClass =
  "mt-1.5 w-full rounded-lg border bg-white px-4 py-2.5 text-forest-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2";

export default function OrderForm({ flavors }: { flavors: Flavor[] }) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState<Confirmation | null>(null);

  const total = flavors.reduce((sum, f) => sum + (qty[f.slug] ?? 0), 0);
  const price = flavors.reduce((sum, f) => sum + (qty[f.slug] ?? 0) * f.price, 0);

  // Tlačidlá na kartách príchutí (components/FlavorButton.tsx) vyberú príchuť tu.
  useEffect(() => {
    function onSelect(event: Event) {
      const slug = (event as CustomEvent<string>).detail;
      if (!flavors.some((f) => f.slug === slug)) return;
      setQty((prev) => (prev[slug] ? prev : { ...prev, [slug]: 1 }));
      setErrors((prev) => ({ ...prev, items: undefined }));
      setDone(null);
    }
    window.addEventListener("tabu:select-flavor", onSelect);
    return () => window.removeEventListener("tabu:select-flavor", onSelect);
  }, [flavors]);

  function setQuantity(slug: string, next: number) {
    setQty((prev) => {
      const others = Object.entries(prev).reduce((sum, [key, value]) => (key === slug ? sum : sum + value), 0);
      const value = Math.max(0, Math.min(Math.floor(next) || 0, MAX_TOTAL - others));
      return { ...prev, [slug]: value };
    });
    setErrors((prev) => ({ ...prev, items: undefined }));
  }

  // Rýchly výber: rozdelí N kusov rovnomerne medzi vybrané príchute
  // (ak nie je vybraná žiadna, medzi všetky).
  function applyPreset(n: number) {
    const selected = flavors.filter((f) => (qty[f.slug] ?? 0) > 0);
    const targets = selected.length > 0 ? selected : flavors;
    const base = Math.floor(n / targets.length);
    const extra = n % targets.length;
    const next: Record<string, number> = {};
    targets.forEach((f, index) => {
      next[f.slug] = base + (index < extra ? 1 : 0);
    });
    setQty(next);
    setErrors((prev) => ({ ...prev, items: undefined }));
  }

  function validate(): Errors {
    const found: Errors = {};
    if (total < 1) found.items = "Vyber aspoň jednu plechovku.";
    if (!form.customer_name.trim()) found.customer_name = "Napíš nám svoje meno.";
    if (!form.email.trim()) found.email = "Zadaj email.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) found.email = "Zadaj platnú emailovú adresu.";
    if (!form.consent) found.consent = "Bez súhlasu objednávku odoslať nemôžeme.";
    return found;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const found = validate();
    setErrors(found);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      document.getElementById(FIELD_ID[first])?.focus();
      return;
    }

    setStatus("loading");
    setServerError("");

    const selected = flavors.filter((f) => (qty[f.slug] ?? 0) > 0);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.customer_name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          consent: form.consent,
          website: form.website,
          items: selected.map((f) => ({ slug: f.slug, quantity: qty[f.slug] })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Nastala neočakávaná chyba.");
      }

      setDone({
        id: Number(data.order?.id ?? 0),
        name: form.customer_name.trim(),
        email: form.email.trim(),
        lines: selected.map((f) => ({ name: shortName(f.name), quantity: qty[f.slug] })),
        total,
        price,
      });
      setStatus("success");
      setQty({});
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setStatus("error");
      setServerError(error instanceof Error ? error.message : "Nastala neočakávaná chyba.");
    }
  }

  if (status === "success" && done) {
    return (
      <div role="status" className="rounded-xl bg-emerald-50 p-6 text-emerald-950">
        <p className="font-display text-2xl font-semibold">Ďakujeme, {done.name}!</p>
        <p className="mt-2 text-sm leading-relaxed text-emerald-900">
          Predobjednávku sme prijali{done.id > 0 ? ` (č. ${done.id})` : ""}. Ozveme sa ti na {done.email}.
        </p>
        <ul className="mt-5 divide-y divide-emerald-200 rounded-lg bg-white/70 px-4 text-sm">
          {done.lines.map((line) => (
            <li key={line.name} className="flex justify-between py-2.5">
              <span>{line.name}</span>
              <span className="font-medium">{line.quantity} ks</span>
            </li>
          ))}
          <li className="flex justify-between py-2.5 font-semibold">
            <span>Spolu</span>
            <span>
              {done.total} ks · {eur(done.price)}
            </span>
          </li>
        </ul>
        <button
          type="button"
          onClick={() => {
            setDone(null);
            setStatus("idle");
          }}
          className={`mt-5 rounded-full border border-emerald-700 px-5 py-2.5 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-100 ${focusRing}`}
        >
          Nová objednávka
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-6">
      {/* Honeypot: ľudia ho nevidia, jednoduché boty ho vyplnia. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => setForm({ ...form, website: event.target.value })}
        />
      </div>

      <div id="order-items" tabIndex={-1} aria-describedby={errors.items ? "items-error" : undefined} className="outline-none">
        <p className="text-sm font-medium text-forest-900">Príchute</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {flavors.map((f) => {
            const n = qty[f.slug] ?? 0;
            const label = shortName(f.name);
            return (
              <div
                key={f.slug}
                className={`flex flex-col rounded-xl border p-3 transition-colors ${
                  n > 0 ? "border-emerald-500 bg-emerald-50/60" : "border-forest-200 bg-white"
                }`}
              >
                <div className="flex h-28 items-center justify-center rounded-lg bg-forest-50">
                  <img src={f.image_url} alt="" className="h-24 w-auto drop-shadow" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-semibold text-forest-950">{label}</span>
                  <span className="text-sm text-forest-600">{eur(f.price)}</span>
                </div>
                <div
                  role="group"
                  aria-label={`Množstvo ${label}`}
                  className="mt-3 flex items-center justify-between rounded-full border border-forest-200 bg-white p-1"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(f.slug, n - 1)}
                    disabled={n === 0}
                    aria-label={`Ubrať ${label}`}
                    className={`grid h-8 w-8 place-items-center rounded-full text-lg text-forest-800 transition-colors hover:bg-forest-50 disabled:opacity-30 ${focusRing}`}
                  >
                    −
                  </button>
                  <span aria-live="polite" className="min-w-8 text-center font-medium tabular-nums text-forest-950">
                    {n}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(f.slug, n + 1)}
                    disabled={total >= MAX_TOTAL}
                    aria-label={`Pridať ${label}`}
                    className={`grid h-8 w-8 place-items-center rounded-full text-lg text-forest-800 transition-colors hover:bg-forest-50 disabled:opacity-30 ${focusRing}`}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-forest-600">Rýchly výber (mix):</span>
          {PRESETS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => applyPreset(n)}
              aria-pressed={total === n}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${focusRing} ${
                total === n
                  ? "border-forest-950 bg-forest-950 text-white"
                  : "border-forest-200 bg-white text-forest-800 hover:bg-forest-50"
              }`}
            >
              {n} ks
            </button>
          ))}
        </div>

        {errors.items && (
          <p id="items-error" className="mt-2 text-sm text-red-700">
            {errors.items}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl bg-forest-950 px-5 py-4 text-white">
        <div>
          <p className="text-sm text-forest-300">Spolu</p>
          <p className="font-display text-2xl font-semibold tabular-nums">{total} ks</p>
        </div>
        <p className="font-display text-2xl font-semibold tabular-nums">{eur(price)}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customer_name" className="text-sm text-forest-800">
            Meno a priezvisko
          </label>
          <input
            id="customer_name"
            name="customer_name"
            autoComplete="name"
            maxLength={120}
            value={form.customer_name}
            onChange={(event) => setForm({ ...form, customer_name: event.target.value })}
            onBlur={() => setErrors((prev) => ({ ...prev, customer_name: undefined }))}
            aria-invalid={Boolean(errors.customer_name)}
            aria-describedby={errors.customer_name ? "customer_name-error" : undefined}
            placeholder="Jana Nováková"
            className={`${inputClass} ${errors.customer_name ? "border-red-400" : "border-forest-200"}`}
          />
          {errors.customer_name && (
            <p id="customer_name-error" className="mt-1.5 text-sm text-red-700">
              {errors.customer_name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-forest-800">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="jana@email.sk"
            className={`${inputClass} ${errors.email ? "border-red-400" : "border-forest-200"}`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-forest-800">
          Správa (voliteľné)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={1000}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Máš otázku alebo nápad? Napíš nám."
          className={`${inputClass} border-forest-200`}
        />
      </div>

      <div>
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-forest-700">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(event) => setForm({ ...form, consent: event.target.checked })}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-forest-300 accent-emerald-600"
          />
          Súhlasím so spracovaním mena a emailu na účely tohto univerzitného projektu.
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-sm text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className={`inline-flex items-center justify-center rounded-full bg-forest-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
      >
        {status === "loading" ? "Odosielam…" : "Odoslať objednávku"}
      </button>

      <div role="status" aria-live="polite">
        {status === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</p>}
      </div>
    </form>
  );
}
