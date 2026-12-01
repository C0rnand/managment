/**
 * Zdroj textov pre PDF 8. zadania (Komunikačný plán): zainteresované strany, spôsob komunikácie
 * a komunikačná matica. Web tieto texty nepoužíva – na webe je len tlačidlo „Otvoriť PDF“
 * (components/PdfDownloads.tsx). Mená a roly členov tímu sa preberajú z lib/businessCaseContent.ts,
 * termíny a stav projektu z lib/schedule.ts (koniec projektu 15. 12. 2026).
 *
 * Plán sa týka riadenia projektu a výmeny informácií medzi zainteresovanými stranami, nie
 * reklamnej komunikácie – tú rieši až zadanie o marketingu.
 */
import { TEAM } from "./businessCaseContent";

export type Level = "high" | "medium" | "low";

export const LEVEL_LABEL: Record<Level, string> = {
  high: "vysoký",
  medium: "stredný",
  low: "nízky",
};

export interface Person {
  name: string;
  role: string;
}

/** "Maximilián Rastislav Petrič" → "M. R. Petrič" */
function shortName(name: string): string {
  const parts = name.split(" ");
  const surname = parts[parts.length - 1];
  return [...parts.slice(0, -1).map((part) => `${part[0]}.`), surname].join(" ");
}

/** Roly v tíme – rovnaké osoby a roly ako v ostatných zadaniach. */
export const PM: Person = TEAM[0];
export const ANALYST: Person = TEAM[1];
export const DEV: Person = TEAM[2];
export const DESIGNER: Person = TEAM[3];

export const META = {
  kicker: "8. zadanie",
  title: "Komunikačný plán",
  statusLine: "stav k 1. 12. 2026",
  lead:
    "Plán určuje, kto komu, čo, akým nástrojom a ako často oznamuje počas realizácie projektu Tatra Budič (TABU), ktorý končí 15. 12. 2026. Týka sa riadenia projektu, nie reklamnej komunikácie – tú rieši až zadanie o marketingu.",
};

export const SUMMARY = {
  label: "Výsledok v skratke",
  title: "Jeden pravidelný rytmus pre tím a jasné pravidlá pre všetkých ostatných",
  text:
    "Tím sa stretáva raz týždenne na 15 – 20 minút a všetko ostatné vybavuje cez kanban tabuľku a chat s odpoveďou do 24 hodín. Vyučujúci dostáva výstupy v termínoch zadaní, záujemca o predobjednávku odpoveď do 3 pracovných dní a externí partneri sa oslovujú len pri konkrétnej potrebe. Problémy sa eskalujú v troch krokoch.",
};

// ---------------------------------------------------------------------------
// A. Zainteresované strany
// ---------------------------------------------------------------------------

export interface Stakeholder {
  name: string;
  who: string;
  role: string;
  importance: Level;
  importanceWhy: string;
  interest: Level;
  interestWhy: string;
  needs: string;
  approach: string;
}

export const STAKEHOLDERS_SECTION = {
  title: "Zainteresované strany",
  lead:
    "Pri každej strane je uvedená jej úloha, význam (vplyv na úspech projektu), záujem a informačná potreba. Posledný stĺpec určuje, ako s ňou komunikujeme.",
  columns: ["Zainteresovaná strana", "Úloha v projekte", "Význam", "Záujem", "Informačná potreba", "Prístup"],
};

