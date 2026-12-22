import { CHECKED, type Lang } from "./content";
import { Photo } from "./photo";

type Item = { name: string; text: string; src: string; href: string; src2?: string; href2?: string };

const WB = "https://www.worldbank.org/en/news/press-release/2026/06/30/burkina-faso-world-bank-calls-for-economic-resilience-to-become-a-sustainable-drive-of-jobs-and-opportunity";
const CEREAL = "https://lefaso.net/Burkina-Une-production-cerealiere-de-pres-de-6-millions-de-tonnes-enregistree";
const CASHEW = "https://lefaso.net/spip.php?article143225";
const MANGO = "https://journaldufaso.com/mangue-sechee-burkina-exportation-bio/";
const TOMATO = "https://www.agenceecofin.com/actualites-agro/0212-123953-le-burkina-faso-renforce-sa-capacite-de-transformation-de-tomate";
const SHEA = "https://afrive.info/transformation-locale-le-burkina-faso-suspend-de-lexportation-de-karite/";
const CATTLE = "https://www.agenceecofin.com/actualites-agro/1205-138350-le-burkina-faso-suspend-les-exportations-de-betail";
const GOLD = "https://www.ecofinagency.com/news/0711-60591-burkina-faso-wins-s-p-upgrade-as-interest-bill-heads-to-10-of-revenue";
const REFINERY = "https://fr.apanews.net/news/burkina-premiere-raffinerie-dor-inauguree-a-ouagadougou/";
const SAMAO = "https://burkina24.com/?p=451344";
const SAMAOCLIP = "https://www.tiktok.com/@adiaexplores/video/7554133408969067787";
const GOLDRULE = "https://www.ecofinagency.com/public-management/2602-45210-burkina-faso-suspends-artisanal-gold-exports-to-tackle-illicit-trade-clean-up-sector";
const ECOFIN = "https://www.ecofinagency.com/news/0510-59458-world-bank-sets-burkina-faso-priorities-for-2026-2031-around-health-power-and-farming";
const TEXTILE = "https://allafrica.com/stories/202612070545.html";
const ZAFARA = "https://burkina24.com/2025/11/17/burkina-faso-zafara-plazza-le-futur-visage-de-la-sonatur-a-ouaga-2000/";
const ZAFARACLIP = "https://www.facebook.com/reel/1573603714533513";
const ROADS = "https://www.moussonews.com/jeppc-2026-routes-logements-ponts-le-bilan-du-ministere-de-la-construction-de-la-patrie/";
const MEDS = "https://lefaso.net/spip.php?article146948";
const DATA = "https://lefaso.net/spip.php?article143948";
const SIAO = "https://burkina24.com/2026/11/07/siao-2026-clap-de-fin-sur-une-note-positive-rendez-vous-pris-du-27-octobre-au-5-novembre-2028-pour-la-19e-edition/";
const HAT = "https://www.wakatsera.com/?p=67353";
const FESPACO = "https://fespaco.bf";
const TRADE = "https://www.fasoamazone.net/2026/02/12/burkina-faso-conseil-des-ministres-du-jeudi-12-fevrier-2026/";
const PERMIT = "https://lefaso.net/spip.php?article150981";

