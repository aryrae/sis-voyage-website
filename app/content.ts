export type Lang = "en" | "fr";
export const WA = "15125768597";
export const WA_LABEL = "+1 512 576 8597";
/** The Ouagadougou number, shown beside the first one in the footer. Forms and buttons write to WA. */
export const WA_BF = "22605040096";
export const WA_BF_LABEL = "+226 05 04 00 96";
export const CHECKED = { en: "22 December 2026", fr: "22 décembre 2026" };

type Place = { name: string; text: string; /** A clip on its owner's page. */ clip?: string };
const SAMAO = "https://www.tiktok.com/@adiaexplores/video/7554133408969067787";
type Copy = {
  tagline: string;
  nav: { label: string; ouaga: string; map: string; trips: string; fespaco: string; invest: string; visa: string; plan: string };
  more: { ouaga: string; trips: string; fespaco: string; invest: string; visa: string };
  hero: { title: string; lead: string; cta: string; second: string; invest: string };
  ouaga: { title: string; lead: string; dayTitle: string; day: Place[]; groups: { name: string; items: Place[] }[]; calTitle: string; calNote: string; cal: Place[]; cta: string };
  places: { title: string; lead: string; near: string; nearList: Place[]; out: string; outNote: string; outList: Place[]; doTitle: string; doList: Place[]; tripsTitle: string; tripsLead: string; trips: { name: string; days: string[] }[]; tripsCta: string };
  care: { title: string; lead: string; stages: { when: string; items: Place[] }[] };
  fespaco: { date: string; title: string; body: string; points: string[]; cta: string };
  invest: { title: string; lead: string; items: Place[]; factsTitle: string; facts: string[]; limit: string; cta: string };
  how: { title: string; steps: Place[] };
  ready: { title: string; lead: string; checked: string; items: { q: string; a: string; link?: { label: string; href: string } }[] };
  about: { title: string; body: string[] };
  form: {
    title: string; lead: string; name: string; passport: string; passportHint: string; sector: string; sectorHint: string; from: string; when: string; people: string;
    interests: string; options: string[]; notes: string; whatsapp: string; usWarn: string; required: string;
  };
  footer: string;
};

const EVISA = "https://www.visaburkina.bf";
const FCDO = "https://www.gov.uk/foreign-travel-advice/burkina-faso";
const FRDIPLO = "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/burkina-faso/";

