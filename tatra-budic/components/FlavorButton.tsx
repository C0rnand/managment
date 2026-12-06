"use client";

// Tlačidlo na karte príchute: skočí na formulár (#kontakt) a vyberie danú
// príchuť. Komunikuje s components/OrderForm.tsx cez udalosť v prehliadači.
export default function FlavorButton({ slug, label }: { slug: string; label: string }) {
  return (
    <a
      href="#kontakt"
      onClick={() => window.dispatchEvent(new CustomEvent("tabu:select-flavor", { detail: slug }))}
      className="mt-5 inline-flex w-fit items-center justify-center rounded-full border border-forest-200 px-5 py-2.5 text-sm font-medium text-forest-800 transition-colors hover:border-forest-950 hover:bg-forest-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
    >
      {label}
    </a>
  );
}