export const STAKEHOLDERS: Stakeholder[] = [
  {
    name: "Projektový tím",
    who: TEAM.map((member) => shortName(member.name)).join(", "),
    role: "Vypracúva zadania, web aj podklady. Každý člen vlastní časť úloh a rizík.",
    importance: "high",
    importanceWhy: "bez tímu projekt nevznikne",
    interest: "high",
    interestWhy: "chce odovzdať všetko do 15. 12.",
    needs: "Kto robí čo a dokedy, čo úlohu blokuje, čo sa zmenilo v harmonograme a v rizikách.",
    approach: "spolupracovať, riadiť zblízka",
  },
  {
    name: "Vyučujúci",
    who: "zadávateľ a hodnotiteľ",
    role: "Zadáva úlohy, hodnotí výstupy a odpovedá na otázky k zadaniam. V projekte je v úlohe klienta.",
    importance: "high",
    importanceWhy: "rozhoduje o hodnotení",
    interest: "medium",
    interestWhy: "sleduje viac tímov naraz",
    needs: "Zadania odovzdané v termíne, stav projektu oproti Ganttovmu diagramu, včas nahlásené problémy.",
    approach: "pravidelne informovať a konzultovať",
  },
  {
    name: "Zákazníci",
    who: "záujemcovia o predobjednávku (študenti a zamestnanci univerzity)",
    role: "Predobjednávkou ukážu, či o nápoj majú záujem (KPI projektu), a dávajú spätnú väzbu.",
    importance: "medium",
    importanceWhy: "ich dopyt overuje zmysel nápoja",
    interest: "medium",
    interestWhy: "zaujíma ich produkt, nie projekt",
    needs: "Že ide o koncept, stav ich predobjednávky a čo sa deje s ich údajmi.",
    approach: "informovať",
  },
  {
    name: "Dodávatelia a výrobca",
    who: "potenciálni, zatiaľ nezazmluvnení",
    role: "Dodali by byliny a plechovky a zabezpečili stáčanie nápoja (v SWOT uvedené ako slabá stránka).",
    importance: "high",
    importanceWhy: "bez nich nápoj nevznikne",
    interest: "low",
    interestWhy: "o projekte zatiaľ nevedia",
    needs: "Od nás presný dopyt (množstvá, špecifikácia, termíny); od nich ceny, dostupnosť a dodacie lehoty.",
    approach: "osloviť podľa potreby",
  },
  {
    name: "Sponzori a partneri",
    who: "potenciálni (univerzita, lokálni partneri)",
    role: "Mohli by financovať výrobu alebo pomôcť s dosahom. Podľa business case je výroba pre tím finančne príliš náročná.",
    importance: "high",
    importanceWhy: "financovanie je hlavná prekážka",
    interest: "low",
    interestWhy: "zatiaľ neoslovení",
    needs: "Stručný prehľad projektu, výška potrebného financovania, riziká a čo by z toho mali.",
    approach: "osloviť podľa potreby",
  },
  {
    name: "Poskytovatelia služieb",
    who: "Vercel, Supabase, GitHub",
    role: "Prevádzkujú hosting webu, databázu a repozitár v bezplatných plánoch.",
    importance: "medium",
    importanceWhy: "limity a výpadky ovplyvnia web (R3, R8)",
    interest: "low",
    interestWhy: "ide o bežných používateľov",
    needs: "My potrebujeme vedieť o upozorneniach na limity, pozastavení databázy a neúspešnom nasadení.",
    approach: "sledovať upozornenia",
  },
];

// ---------------------------------------------------------------------------
// B. Spôsob komunikácie
// ---------------------------------------------------------------------------

export const APPROACH_SECTION = {
  title: "Ako budeme komunikovať",
  lead:
    "Interná komunikácia drží tím pokope, externá zabezpečuje, aby ostatné strany dostali správne informácie v správnom čase. Pravidelné a termínové informácie posielame (push), podklady sú trvalo dostupné, aby si ich mohol každý vyhľadať sám (pull).",
};

export interface ApproachCard {
  title: string;
  tag: string;
  items: { label: string; text: string }[];
}