export const copy: Record<Lang, Copy> = {
  en: {
    tagline: "Burkina Faso, planned by Burkinabè",
    nav: { label: "Main menu", ouaga: "Ouagadougou", map: "Map", trips: "Itineraries", fespaco: "FESPACO 2027", invest: "Invest", visa: "Visa & safety", plan: "Plan my trip" },
    more: { ouaga: "Things to do in Ouagadougou", trips: "See all places and itineraries", fespaco: "Plan a FESPACO trip", invest: "See how an investor visit works", visa: "Visa, safety and health in detail" },
    hero: {
      title: "You've seen the videos. Come and see for yourself.",
      lead: "Sankara's memorial, the roads and factories going up, your roots, the masks and the music. Our team is with you from the visa form to your flight home.",
      cta: "Plan my trip",
      second: "Visa & safety first",
      invest: "I'm looking to invest",
    },
    care: {
      title: "Everything you need, in one trip",
      lead: "Most people hesitate because they don't know how things work here. That part is our job.",
      stages: [
        { when: "Before you fly", items: [
          { name: "Visa and papers", text: "We go through the e-Visa form with you, and the list of documents to carry." },
          { name: "Flights and dates", text: "Which routes reach Ouagadougou, and which dates suit what you want to see." },
          { name: "Health and insurance", text: "What to ask your doctor and your insurer, before you pay for anything." },
        ] },
        { when: "When you land", items: [
          { name: "Airport welcome", text: "Our team waits for you with your name on a sign, and takes you to your hotel." },
          { name: "SIM card and cash", text: "A working phone and CFA francs on your first day. Many places take only cash or mobile money." },
          { name: "First-day briefing", text: "Greetings, prices, taxis, photos, checkpoints: what to do and what to avoid." },
        ] },
        { when: "During your stay", items: [
          { name: "Hotel or residence", text: "Chosen and booked with you, to fit your budget. We have reduced rates at some hotels and furnished residences." },
          { name: "Car and driver", text: "You don't need to work out the roads or bargain for taxis." },
          { name: "Guide and interpreter", text: "English, French, Mooré and Dioula, so you can really talk with people." },
          { name: "Food, outings, shopping", text: "Where to eat, what to see, and a fair price at the market." },
        ] },
        { when: "If something changes", items: [
          { name: "One number to call", text: "Our team on WhatsApp for the whole trip, for a small question or a real problem." },
          { name: "A plan B", text: "If a road or an area closes, we change the programme with you." },
          { name: "The way home", text: "Your bags, your purchases and the ride to the airport." },
        ] },
      ],
    },
    ouaga: {
      title: "Ouagadougou, from sunrise to the last song",
      lead: "Ouaga is not a city you look at from a bus. You eat, you talk, you listen, you make things. Here is what fills your days.",
      dayTitle: "One day in Ouaga",
      day: [{ name: "7:00", text: "Coffee and warm bread at a street kiosk, while the city wakes up on two wheels." }, { name: "9:00", text: "Sankara memorial, before the heat." }, { name: "11:00", text: "Bronze workers and weavers at the Village artisanal." }, { name: "13:00", text: "Lunch: riz gras or tô, with cold bissap." }, { name: "16:00", text: "Central market, then the tailor for your faso dan fani." }, { name: "20:00", text: "Grilled chicken in a maquis, then a live band." }],
      groups: [
        { name: "History", items: [{ name: "Thomas Sankara memorial", text: "His statue, and the mausoleum opened in 2025, designed by Francis Kéré." }, { name: "Moro-Naba ceremony", text: "A short ritual at the Mossi king's palace, early on Friday morning. No photos." }, { name: "The cathedral", text: "A large earth-brick church from the 1930s, with two uneven towers." }] },
        { name: "Art and craft", items: [{ name: "Village artisanal", text: "Bronze, weaving, leather and wood, with the makers at work." }, { name: "National Museum", text: "Masks, textiles and daily objects from the country's many peoples." }, { name: "Galleries and studios", text: "Painters, sculptors and designers who receive visitors." }] },
        { name: "Food", items: [{ name: "Poulet bicyclette", text: "Free-range chicken over charcoal, the city's favourite dinner." }, { name: "Home dishes", text: "Tô with okra or leaf sauce, babenda, riz gras, bean cakes." }, { name: "Local drinks", text: "Bissap, ginger, zoom-koom, and dolo, the millet beer." }] },
        { name: "Night", items: [{ name: "Maquis", text: "Open-air tables, loud music, and neighbours who will talk to you." }, { name: "Live bands", text: "Mandingo guitar, Afrobeat, balafon, coupé-décalé." }, { name: "Cinema and theatre", text: "This is Africa's film capital. We check what is on during your stay." }] },
        { name: "Shopping", items: [{ name: "Rood Woko", text: "The central market: fabric, spices, shoes, everything." }, { name: "Faso dan fani", text: "The national woven cotton, cut to your size before you leave." }, { name: "Gifts that travel", text: "Shea butter, bronzes, baskets, leather. We help you pack them." }] },
        { name: "Slow time", items: [{ name: "Bangr-Weoogo park", text: "A former sacred forest, now the green heart of the city." }, { name: "Ouaga 2000", text: "Wide avenues, cafés and restaurants on the south side." }, { name: "Sunday", text: "Mass with a full choir, long family lunches, football in the street." }] },
      ],
      calTitle: "Events worth planning around",
      calNote: "Dates change from one edition to the next. We confirm them before you book.",
      cal: [{ name: "FESPACO", text: "African cinema. 20–27 March 2027." }, { name: "SIAO", text: "The big African craft fair, every two years. Last held in October and November 2026." }, { name: "Jazz à Ouaga", text: "Concerts by African and visiting musicians. Last held in November 2026." }, { name: "Les Récréâtrales", text: "Theatre performed in the courtyards of a neighbourhood. Last listed for October 2026." }, { name: "SAMAO", text: "West Africa's mining and gold week, with stands to visit. Last held in September 2026.", clip: SAMAO }],
      cta: "Plan my days in Ouaga",
    },
    places: {
      title: "Beyond the city, and hands-on days",
      lead: "Ouagadougou is the base. From there, you go out for a day, or learn something with your hands.",
      near: "Close to the city",
      nearList: [
        { name: "Laongo", text: "Granite boulders carved in the open air by sculptors from several continents. About 30 km away." },
        { name: "Bazoulé", text: "The village that lives beside its sacred crocodiles." },
        { name: "Manéga", text: "A museum of masks, musical instruments and Mossi history. About 55 km away." },
      ],
      doTitle: "Things to do, not just see",
      doList: [
        { name: "Have an outfit made", text: "Choose your faso dan fani, the national woven cotton, and have a tailor cut it to your size." },
        { name: "Cast your own bronze", text: "Spend a morning with a bronze worker and follow a piece from wax to metal." },
        { name: "Eat where the city eats", text: "Riz gras, babenda, grilled chicken: we know the tables, you only have to be hungry." },
        { name: "Play the balafon or djembe", text: "A first lesson with a working musician." },
        { name: "Meet the makers", text: "Shea butter, weaving, dyeing: visit the women's groups that produce them." },
        { name: "Try the ride", text: "See the city the way it moves, on two wheels or in a three-wheeler, with one of our drivers." },
      ],
      out: "Further out",
      outNote: "We only plan these when the road and the area allow it on your dates. Sometimes the answer is no.",
      outList: [
        { name: "Tiébélé", text: "The painted Royal Court of the Kasena, a UNESCO World Heritage site." },
        { name: "Bobo-Dioulasso", text: "The old earthen mosque, the Kibidwé quarter, balafon nights." },
        { name: "Around Bobo", text: "The sacred fish of Dafra, the hilltop village of Koro, the Guinguette spring." },
        { name: "Banfora", text: "The Karfiguéla waterfalls, the domes of Fabédougou, the peaks of Sindou." },
        { name: "Lake Tengrela", text: "A canoe among the water lilies, with hippos in the distance." },
        { name: "Loropéni", text: "Stone ruins linked to the gold trade, also on the UNESCO list." },
        { name: "Gaoua", text: "Lobi country: family compounds built like small forts, and the Poni museum." },
      ],
      tripsTitle: "What a stay can look like",
      tripsLead: "Three examples to start from. We change them to fit you.",
      trips: [
        { name: "3 days: a first look", days: ["Day 1: arrival, hotel, dinner with live music", "Day 2: Sankara memorial, National Museum, Village artisanal", "Day 3: central market, tailor, flight home"] },
        { name: "6 days: city and villages", days: ["Day 1: arrival and rest", "Day 2: the city's main sights", "Day 3: Laongo and Manéga", "Day 4: bronze workshop and shopping", "Day 5: Bazoulé, then a music evening", "Day 6: last fittings, gifts, flight home"] },
        { name: "5 days: look at a business", days: ["Day 1: arrival and briefing", "Day 2: meetings in the city", "Day 3: site visits with driver and interpreter", "Day 4: notary, registration office, follow-up meetings", "Day 5: review of what you saw, flight home"] },
      ],
      tripsCta: "Build my own stay",
    },
    fespaco: {
      date: "20–27 March 2027",
      title: "The 30th FESPACO is the week to come",
      body: "Africa's largest film festival takes over Ouagadougou for eight days. Screenings, open-air concerts and long evenings outside. Togo is the guest country of honour.",
      points: ["Rooms fill early: write to us before the end of January", "Allow time for the visa before you buy flights", "Add two or three days for the city and nearby sites"],
      cta: "Ask about FESPACO",
    },
    invest: {
      title: "Looking to invest? Come and see first.",
      lead: "A week on the ground tells you more than months of calls. We organise the visit around your project.",
      items: [
        { name: "Meetings", text: "We contact the businesses, professionals and offices that matter for your project, and prepare the schedule with you." },
        { name: "Site visits", text: "Land, workshops, farms, shops: you see them yourself, with a driver and a local guide." },
        { name: "An interpreter at the table", text: "So you follow what is said in the meeting, and what is meant." },
        { name: "Company setup", text: "An introduction to a local specialist for registration, tax number and social security." },
      ],
      factsTitle: "Good to know",
      facts: [
        "The Agence Burkinabè des Investissements is the official contact point for investors.",
        "Companies register at a CEFORE, the one-stop business registration centres.",
        "Since the October 2025 land law, foreigners cannot own rural land unless their country gives Burkinabè the same right. Long leases exist. Have a notary check any land offer.",
      ],
      limit: "We organise visits and introductions. We do not give investment advice, and we do not collect money for investments.",
      cta: "Plan an investor visit",
    },
    how: {
      title: "How it works",
      steps: [
        { name: "You write", text: "Your passport, your dates and what you would like to see." },
        { name: "We answer honestly", text: "Whether you can get a visa, what is open to visitors, and what we would leave out." },
        { name: "You get a written plan", text: "Day by day, with the cost of each part, before you pay for anything." },
        { name: "You travel, we stay close", text: "From the airport to your flight home." },
      ],
    },
    ready: {
      title: "Before you book anything",
      lead: "Rules change. Check the official pages below as well, not only ours.",
      checked: "Last checked on",
      items: [
        { q: "Do I need a visa?", a: "Most visitors do. Applications are made online on the official e-Visa site, for stays under 90 days.", link: { label: "Official e-Visa site", href: EVISA } },
        { q: "African passports", a: "In September 2025 the government announced that visas are free of charge for African nationals. You still apply online. Check the amount shown on the e-Visa site." },
        { q: "US passports", a: "Burkina Faso suspended visas for US citizens at the end of December 2025, with limited exceptions. We found no notice lifting this. If you hold another passport as well, tell us." },
        { q: "Is it safe?", a: "Many governments, including the UK, advise against all travel to Burkina Faso because of terrorism and kidnapping. Read your own government's advice before deciding. We do not take visitors to areas we would not go to ourselves.", link: { label: "UK travel advice", href: FCDO } },
        { q: "Insurance", a: "A standard policy can be void when your government advises against travel. Ask your insurer in writing whether Burkina Faso is covered, including medical evacuation." },
        { q: "Health", a: "A yellow fever vaccination certificate is required on arrival. Ask a doctor about malaria prevention well before you leave." },
      ],
    },
    about: {
      title: "Who we are",
      body: [
        "Burkina Faso Trips is Burkinabè-American managed and based in Ouagadougou. We know how things work here, and we know what visitors from abroad are used to.",
        "Our team speaks English, French, Mooré and Dioula. We pick you up at the airport, drive you, translate for you, and introduce you to the right people.",
        "You may come for the culture, the food and the festivals. You may come to look at land, a business or a partner. We plan the stay around what you came to do.",
        "You see the programme and the prices in writing before you pay. Once you land, we take care of the rest.",
      ],
    },
    form: {
      title: "Plan my trip",
      lead: "This opens WhatsApp with your answers filled in. Nothing is stored on this site.",
      name: "Your name", passport: "Passport(s) you hold", passportHint: "For example: Ghana, France", sector: "Sector that interests you", sectorHint: "For example: farming, housing, energy", from: "Travelling from", when: "Dates or month", people: "Number of people",
      interests: "What draws you here", options: ["FESPACO 2027", "Culture and history", "Crafts and markets", "Music and food", "Family and roots", "Investment or business", "Film or photo project", "Thomas Sankara", "See the country being built"],
      notes: "Anything else", whatsapp: "Send on WhatsApp",
      usWarn: "Visas for US passports are suspended at the moment. Tell us if you hold another passport too.", required: "Please add your name and passport.",
    },
    footer: "Your whole trip to Burkina Faso, in English and French",
  },
  fr: {
    tagline: "Le Burkina Faso, préparé par des Burkinabè",
    nav: { label: "Menu principal", ouaga: "Ouagadougou", map: "Carte", trips: "Circuits", fespaco: "FESPACO 2027", invest: "Investir", visa: "Visa et sécurité", plan: "Préparer mon voyage" },
    more: { ouaga: "Que faire à Ouagadougou", trips: "Voir tous les lieux et circuits", fespaco: "Préparer un voyage au FESPACO", invest: "Voir comment se passe une visite d'investisseur", visa: "Visa, sécurité et santé en détail" },
    hero: {
      title: "Vous avez vu les vidéos. Venez voir par vous-même.",
      lead: "Le mémorial de Sankara, les routes et les usines qui sortent de terre, vos racines, les masques et la musique. Notre équipe vous accompagne, du formulaire de visa au vol retour.",
      cta: "Préparer mon voyage",
      second: "D'abord visa et sécurité",
      invest: "Je cherche à investir",
    },
    care: {
      title: "Tout ce qu'il vous faut, dans un seul voyage",
      lead: "Beaucoup hésitent parce qu'ils ne savent pas comment les choses se passent ici. C'est notre travail.",
      stages: [
        { when: "Avant le départ", items: [
          { name: "Visa et papiers", text: "Nous remplissons le formulaire e-Visa avec vous et vous donnons la liste des documents à emporter." },
          { name: "Vols et dates", text: "Les lignes qui desservent Ouagadougou et les dates adaptées à ce que vous voulez voir." },
          { name: "Santé et assurance", text: "Ce qu'il faut demander à votre médecin et à votre assureur, avant de payer quoi que ce soit." },
        ] },
        { when: "À l'arrivée", items: [
          { name: "Accueil à l'aéroport", text: "Notre équipe vous attend avec une pancarte à votre nom et vous conduit à l'hôtel." },
          { name: "Carte SIM et argent", text: "Un téléphone qui marche et des francs CFA dès le premier jour. Beaucoup d'endroits ne prennent que les espèces ou le mobile money." },
          { name: "Les repères du premier jour", text: "Salutations, prix, taxis, photos, contrôles : ce qu'il faut faire et ce qu'il faut éviter." },
        ] },
        { when: "Pendant le séjour", items: [
          { name: "Hôtel ou résidence", text: "Choisi et réservé avec vous, selon votre budget. Nous avons des tarifs réduits dans certains hôtels et résidences meublées." },
          { name: "Voiture et chauffeur", text: "Pas besoin de connaître les routes ni de négocier les taxis." },
          { name: "Guide et interprète", text: "Français, anglais, mooré et dioula, pour parler vraiment avec les gens." },
          { name: "Repas, sorties, achats", text: "Où manger, quoi voir, et le juste prix au marché." },
        ] },
        { when: "En cas d'imprévu", items: [
          { name: "Un seul numéro", text: "Notre équipe sur WhatsApp pendant tout le voyage, pour une petite question ou un vrai problème." },
          { name: "Un plan B", text: "Si une route ou une zone ferme, nous changeons le programme avec vous." },
          { name: "Le retour", text: "Vos bagages, vos achats et le trajet jusqu'à l'aéroport." },
        ] },
      ],
    },
    ouaga: {
      title: "Ouagadougou, du lever du soleil à la dernière chanson",
      lead: "Ouaga ne se regarde pas depuis un bus. On y mange, on y parle, on y écoute, on y fabrique. Voici de quoi remplir vos journées.",
      dayTitle: "Une journée à Ouaga",
      day: [{ name: "7 h", text: "Café et pain chaud au kiosque, pendant que la ville se réveille à deux roues." }, { name: "9 h", text: "Mémorial Sankara, avant la chaleur." }, { name: "11 h", text: "Bronziers et tisserands au Village artisanal." }, { name: "13 h", text: "Déjeuner : riz gras ou tô, avec un bissap bien frais." }, { name: "16 h", text: "Grand marché, puis le tailleur pour votre faso dan fani." }, { name: "20 h", text: "Poulet braisé dans un maquis, puis un orchestre." }],
      groups: [
        { name: "Histoire", items: [{ name: "Mémorial Thomas Sankara", text: "Sa statue, et le mausolée ouvert en 2025, dessiné par Francis Kéré." }, { name: "Cérémonie du Moro-Naba", text: "Un court rituel au palais du roi des Mossi, tôt le vendredi matin. Sans photos." }, { name: "La cathédrale", text: "Une grande église en briques de terre des années 1930, aux deux tours inégales." }] },
        { name: "Art et artisanat", items: [{ name: "Village artisanal", text: "Bronze, tissage, cuir et bois, avec les artisans au travail." }, { name: "Musée national", text: "Masques, textiles et objets du quotidien des nombreux peuples du pays." }, { name: "Galeries et ateliers", text: "Des peintres, sculpteurs et créateurs qui reçoivent les visiteurs." }] },
        { name: "Cuisine", items: [{ name: "Poulet bicyclette", text: "Un poulet fermier au charbon de bois, le dîner préféré de la ville." }, { name: "Plats de la maison", text: "Tô sauce gombo ou feuilles, babenda, riz gras, beignets de haricot." }, { name: "Boissons locales", text: "Bissap, gingembre, zoom-koom, et le dolo, la bière de mil." }] },
        { name: "La nuit", items: [{ name: "Les maquis", text: "Des tables en plein air, de la musique forte et des voisins qui vous parlent." }, { name: "Les orchestres", text: "Guitare mandingue, afrobeat, balafon, coupé-décalé." }, { name: "Cinéma et théâtre", text: "Ici, c'est la capitale du cinéma africain. Nous regardons ce qui se joue pendant votre séjour." }] },
        { name: "Achats", items: [{ name: "Rood Woko", text: "Le grand marché : tissus, épices, chaussures, tout." }, { name: "Faso dan fani", text: "Le coton tissé national, coupé à vos mesures avant votre départ." }, { name: "Des cadeaux à rapporter", text: "Karité, bronzes, paniers, cuir. Nous vous aidons à les emballer." }] },
        { name: "Prendre son temps", items: [{ name: "Parc Bangr-Weoogo", text: "Une ancienne forêt sacrée, devenue le poumon vert de la ville." }, { name: "Ouaga 2000", text: "De larges avenues, des cafés et des restaurants au sud de la ville." }, { name: "Le dimanche", text: "La messe avec une grande chorale, les longs repas de famille, le football dans la rue." }] },
      ],
      calTitle: "Des événements qui valent le voyage",
      calNote: "Les dates changent d'une édition à l'autre. Nous les confirmons avant votre réservation.",
      cal: [{ name: "FESPACO", text: "Le cinéma africain. Du 20 au 27 mars 2027." }, { name: "SIAO", text: "Le grand salon africain de l'artisanat, tous les deux ans. Dernière édition : octobre et novembre 2026." }, { name: "Jazz à Ouaga", text: "Des concerts de musiciens africains et invités. Dernière édition : novembre 2026." }, { name: "Les Récréâtrales", text: "Du théâtre joué dans les cours d'un quartier. Dernière édition annoncée : octobre 2026." }, { name: "SAMAO", text: "La semaine des mines et de l'or en Afrique de l'Ouest, avec des stands à visiter. Dernière édition : septembre 2026.", clip: SAMAO }],
      cta: "Préparer mes journées à Ouaga",
    },
    places: {
      title: "Hors de la ville, et des journées pour apprendre",
      lead: "Ouagadougou est votre point de départ. De là, vous sortez pour la journée, ou vous apprenez un savoir-faire.",
      near: "Tout près de la ville",
      nearList: [
        { name: "Laongo", text: "Des blocs de granit sculptés en plein air par des artistes de plusieurs continents. À environ 30 km." },
        { name: "Bazoulé", text: "Le village qui vit à côté de ses crocodiles sacrés." },
        { name: "Manéga", text: "Un musée de masques, d'instruments de musique et d'histoire mossi. À environ 55 km." },
      ],
      doTitle: "À faire, pas seulement à voir",
      doList: [
        { name: "Faire coudre une tenue", text: "Choisissez votre faso dan fani, le coton tissé national, et un tailleur le coupe à vos mesures." },
        { name: "Couler votre bronze", text: "Une matinée chez un bronzier, de la cire jusqu'au métal." },
        { name: "Manger là où mange la ville", text: "Riz gras, babenda, poulet braisé : nous connaissons les tables, il vous suffit d'avoir faim." },
        { name: "Jouer du balafon ou du djembé", text: "Une première leçon avec un musicien professionnel." },
        { name: "Rencontrer les productrices", text: "Beurre de karité, tissage, teinture : une visite aux groupements de femmes." },
        { name: "Circuler comme ici", text: "La ville à deux roues ou en tricycle, avec un de nos chauffeurs." },
      ],
      out: "Plus loin",
      outNote: "Nous ne les prévoyons que si la route et la zone le permettent à vos dates. Parfois, la réponse est non.",
      outList: [
        { name: "Tiébélé", text: "La cour royale peinte des Kasena, inscrite au patrimoine mondial de l'UNESCO." },
        { name: "Bobo-Dioulasso", text: "La vieille mosquée en terre, le quartier Kibidwé, les soirées balafon." },
        { name: "Autour de Bobo", text: "Les poissons sacrés de Dafra, le village perché de Koro, la source de la Guinguette." },
        { name: "Banfora", text: "Les cascades de Karfiguéla, les dômes de Fabédougou, les pics de Sindou." },
        { name: "Lac de Tengrela", text: "Une pirogue entre les nénuphars, avec les hippopotames au loin." },
        { name: "Loropéni", text: "Des ruines de pierre liées au commerce de l'or, elles aussi classées à l'UNESCO." },
        { name: "Gaoua", text: "Le pays lobi : des maisons familiales bâties comme de petits forts, et le musée du Poni." },
      ],
      tripsTitle: "À quoi peut ressembler un séjour",
      tripsLead: "Trois exemples pour commencer. Nous les adaptons à vous.",
      trips: [
        { name: "3 jours : premier contact", days: ["Jour 1 : arrivée, hôtel, dîner avec concert", "Jour 2 : mémorial Sankara, Musée national, Village artisanal", "Jour 3 : grand marché, tailleur, vol retour"] },
        { name: "6 jours : ville et villages", days: ["Jour 1 : arrivée et repos", "Jour 2 : les grands lieux de la ville", "Jour 3 : Laongo et Manéga", "Jour 4 : atelier bronze et shopping", "Jour 5 : Bazoulé, puis soirée musicale", "Jour 6 : derniers essayages, cadeaux, vol retour"] },
        { name: "5 jours : étudier un projet", days: ["Jour 1 : arrivée et point de départ", "Jour 2 : rendez-vous en ville", "Jour 3 : visites de terrain avec chauffeur et interprète", "Jour 4 : notaire, CEFORE, rendez-vous de suivi", "Jour 5 : bilan de ce que vous avez vu, vol retour"] },
      ],
      tripsCta: "Composer mon séjour",
    },
    fespaco: {
      date: "20–27 mars 2027",
      title: "Le 30e FESPACO, la bonne semaine pour venir",
      body: "Le plus grand festival de cinéma d'Afrique occupe Ouagadougou pendant huit jours. Des projections, des concerts en plein air et de longues soirées dehors. Le Togo est le pays invité d'honneur.",
      points: ["Les chambres partent tôt : écrivez-nous avant fin janvier", "Prévoyez le délai du visa avant d'acheter vos billets", "Ajoutez deux ou trois jours pour la ville et les sites proches"],
      cta: "Une question sur le FESPACO",
    },
    invest: {
      title: "Vous pensez investir ? Venez d'abord voir.",
      lead: "Une semaine sur place vous en apprend plus que des mois d'appels. Nous organisons la visite autour de votre projet.",
      items: [
        { name: "Rendez-vous", text: "Nous contactons les entreprises, les professionnels et les services utiles à votre projet, et préparons le programme avec vous." },
        { name: "Visites de terrain", text: "Terrains, ateliers, fermes, commerces : vous les voyez vous-même, avec un chauffeur et un guide local." },
        { name: "Un interprète à la table", text: "Pour suivre ce qui se dit pendant la réunion, et ce que cela veut dire." },
        { name: "Création d'entreprise", text: "Une mise en relation avec un spécialiste local pour le RCCM, l'IFU et la CNSS." },
      ],
      factsTitle: "Bon à savoir",
      facts: [
        "L'Agence Burkinabè des Investissements est l'interlocuteur officiel des investisseurs.",
        "Les entreprises s'immatriculent dans un CEFORE, le guichet unique de création d'entreprise.",
        "Depuis la loi foncière d'octobre 2025, un étranger ne peut pas être propriétaire de terres rurales, sauf si son pays accorde le même droit aux Burkinabè. Des baux de longue durée existent. Faites vérifier toute offre de terrain par un notaire.",
      ],
      limit: "Nous organisons des visites et des mises en relation. Nous ne donnons pas de conseil en investissement et ne collectons pas d'argent à investir.",
      cta: "Préparer une visite d'investisseur",
    },
    how: {
      title: "Comment ça se passe",
      steps: [
        { name: "Vous écrivez", text: "Votre passeport, vos dates et ce que vous aimeriez voir." },
        { name: "Nous répondons franchement", text: "Si le visa est possible, ce qui est ouvert aux visiteurs et ce que nous écarterions." },
        { name: "Vous recevez un plan écrit", text: "Jour par jour, avec le coût de chaque partie, avant tout paiement." },
        { name: "Vous voyagez, nous restons proches", text: "De l'aéroport jusqu'au vol retour." },
      ],
    },
    ready: {
      title: "Avant de réserver",
      lead: "Les règles changent. Vérifiez aussi les pages officielles ci-dessous, pas seulement la nôtre.",
      checked: "Dernière vérification le",
      items: [
        { q: "Faut-il un visa ?", a: "Oui pour la plupart des visiteurs. La demande se fait en ligne sur le site officiel e-Visa, pour un séjour de moins de 90 jours.", link: { label: "Site officiel e-Visa", href: EVISA } },
        { q: "Passeports africains", a: "En septembre 2025, le gouvernement a annoncé la gratuité du visa pour les ressortissants africains. La demande en ligne reste nécessaire. Vérifiez le montant affiché sur le site e-Visa." },
        { q: "Passeports américains", a: "Le Burkina Faso a suspendu les visas pour les citoyens américains fin décembre 2025, sauf exceptions limitées. Nous n'avons trouvé aucune annonce de levée. Si vous avez aussi un autre passeport, dites-le-nous." },
        { q: "Et la sécurité ?", a: "De nombreux gouvernements déconseillent tout voyage au Burkina Faso à cause du terrorisme et des enlèvements. Lisez l'avis de votre pays avant de décider. Nous n'emmenons personne dans une zone où nous n'irions pas nous-mêmes.", link: { label: "Conseils aux voyageurs (France)", href: FRDIPLO } },
        { q: "Assurance", a: "Un contrat classique peut être annulé quand votre gouvernement déconseille le voyage. Demandez à votre assureur une réponse écrite sur le Burkina Faso, évacuation médicale comprise." },
        { q: "Santé", a: "Le certificat de vaccination contre la fièvre jaune est exigé à l'arrivée. Parlez du paludisme à un médecin bien avant le départ." },
      ],
    },
    about: {
      title: "Qui sommes-nous",
      body: [
        "Burkina Faso Trips est une agence sous gestion burkinabè-américaine, basée à Ouagadougou. Nous savons comment les choses se passent ici, et nous connaissons les habitudes des visiteurs venus de l'étranger.",
        "Notre équipe parle français, anglais, mooré et dioula. Nous venons vous chercher à l'aéroport, nous vous conduisons, nous traduisons et nous vous présentons aux bonnes personnes.",
        "Vous venez peut-être pour la culture, la cuisine et les festivals. Ou pour voir un terrain, une entreprise, un partenaire. Nous préparons le séjour selon ce que vous venez faire.",
        "Vous recevez le programme et les prix par écrit avant de payer. Une fois sur place, on s'occupe du reste.",
      ],
    },
    form: {
      title: "Préparer mon voyage",
      lead: "Ce formulaire ouvre WhatsApp avec vos réponses déjà remplies. Rien n'est enregistré sur ce site.",
      name: "Votre nom", passport: "Votre ou vos passeports", passportHint: "Par exemple : Ghana, France", sector: "Secteur qui vous intéresse", sectorHint: "Par exemple : agriculture, logement, énergie", from: "Pays de départ", when: "Dates ou mois", people: "Nombre de personnes",
      interests: "Ce qui vous attire", options: ["FESPACO 2027", "Culture et histoire", "Artisanat et marchés", "Musique et cuisine", "Famille et racines", "Investissement ou affaires", "Projet film ou photo", "Thomas Sankara", "Voir le pays en chantier"],
      notes: "Autre chose à préciser", whatsapp: "Envoyer par WhatsApp",
      usWarn: "Les visas sont suspendus en ce moment pour les passeports américains. Dites-nous si vous avez aussi un autre passeport.", required: "Ajoutez votre nom et votre passeport.",
    },
    footer: "Votre voyage au Burkina Faso de A à Z, en français et en anglais",
  },
};
