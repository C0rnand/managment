/**
 * Zdroj textov pre PDF 9. zadania (Marketing): cieľová skupina, marketingová stratégia,
 * grafický propagačný výstup a guerilla marketing. Web tieto texty nepoužíva – na webe je len
 * tlačidlo „Otvoriť PDF“ (components/PdfDownloads.tsx). Mená a roly členov tímu sa preberajú
 * z lib/businessCaseContent.ts.
 *
 * Ide o koncept: nápoj sa podľa business case nevyrába, kampaň preto propaguje značku
 * a web s ukážkovými objednávkami. Čísla v KPI sú ciele, nie výsledky.
 */
import { TEAM } from "./businessCaseContent";

export const META = {
  kicker: "9. zadanie",
  title: "Marketing",
  statusLine: "stav k 1. 12. 2026",
  lead:
    "Marketingový návrh pre Tatra Budič (TABU): cieľová skupina, jedna marketingová stratégia, grafický propagačný výstup a guerilla nápad. Ide o koncept – nápoj sa nevyrába (pozri business case), preto kampaň propaguje značku a web s ukážkovými objednávkami.",
};

export const SUMMARY = {
  label: "Výsledok v skratke",
  title: "Tatry vstávajú o piatej. A ty?",
  text:
    "Cielime na dospelých vysokoškolákov pred skúškovým obdobím a v kampani „Tatranský budíček“ ich oslovujeme cez Instagram a TikTok s pomocou malých tvorcov z outdoor a študentského prostredia. Hlavná myšlienka je kontrast ráno v horách verzus ráno pred skúškou. Guerilla nápad: papierová záveska „Nerušiť / Prebuď sa ako Tatry“ na dvere izieb na internáte.",
};

export { TEAM };

// ---------------------------------------------------------------------------
// A. Cieľová skupina
// ---------------------------------------------------------------------------

export const TARGET = {
  title: "Cieľová skupina",
  lead:
    "Primárna skupina: vysokoškoláci vo veku 19 – 26 rokov, ktorí sa učia večer alebo v noci a majú vzťah k horám. Ide o dospelých – kampaň nemieri na osoby mladšie ako 18 rokov.",
  persona: {
    label: "Typický zákazník (vymyslená persona, nie reálna osoba)",
    name: "Martin, 21 rokov",
    text:
      "Študuje na vysokej škole mimo domova a býva na internáte alebo v podnájme. V skúškovom a pri termínoch zadaní sedí do noci a ráno má cvičenie o ôsmej. Cez víkend ide do hôr – turistika, bicykel, v zime lyže. Rozpočet má obmedzený (brigáda, štipendium), preto porovnáva ceny a viac verí kamarátom než reklame.",
  },
  columns: [
    {
      title: "Demografia",
      items: [
        "Vek 19 – 26 rokov, všetky pohlavia",
        "Vysokoškoláci (bakalárske a magisterské štúdium), Slovensko",
        "Bývanie: internát, podnájom alebo doma u rodičov",
        "Obmedzený príjem: brigáda, štipendium, rodičia",
      ],
    },
    {
      title: "Psychografia",
      items: [
        "Záujmy: turistika a hory, cyklistika, lyžovanie, fitness, gaming, festivaly",
        "Hodnoty: domáce a regionálne veci, prírodné zloženie, autentickosť",
        "Potreba: energia a sústredenie na štúdium aj ráno pred skúškou",
        "Hľadá značku s lokálnym príbehom namiesto anonymnej globálnej",
      ],
    },
    {
      title: "Správanie",
      items: [
        "Denne na Instagrame, TikToku a YouTube; ročníkové skupiny na Facebooku a Messengeri",
        "Najviac online večer (21:00 – 01:00), pri učení a v skúškovom",
        "Rozhoduje sa podľa odporúčania spolužiakov a tvorcov, nie podľa klasickej reklamy",
        "Energetické nápoje už pije: 46,5 % študentov EUBA (prieskum 2017/18, n = 400)",
      ],
    },
  ],
  note:
    "Údaj 46,5 % pochádza z prieskumu Ekonomickej univerzity v Bratislave (zdroj je v business case). Ostatné opisy správania sú predpoklady tímu, nie vlastný prieskum – kampaň ich overí cez KPI.",
  reach: {
    title: "Kde ich oslovíme",
    rows: [
      {
        type: "Online",
        where: "Instagram Reels a Stories, TikTok",
        why: "Hlavný kanál; rovnaké krátke videá idú na oboch sieťach.",
      },
      {
        type: "Online",
        where: "Ročníkové a študentské skupiny na Facebooku a Messengeri, študentské spolky",
        why: "Tu sa študenti pýtajú na skúšky a zdieľajú tipy; príspevok môže zdieľať člen skupiny.",
      },
      {
        type: "Online",
        where: "Outdoor a študentskí tvorcovia (turistika, bicykel, život na internáte)",
        why: "Ich publikum je presne naša cieľovka a tvorcovia pôsobia dôveryhodnejšie ako značka.",
      },
      {
        type: "Fyzicky",
        where: "Internáty a študovne, univerzitné knižnice, nástenky a kaviarne pri škole",
        why: "Miesta, kde cieľovka trávi skúškové; plagát a záveska sú na očiach v správnej chvíli.",
      },
      {
        type: "Fyzicky",
        where: "Východiská túr v Tatrách (napr. Štrbské Pleso, Tatranská Lomnica)",
        why: "Spája značku s horami; vhodné pre fotky a príbehy do výzvy #TatraBudič.",
      },
      {
        type: "Podujatia",
        where: "Študentské dni, juvenálie, outdoor a bežecké podujatia",
        why: "Veľa cieľovky na jednom mieste; vhodné až pri reálnom produkte.",
      },
    ],
  },
  secondary:
    "Sekundárna skupina na neskôr: outdoor nadšenci vo veku 22 – 30 rokov (turisti, bikeri, skialpinisti). Kampaň na nich zatiaľ nemieri.",
};