export const APPROACH: ApproachCard[] = [
  {
    title: "Interná komunikácia v tíme",
    tag: "Push & Pull",
    items: [
      {
        label: "Týždenná porada",
        text: "Videohovor v Teams na 15 – 20 minút v pevný deň (návrh: pondelok pred cvičením). Každý povie, čo je hotové, na čom robí a čo ho blokuje. PM podľa toho upraví harmonogram a riziká.",
      },
      {
        label: "Úlohy a termíny",
        text: "Všetky úlohy sú v kanban tabuľke. Úloha, ktorá v nej nie je, sa nepovažuje za pridelenú.",
      },
      {
        label: "Priebežne",
        text: "Skupinový chat v Teams, odpoveď do 24 hodín v pracovné dni. Zmeny v kóde idú cez GitHub a pred nasadením sa pozrú na náhľade na Verceli (R8).",
      },
      {
        label: "Zápis",
        text: "Po porade 3 – 5 viet do zdieľaného dokumentu: čo sa rozhodlo, aké úlohy pribudli a kto ich robí.",
      },
    ],
  },
  {
    title: "Externá komunikácia",
    tag: "Push & Pull",
    items: [
      {
        label: "Vyučujúci",
        text: "Výstupy v termínoch zadaní cez Teams, tie isté zároveň zverejnené na webe. Otázky k zadaniam riešime na cvičení.",
      },
      {
        label: "Zákazníci",
        text: "Web (pull) ukazuje, čo je produkt a že ide o koncept (R7). Po predobjednávke príde potvrdenie a odpoveď e-mailom (push) do 3 pracovných dní s informáciou o spracovaní údajov (R6).",
      },
      {
        label: "Dodávatelia a sponzori",
        text: "Len cez jednu kontaktnú osobu, e-mailom alebo telefonátom. Každý kontakt sa zapíše do zdieľaného dokumentu, aby tím vedel, čo sa sľúbilo.",
      },
      {
        label: "Poskytovatelia služieb",
        text: "Upozornenia chodia na e-mail technického člena tímu. Ak sa týkajú termínu (limity, pozastavenie databázy – R3, neúspešné nasadenie – R8), preposiela ich do chatu.",
      },
    ],
  },
  {
    title: "Pravidlá, eskalácia a zastupovanie",
    tag: "platí pre všetkých",
    items: [
      {
        label: "Eskalácia v troch krokoch",
        text: "1. Člen tímu nahlási blokér vlastníkovi úlohy do 24 hodín. 2. Ak trvá dlhšie ako 2 dni alebo ohrozuje termín, rieši ho PM. 3. Ak ohrozuje termín odovzdania alebo koniec projektu 15. 12., PM informuje vyučujúceho.",
      },
      {
        label: "Riziká",
        text: "Nové alebo zhoršené riziko v kritickom pásme (7. zadanie) sa hlási ten istý deň a preberá sa na každej týždennej porade.",
      },
      {
        label: "Zastupovanie (R4)",
        text: "Ak je zodpovedná osoba nedostupná viac ako 2 dni, komunikáciu preberie PM. Za PM si tím zástupcu určí vopred na porade.",
      },
      {
        label: "Revízia plánu",
        text: "Na každej porade 2 minúty: fungujú kanály a frekvencie? Zmena sa zapíše do zápisu a platí hneď.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// C. Komunikačná matica (4 riadky)
// ---------------------------------------------------------------------------

export interface MatrixRow {
  stakeholder: string;
  kind: "Interná" | "Externá";
  model: string;
  subject: string;
  tools: string;
  frequency: string;
  owner: Person;
  purpose: string;
}

export const MATRIX_SECTION = {
  title: "Komunikačná matica",
  lead:
    "Prvý riadok je interná komunikácia, ďalšie tri sú externé (vedenie a klient, zákazníci, partneri a dodávatelia). Zodpovedná osoba komunikáciu zabezpečuje, a ak je nedostupná, preberá ju PM.",
  columns: [
    "Stakeholder",
    "Predmet komunikácie",
    "Forma a nástroj",
    "Frekvencia",
    "Zodpovedná osoba",
    "Účel komunikácie",
  ],
};

export const MATRIX: MatrixRow[] = [
  {
    stakeholder: "Projektový tím",
    kind: "Interná",
    model: "Push & Pull",
    subject: "Zoznam úloh a ich stav, termíny podľa Ganttovho diagramu, blokery a zmeny v rizikách.",
    tools: "Videohovor v Teams (porada), kanban tabuľka, skupinový chat v Teams.",
    frequency: "Týždenne (porada). Priebežne (kanban a chat, odpoveď do 24 h).",
    owner: PM,
    purpose:
      "Koordinovať úlohy, včas odhaliť blokery a oneskorenia a mať jeden spoločný prehľad o stave projektu.",
  },
  {
    stakeholder: "Vyučujúci (vedenie a klient)",
    kind: "Externá",
    model: "Push",
    subject: "Odovzdávané zadania, stav projektu oproti harmonogramu, otázky k zadaniam, nahlásené problémy.",
    tools: "Odovzdanie v Teams, konzultácia na cvičení, e-mail pri otázkach.",
    frequency: "Pri každom termíne zadania. Konzultácia na cvičení podľa potreby.",
    owner: PM,
    purpose:
      "Splniť požiadavky zadaní v termíne, vyjasniť nejasnosti a získať spätnú väzbu ešte pred odovzdaním.",
  },
  {
    stakeholder: "Zákazníci (záujemcovia o predobjednávku)",
    kind: "Externá",
    model: "Push & Pull",
    subject: "Čo je produkt (koncept), potvrdenie predobjednávky, spracovanie osobných údajov, otázka na spätnú väzbu.",
    tools: "Web (stav a podmienky), e-mail (potvrdenie a odpoveď).",
    frequency: "Pri každej predobjednávke, odpoveď do 3 pracovných dní.",
    owner: DESIGNER,
    purpose:
      "Overiť dopyt (predobjednávky sú KPI projektu), dať ľuďom jasnú informáciu o koncepte a získať spätnú väzbu k ponuke.",
  },
  {
    stakeholder: "Externí partneri (dodávatelia a sponzori)",
    kind: "Externá",
    model: "Push",
    subject:
      "Dopyt na ceny, dostupnosť a termíny surovín, obalov a stáčania. Stručný prehľad projektu a výšky financovania pre sponzorov.",
    tools: "Formálny e-mail, pri dohode podmienok telefonát alebo videohovor.",
    frequency: "Podľa potreby, najmenej raz pred rozhodnutím o realizácii.",
    owner: ANALYST,
    purpose:
      "Overiť predpoklady z business case a finančnej analýzy (ceny, dostupnosť, termíny) a zistiť, či sa dá prekážka financovania odstrániť.",
  },
];

export const NOTES = {
  title: "Čo plán nerieši a ako ho udržíme aktuálny",
  items: [
    {
      title: "Mimo rozsahu",
      text: "Reklamná komunikácia (kampane, sociálne siete, PR, obsah pre verejnosť) nie je súčasťou tohto plánu. Rieši ju zadanie o marketingu.",
    },
    {
      title: "Platnosť a zmeny",
      text: "Plán platí do konca projektu 15. 12. 2026. Zmenu kanála, frekvencie alebo zodpovednej osoby schvaľuje tím na týždennej porade a zapíše ju do zápisu.",
    },
  ],
};