const T: Record<Lang, { moveTitle: string; moveLead: string; move: { name: string; items: Item[] }[]; economy: string; visitNote: string; ruleTitle: string; ruleLead: string; rules: Item[]; weekTitle: string; weekLead: string; week: { name: string; text: string }[]; source: string; checked: string }> = {
  en: {
    moveTitle: "What is moving",
    moveLead: "The sectors that are growing, and the ones you find nowhere else. Each has its source, so you can check for yourself.",
    economy: "The economy grew by an estimated 5.3% in 2025, up from 4.8% in 2024. The World Bank also points to continuing security problems.",
    visitNote: "Some of these sites are in areas where we may not be able to take you. We tell you before you book.",
    move: [
      { name: "Agribusiness", items: [
        { name: "Cereals", text: "About 5.8 million tonnes harvested in 2026. That is less than the year before, after dry spells and pests. Farming is a national priority, from water to rice mills.", src: "leFaso.net, December 2026", href: CEREAL },
        { name: "Cashew nuts", text: "A factory opened in Bobo-Dioulasso in December 2025. It is planned for 150,000 tonnes a year, with 30,000 running at the opening.", src: "leFaso.net", href: CASHEW },
        { name: "Dried mango", text: "About 5,000 tonnes of organic dried mango went to Europe and North America in 2025.", src: "Journal du Faso", href: MANGO },
        { name: "Tomatoes", text: "A factory in Bobo-Dioulasso can turn 6 tonnes of tomatoes an hour into paste. The country still imported 23,600 tonnes of paste in 2022.", src: "Agence Ecofin", href: TOMATO },
        { name: "Shea butter", text: "In September 2024 the government suspended exports of raw shea kernels, so that local factories have enough to process.", src: "AfriVe, September 2024", href: SHEA },
        { name: "Livestock and meat", text: "Live cattle exports were suspended in May 2026. Modern slaughterhouses are being built, so the value is moving from live animals to meat.", src: "Agence Ecofin, May 2026", href: CATTLE },
      ] },
      { name: "Gold, energy and industry", items: [
        { name: "Gold", text: "90.7 tonnes produced in 2025, about 90% of the country's exports. The first national refinery opened in Ouagadougou in September 2026.", src: "Ecofin Agency, November 2026", href: GOLD, src2: "APA News", href2: REFINERY },
        { name: "SAMAO, the mining week", text: "The region's mining sector meets in Ouagadougou. Last held in September 2026. We can time your visit around the next one.", src: "Burkina24", href: SAMAO, src2: "2025 clip, TikTok", href2: SAMAOCLIP },
        { name: "Electricity and solar", text: "Only about 34% of people had electricity in 2024. The need is large, at home and at work.", src: "Ecofin Agency, October 2026", href: ECOFIN },
        { name: "Cotton and clothing", text: "A 17 billion CFA franc textile factory, owned by the army, opened in Bobo-Dioulasso in September 2026. Most cotton still leaves the country raw.", src: "allAfrica, December 2026", href: TEXTILE },
        { name: "Roads and housing", text: "The government reports 340 km of city roads paved and 1,515 homes built.", src: "Mousso News, October 2026", href: ROADS },
        { name: "Zafara Plazza, Ouaga 2000", text: "A 20-floor tower is going up near the National Heroes Monument, with a hotel, apartments, offices and shops. The state land company, SONATUR, is building it with Reliance West Africa. We can plan a site visit.", src: "Burkina24, November 2025", href: ZAFARA, src2: "Clip by INOVE créa, Facebook", href2: ZAFARACLIP },
        { name: "Medicines", text: "A local factory makes paracetamol, ibuprofen and malaria treatments, and plans injectables and vaccines.", src: "leFaso.net, June 2026", href: MEDS },
        { name: "Digital", text: "Two public data centres opened in Ouagadougou in January 2026, to keep the country's data at home.", src: "leFaso.net, January 2026", href: DATA },
      ] },
      { name: "Only in Burkina", items: [
        { name: "The craft fair, SIAO", text: "More than 6,000 exhibitors from about thirty countries came to Ouagadougou in 2026. The next one is from 27 October to 5 November 2028.", src: "Burkina24, November 2026", href: SIAO },
        { name: "Protected know-how", text: "The Saponé hat is the country's first protected geographical name. Faso dan fani, the national woven cotton, has its own label.", src: "Wakat Séra", href: HAT },
        { name: "Cinema", text: "FESPACO brings African film to Ouagadougou every two years: directors, producers, buyers and crews in one city. Next: 20–27 March 2027.", src: "FESPACO", href: FESPACO },
      ] },
    ],
    ruleTitle: "What can stop a project",
    ruleLead: "Better to know before you buy a ticket. Ask a lawyer or a notary how these rules apply to you.",
    rules: [
      { name: "Retail shops", text: "Since February 2026, retail trade is reserved for Burkinabè, nationals of Mali and Niger, and Africans whose country gives Burkinabè the same right.", src: "Cabinet report, 12 February 2026", href: TRADE },
      { name: "Buying from farmers", text: "The same decree bans foreigners from buying crops directly from the producers.", src: "Cabinet report, 12 February 2026", href: TRADE },
      { name: "Exporting raw products", text: "Cashew nuts, shea kernels, sesame, fresh mango, cotton, cereals and many others need a special export permit.", src: "leFaso.net, November 2026", href: PERMIT },
      { name: "Private gold deals", text: "Export permits for small-scale gold were suspended in 2024, and miners were told to sell to the state company, SONASP. If someone offers you cheap gold, walk away.", src: "Ecofin Agency, February 2024", href: GOLDRULE },
    ],
    weekTitle: "What a visit can look like",
    weekLead: "An example for five working days. We build yours around your project.",
    week: [
      { name: "Monday", text: "Arrival, rest, then a first talk about your project and the week ahead." },
      { name: "Tuesday", text: "The investment agency, then a notary for land and contracts." },
      { name: "Wednesday", text: "Workshops, farms or businesses in your sector, in and around Ouagadougou." },
      { name: "Thursday", text: "Meetings with possible suppliers, clients or partners, with your interpreter." },
      { name: "Friday", text: "Company registration questions, second visits, and a review of what you learned." },
    ],
    source: "Source", checked: "Checked on",
  },
  fr: {
    moveTitle: "Ce qui bouge",
    moveLead: "Les secteurs qui grandissent, et ceux qu'on ne trouve nulle part ailleurs. Chacun a sa source, pour que vous puissiez vérifier.",
    economy: "L'économie a progressé d'environ 5,3 % en 2025, contre 4,8 % en 2024. La Banque mondiale rappelle aussi que les problèmes de sécurité continuent.",
    visitNote: "Certains de ces sites sont dans des zones où nous ne pourrons peut-être pas vous emmener. Nous vous le disons avant votre réservation.",
    move: [
      { name: "L'agrobusiness", items: [
        { name: "Les céréales", text: "Environ 5,8 millions de tonnes récoltées en 2026. C'est moins que l'année précédente, après la sécheresse et les ravageurs. L'agriculture est une priorité nationale, de l'eau aux rizeries.", src: "leFaso.net, décembre 2026", href: CEREAL },
        { name: "La noix de cajou", text: "Une usine a ouvert à Bobo-Dioulasso en décembre 2025. Elle est prévue pour 150 000 tonnes par an, dont 30 000 en service à l'ouverture.", src: "leFaso.net", href: CASHEW },
        { name: "La mangue séchée", text: "Environ 5 000 tonnes de mangue séchée bio sont parties vers l'Europe et l'Amérique du Nord en 2025.", src: "Journal du Faso", href: MANGO },
        { name: "La tomate", text: "Une usine de Bobo-Dioulasso peut transformer 6 tonnes de tomates par heure en concentré. Le pays en importait encore 23 600 tonnes en 2022.", src: "Agence Ecofin", href: TOMATO },
        { name: "Le beurre de karité", text: "En septembre 2024, le gouvernement a suspendu l'export des amandes brutes, pour que les usines locales aient de quoi transformer.", src: "AfriVe, septembre 2024", href: SHEA },
        { name: "L'élevage et la viande", text: "L'export de bétail vivant a été suspendu en mai 2026. Des abattoirs modernes sont en construction : la valeur passe de l'animal vivant à la viande.", src: "Agence Ecofin, mai 2026", href: CATTLE },
      ] },
      { name: "L'or, l'énergie et l'industrie", items: [
        { name: "L'or", text: "90,7 tonnes produites en 2025, soit environ 90 % des exportations du pays. La première raffinerie nationale a ouvert à Ouagadougou en septembre 2026.", src: "Agence Ecofin, novembre 2026", href: GOLD, src2: "APA News", href2: REFINERY },
        { name: "La SAMAO, semaine des mines", text: "Le secteur minier de la région se retrouve à Ouagadougou. Dernière édition : septembre 2026. Nous pouvons caler votre visite sur la prochaine.", src: "Burkina24", href: SAMAO, src2: "vidéo de 2025, TikTok", href2: SAMAOCLIP },
        { name: "L'électricité et le solaire", text: "Environ 34 % seulement de la population avait l'électricité en 2024. Le besoin est grand, à la maison comme au travail.", src: "Agence Ecofin, octobre 2026", href: ECOFIN },
        { name: "Le coton et l'habillement", text: "Une usine textile de 17 milliards de FCFA, qui appartient à l'armée, a ouvert à Bobo-Dioulasso en septembre 2026. L'essentiel du coton part encore brut.", src: "allAfrica, décembre 2026", href: TEXTILE },
        { name: "Les routes et le logement", text: "Le gouvernement annonce 340 km de voies urbaines bitumées et 1 515 logements construits.", src: "Mousso News, octobre 2026", href: ROADS },
        { name: "Zafara Plazza, Ouaga 2000", text: "Une tour de 20 étages sort de terre près du Monument des héros nationaux, avec un hôtel, des appartements, des bureaux et des commerces. La SONATUR, société publique d'aménagement, la construit avec Reliance West Africa. Nous pouvons prévoir une visite du site.", src: "Burkina24, novembre 2025", href: ZAFARA, src2: "vidéo d'INOVE créa, Facebook", href2: ZAFARACLIP },
        { name: "Les médicaments", text: "Une usine locale fabrique du paracétamol, de l'ibuprofène et des antipaludiques, et prévoit des injectables et des vaccins.", src: "leFaso.net, juin 2026", href: MEDS },
        { name: "Le numérique", text: "Deux centres de données publics ont ouvert à Ouagadougou en janvier 2026, pour garder les données du pays sur place.", src: "leFaso.net, janvier 2026", href: DATA },
      ] },
      { name: "Unique au Burkina", items: [
        { name: "Le salon de l'artisanat, SIAO", text: "Plus de 6 000 exposants d'une trentaine de pays sont venus à Ouagadougou en 2026. Le prochain a lieu du 27 octobre au 5 novembre 2028.", src: "Burkina24, novembre 2026", href: SIAO },
        { name: "Des savoir-faire protégés", text: "Le chapeau de Saponé est la première indication géographique protégée du pays. Le faso dan fani, le coton tissé national, a son propre label.", src: "Wakat Séra", href: HAT },
        { name: "Le cinéma", text: "Tous les deux ans, le FESPACO réunit le cinéma africain à Ouagadougou : réalisateurs, producteurs, acheteurs et techniciens dans une même ville. Prochaine édition : du 20 au 27 mars 2027.", src: "FESPACO", href: FESPACO },
      ] },
    ],
    ruleTitle: "Ce qui peut bloquer un projet",
    ruleLead: "Mieux vaut le savoir avant d'acheter un billet. Demandez à un avocat ou à un notaire comment ces règles s'appliquent à vous.",
    rules: [
      { name: "Les boutiques", text: "Depuis février 2026, le commerce de détail est réservé aux Burkinabè, aux Maliens, aux Nigériens et aux Africains dont le pays accorde le même droit aux Burkinabè.", src: "Compte rendu du Conseil des ministres, 12 février 2026", href: TRADE },
      { name: "L'achat aux producteurs", text: "Le même décret interdit aux étrangers d'acheter les récoltes directement aux producteurs.", src: "Compte rendu du Conseil des ministres, 12 février 2026", href: TRADE },
      { name: "L'export de produits bruts", text: "Noix de cajou, amandes de karité, sésame, mangue fraîche, coton, céréales et bien d'autres exigent une autorisation spéciale d'exportation.", src: "leFaso.net, novembre 2026", href: PERMIT },
      { name: "L'or vendu en privé", text: "Les permis d'exporter l'or artisanal ont été suspendus en 2024, et les mineurs orientés vers la société d'État, la SONASP. Si quelqu'un vous propose de l'or pas cher, refusez.", src: "Agence Ecofin, février 2024", href: GOLDRULE },
    ],
    weekTitle: "À quoi peut ressembler une visite",
    weekLead: "Un exemple sur cinq jours ouvrés. Nous construisons la vôtre autour de votre projet.",
    week: [
      { name: "Lundi", text: "Arrivée, repos, puis un premier échange sur votre projet et la semaine." },
      { name: "Mardi", text: "L'agence des investissements, puis un notaire pour le foncier et les contrats." },
      { name: "Mercredi", text: "Des ateliers, des fermes ou des entreprises de votre secteur, à Ouagadougou et tout autour." },
      { name: "Jeudi", text: "Des rendez-vous avec de possibles fournisseurs, clients ou partenaires, avec votre interprète." },
      { name: "Vendredi", text: "Les questions de création d'entreprise, les secondes visites, et le bilan de la semaine." },
    ],
    source: "Source", checked: "Vérifié le",
  },
};

