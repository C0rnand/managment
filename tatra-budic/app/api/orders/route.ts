import { NextRequest, NextResponse } from "next/server";
import {
  createOrder,
  DEFAULT_PRODUCT_SLUG,
  MAX_ORDER_QUANTITY,
  OrderValidationError,
  type NewOrderItem,
} from "@/lib/db";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SLUG_PATTERN = /^[a-z0-9-]{1,50}$/;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 1000;
const MAX_ITEM_LINES = 10;

// Jednoduchý limit požiadaviek podľa IP (v pamäti jednej serverless inštancie):
// zastaví naivné slučky, nie cielený útok. Na vážnu ochranu treba zdieľané
// úložisko (napr. Upstash / Vercel KV).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const hits = new Map<string, number[]>();

function tooManyRequests(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

function fail(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

type ParsedItems = { items: NewOrderItem[]; legacy: boolean } | { error: string };

function parseItems(body: Record<string, unknown>): ParsedItems {
  if (Array.isArray(body.items)) {
    if (body.items.length === 0 || body.items.length > MAX_ITEM_LINES) {
      return { error: "Vyber aspoň jednu plechovku." };
    }
    const items: NewOrderItem[] = [];
    for (const raw of body.items) {
      const entry = (raw ?? {}) as Record<string, unknown>;
      const slug = typeof entry.slug === "string" ? entry.slug.trim().toLowerCase() : "";
      const quantity = Number(entry.quantity);
      if (
        !SLUG_PATTERN.test(slug) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > MAX_ORDER_QUANTITY
      ) {
        return { error: "Neplatná položka v objednávke." };
      }
      items.push({ slug, quantity });
    }
    return { items, legacy: false };
  }

  // Starý formát (len `quantity`) – kvôli kompatibilite so starším formulárom.
  const quantity = Number(body.quantity);
  return {
    items: [
      {
        slug: DEFAULT_PRODUCT_SLUG,
        quantity: Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1,
      },
    ],
    legacy: true,
  };
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooManyRequests(ip)) {
    return fail("Príliš veľa pokusov. Skús to prosím o chvíľu.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("Neplatná požiadavka.", 400);
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return fail("Neplatná požiadavka.", 400);
  }
  const data = body as Record<string, unknown>;

  // Honeypot: bot vyplnil skryté pole -> tvárime sa, že je všetko v poriadku, ale nič neukladáme.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ success: true, order: { id: 0, quantity: 0 } }, { status: 201 });
  }

  const customer_name = String(data.customer_name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!customer_name || !email) {
    return fail("Meno a email sú povinné.", 400);
  }
  if (customer_name.length > MAX_NAME) {
    return fail(`Meno môže mať najviac ${MAX_NAME} znakov.`, 400);
  }
  if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
    return fail("Zadajte prosím platnú emailovú adresu.", 400);
  }
  if (message.length > MAX_MESSAGE) {
    return fail(`Správa môže mať najviac ${MAX_MESSAGE} znakov.`, 400);
  }

  const parsed = parseItems(data);
  if ("error" in parsed) {
    return fail(parsed.error, 400);
  }
  // Nový formulár musí poslať súhlas so spracovaním údajov (starý formát ho nemal).
  if (!parsed.legacy && data.consent !== true) {
    return fail("Pre odoslanie je potrebný súhlas so spracovaním údajov.", 400);
  }

  try {
    const order = await createOrder({
      customer_name,
      email,
      message: message || undefined,
      items: parsed.items,
    });

    // Poznámka: toto je ukážková funkcia bez reálnych platieb (v zmysle
    // zadania). Objednávka sa len uloží (pozri lib/db.ts) a vráti sa
    // potvrdenie – v produkcii by tu nasledovalo napr. odoslanie emailu.
    return NextResponse.json(
      { success: true, order: { id: order.id, quantity: order.quantity } },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof OrderValidationError) {
      return fail(error.message, 400);
    }
    console.error("Chyba pri vytváraní objednávky:", error);
    return fail("Nastala chyba na serveri. Skúste to prosím znova.", 500);
  }
}