// ---------------------------------------------------------------------------
// B. Marketingová stratégia
// ---------------------------------------------------------------------------

export const STRATEGY = {
  title: "Marketingová stratégia: Tatranský budíček",
  lead:
    "Jedna stratégia: organický obsah na Instagrame a TikToku, ktorý rozširujú malí tvorcovia z prostredia cieľovky a výzva #TatraBudič. Ide o kombináciu sociálnych sietí a vplyvového marketingu s nulovým povinným rozpočtom.",
  goal:
    "Cieľ: dostať značku do povedomia cieľovej skupiny a priviesť ju na web na ukážkovú objednávku.",
  idea: {
    title: "Hlavná myšlienka",
    text:
      "„Tatry vstávajú o piatej. A ty?“ – ráno v horách verzus ráno pred skúškou. Slovo „budič“ máme priamo v názve značky, takže nápad sa vysvetľuje sám a dá sa povedať jednou vetou.",
  },
  steps: [
    {
      title: "Obsahový základ",
      text:
        "3 – 4 krátke videá týždenne (Instagram aj TikTok): svitanie nad Tatrami a „skúškový deň“ podľa príchute – Classic ráno pred skúškou, Exotic knižnica do polnoci, Tropical víkend v horách.",
    },
    {
      title: "Malí tvorcovia",
      text:
        "3 – 5 študentských a outdoor tvorcov s malým, no aktívnym publikom (rádovo tisíce sledovateľov) natočí vlastný „budíček“. Spolupráca je výmenou za obsah, nie za honorár.",
    },
    {
      title: "Výzva #TatraBudič",
      text:
        "Študenti pridajú fotku alebo video svojho rána. Najlepšie príspevky zdieľame a značíme; autor dostane odkaz na ukážkovú objednávku.",
    },
    {
      title: "Prepojenie na web",
      text:
        "Odkaz v profile vedie na web TABU a ukážkovú objednávku. Návštevy z kampane odlíšime odkazom s označením zdroja.",
    },
  ],
  timeline: {
    title: "Časový rámec",
    text:
      "4 týždne pred a počas skúškového obdobia (napr. január – február 2027): 1. týždeň rozbeh (plagát, prvé videá), 2. – 3. týždeň tvorcovia a výzva, 4. týždeň vyhodnotenie a rozhodnutie, čo opakovať.",
  },
  whyTitle: "Prečo je táto stratégia vhodná",
  why: [
    {
      title: "Dosah",
      text: "Cieľovka je denne na Instagrame a TikToku, takže ju zasiahneme tam, kde už je.",
    },
    {
      title: "Cena",
      text: "Stačí čas tímu. Televízia, billboardy ani Google Ads sa pre neznámu značku bez rozpočtu nehodia.",
    },
    {
      title: "Dôvera",
      text: "Predpokladáme, že študenti viac veria rovesníkom než reklame; tvorca z ich prostredia pôsobí autenticky.",
    },
    {
      title: "Príbeh",
      text: "Hory a „budíček“ sa zmestia do 10 sekúnd videa a odlišujú nás od bežných energetických nápojov.",
    },
    {
      title: "Merateľnosť",
      text: "Vidíme zobrazenia, uloženia, použitia hashtagu aj návštevy webu a ukážkové objednávky.",
    },
  ],
  kpiTitle: "Ciele kampane za 4 týždne (orientačné ciele, nie výsledky)",
  kpi: [
    { value: "15 000", label: "zobrazení videí" },
    { value: "30", label: "príspevkov s #TatraBudič" },
    { value: "500", label: "návštev webu z kampane" },
    { value: "30", label: "ukážkových objednávok" },
  ],
  kpiNote:
    "Po 2. týždni porovnáme čísla s cieľmi a upravíme obsah; ak žiadne video nedosiahne polovicu cieľa, zmeníme formát.",
  budget:
    "Rozpočet: 0 € povinne; voliteľne do 50 € na podporu najlepšieho videa cez Meta Ads. Pri reálnom spustení by pribudli produktové balíčky pre tvorcov.",
  rulesTitle: "Pravidlá komunikácie",
  rules: [
    "Len dospelí: kampaň nemieri na osoby mladšie ako 18 rokov a neobjavujeme sa v obsahu pre deti.",
    "Len tvrdenia z obalu (Prírodná sila Tatier; guarana, zelený čaj, alpské byliny) – žiadne zdravotné tvrdenia ani sľuby výkonu (riziko R7 v 7. zadaní).",
    "Na materiáloch je poznámka o kofeíne a že ide o školský koncept.",
  ],
  roles: {
    title: "Kto by to robil (návrh podľa rolí v tíme)",
    items: [
      { who: "Vladyslav Humenetskyi (Design / Creative)", what: "vizuály a videá" },
      { who: "Richard Baran (Team Lead)", what: "harmonogram a koordinácia" },
      { who: "Maximilián Rastislav Petrič (Analysis)", what: "oslovenie tvorcov, vyhodnotenie KPI" },
      { who: "Bohdan Titenko (Development)", what: "odkaz na web a sledovanie návštev" },
    ],
  },
};