function List({ items, label, cols, muted }: { items: Item[]; label: string; cols: string; muted: string }) {
  return (
    <dl className={`grid sm:grid-cols-2 ${cols} gap-x-10 mt-6`}>
      {items.map((p) => (
        <div key={p.name} className="py-5" style={{ borderTop: "1px solid var(--rule)" }}>
          <dt className="font-bold text-lg">{p.name}</dt>
          <dd className="mt-1" style={{ color: muted }}>{p.text}
            <a className="block mt-2 py-1 text-sm underline underline-offset-4" href={p.href} target="_blank" rel="noopener noreferrer">{label}: {p.src}</a>
            {p.href2 && <a className="block py-1 text-sm underline underline-offset-4" href={p.href2} target="_blank" rel="noopener noreferrer">{label}: {p.src2}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function InvestMore({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <section id="moving" style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
        <div className="wrap sec">
          <h2>{t.moveTitle}</h2>
          <p className="lead text-lg mt-4">{t.moveLead}</p>
          <p className="lead mt-4">{t.economy} <a className="underline underline-offset-4" href={WB} target="_blank" rel="noopener noreferrer">{lang === "fr" ? "Banque mondiale, juin 2026" : "World Bank, June 2026"}</a></p>
          {t.move.map((g) => (
            <div key={g.name} className="mt-12">
              <h3 className="text-2xl" style={{ color: "var(--laterite)" }}>{g.name}</h3>
              <List items={g.items} label={t.source} cols="lg:grid-cols-3" muted="var(--muted)" />
            </div>
          ))}
          <p className="lead mt-6 font-bold">{t.visitNote}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {(["or", "maraichage", "cereales"] as const).map((id) => <Photo key={id} id={id} lang={lang} ratio="4 / 3" sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" />)}
          </div>
        </div>
      </section>
      <section id="rules" style={{ background: "var(--black)", color: "#fff" }}>
        <div className="wrap sec">
          <h2>{t.ruleTitle}</h2>
          <p className="lead text-lg mt-4">{t.ruleLead}</p>
          <List items={t.rules} label={t.source} cols="lg:grid-cols-4" muted="#fff" />
          <p className="mt-6 font-bold" style={{ color: "var(--millet)" }}>{t.checked} {CHECKED[lang]}.</p>
        </div>
      </section>
      <section id="week" className="wrap sec">
        <h2>{t.weekTitle}</h2>
        <p className="lead text-lg mt-4">{t.weekLead}</p>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 mt-8">
          {t.week.map((d) => (
            <div key={d.name} className="py-5" style={{ borderTop: "1px solid var(--rule)" }}>
              <dt className="font-bold text-lg" style={{ color: "var(--laterite)" }}>{d.name}</dt>
              <dd className="mt-1">{d.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
