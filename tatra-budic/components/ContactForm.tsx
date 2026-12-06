import { getProducts } from "@/lib/db";
import Reveal from "./Reveal";
import OrderForm from "./OrderForm";

const NOTES = [
  "Ide o ukážkovú objednávku bez reálnej platby – platobná brána zatiaľ nie je aktívna.",
  "Údaje z formulára použijeme len v rámci tohto univerzitného projektu.",
  "Na email sa ti ozveme obvykle do pár dní.",
];

export default async function ContactForm() {
  const products = await getProducts();
  // Do prehliadača posielame len to, čo formulár potrebuje.
  const flavors = products.map(({ slug, name, price, image_url }) => ({ slug, name, price, image_url }));

  return (
    <section id="kontakt" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-forest-950">
            Vyber si príchuť a predobjednaj
          </h2>
          <p className="mt-4 leading-relaxed text-forest-600">
            Môžeš kombinovať aj viac príchutí v jednej objednávke. Doplň meno a email a ozveme sa ti.
          </p>

          <ul className="mt-8 space-y-4">
            {NOTES.map((note) => (
              <li key={note} className="flex gap-3 text-sm leading-relaxed text-forest-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={100} className="rounded-2xl border border-forest-100 bg-forest-50/50 p-6 sm:p-8">
          <OrderForm flavors={flavors} />
        </Reveal>
      </div>
    </section>
  );
}