// ---------------------------------------------------------------------------
// C. Grafický propagačný výstup
// ---------------------------------------------------------------------------

export const VISUAL = {
  title: "Grafický propagačný výstup",
  lead:
    "Pripravili sme plagát A3 a sériu 4 príspevkov na Instagram (formát 4:5, 1080 × 1350 px). Obe časti rozvíjajú jednu myšlienku z kampane. Web TABU sa za propagačný výstup nepočíta.",
  poster: {
    title: "Plagát „Tatry vstávajú o piatej. A ty?“",
    text:
      "Formát A3 na výšku. Nadpis je otázka na čitateľa, hodiny 05:00 ukazujú „budíček“ a za tromi plechovkami vychádza slnko nad tatranským hrebeňom. Plechovky stoja v popredí ako tri štíty. Spodná časť nesie názov, zloženie z obalu, výzvu na ukážkovú objednávku a #TatraBudič. Plagát visí na internátoch, v knižniciach a na nástenkách; rovnaký vizuál ide aj na sociálne siete.",
  },
  carousel: {
    title: "Séria 4 príspevkov na Instagram",
    text:
      "Prvý príspevok je háčik („Tatry vstávajú o piatej. A ty?“), ďalšie tri spájajú každú príchuť s jednou situáciou zo života študenta: Classic – skúška o ôsmej, Exotic – knižnica do polnoci, Tropical – víkend v horách. Posledný príspevok vedie na ukážkovú objednávku.",
  },
  why: {
    title: "Prečo sedí na cieľovku",
    items: [
      "Oslovuje ju priamo („A ty?“) a hovorí o situáciách, ktoré poznajú: skúška, knižnica, víkend v horách.",
      "Krátke texty a veľké písmo sú čitateľné na mobile aj na plagáte z diaľky.",
      "Farby sú z obalu (tmavá zelená, zlatá, smaragd) doplnené o farby svitania, takže značka je hneď spoznateľná.",
    ],
  },
  ai: {
    title: "Použitie generatívnej AI",
    rows: [
      {
        tool: "Claude (Anthropic)",
        purpose:
          "Návrh konceptu kampane, sloganov a textov; zostavenie plagátu, príspevkov a závesky ako grafiky v HTML/CSS a export do PNG/PDF.",
      },
      {
        tool: "Bez obrazového AI generátora",
        purpose:
          "Hory, hviezdy, slnko a lúče sú nakreslené kódom (vektorová grafika), nie vygenerované obrazovým modelom.",
      },
      {
        tool: "Podklady tímu",
        purpose:
          "Obrázky plechoviek a značka pochádzajú z fázy brandingu projektu TABU (pozri sekciu Produkt na webe).",
      },
    ],
    note:
      "Nápad vychádza zo zadania a z názvu značky; konečné rozhodnutie o smere, texte a použití robí tím.",
  },
};

// ---------------------------------------------------------------------------
// D. Guerilla marketing
// ---------------------------------------------------------------------------

export const GUERILLA = {
  title: "Guerilla marketing: záveska „Nerušiť“",
  lead:
    "Nízkonákladová forma propagácie na neočakávanom mieste: papierová záveska na kľučku dverí izby na internáte, ktorá vyzerá ako hotelové „Nerušiť“, no po otočení z nej je budíček.",
  how: {
    title: "Ako to funguje",
    steps: [
      "Tím vyrobí približne 200 závesiek z kartónu (veľkosť 90 × 240 mm, otvor na kľučku).",
      "S povolením správy internátu alebo študentskej rady ich večer pred prvým skúškovým týždňom zavesíme na kľučky izieb.",
      "Predná strana: „NERUŠIŤ – Učím sa do rána. Skúška o 8:00.“ a pokyn „Ráno ma otoč“.",
      "Zadná strana: „Prebuď sa ako Tatry.“ s plechovkou, #TatraBudič a odkazom na ukážkovú objednávku.",
      "Ráno študent závesku otočí, ofotí a pridá na Stories s #TatraBudič – tým sa naviaže na výzvu zo stratégie.",
    ],
  },
  where: {
    title: "Kde sa realizuje",
    text:
      "Na internátoch a v študovniach univerzity, výlučne s povolením správcu budovy. Závesky sa len zavesia na kľučky, nič sa nelepí ani nemaľuje a po akcii ich vyzbierame.",
  },
  why: {
    title: "Prečo by mohla byť účinná",
    items: [
      "Prekvapí: študent nájde reklamu na vlastných dverách, kde ju nečaká, a prvá strana vyzerá ako obyčajné „Nerušiť“.",
      "Je zábavná a zdieľateľná: otočenie ráno je malý vtip, ktorý sa dá vyfotiť.",
      "Zasiahne presne cieľovku v správnom čase – v skúškovom, keď sa učí do noci.",
      "Je lacná: v rámci rádovo desiatok eur za tlač a materiál (orientačný odhad).",
    ],
  },
  measure:
    "Vyhodnotenie: počet príspevkov s #TatraBudič z internátov a návštevy webu z odkazu na zadnej strane.",
  risks: [
    "Povolenie správy internátu je podmienka – bez neho sa akcia nerealizuje.",
    "Rozdávame len papierové závesky, žiadne nápoje.",
    "Na tlačenej verzii bude drobná poznámka o kofeíne a že ide o školský koncept.",
  ],
};
