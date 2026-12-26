"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { GeoJSONSource, Map as LibreMap } from "maplibre-gl";
import { Wall } from "./band";
import { ROADS } from "./city-roads";
import { cityStyle, setLight, type Light } from "./city-style";
import { WA, type Lang } from "./content";
import { PHOTOS } from "./photo";
import { Globe, Logo, siteOf } from "./logo";
import { placeOpened } from "./visits";

const YT = "https://www.youtube.com/watch?v=";
const FB = "https://www.facebook.com/";
const REEL = FB + "reel/";
const COMMONS = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const TT = "https://www.tiktok.com/@";
type Text = [name: string, text: string];
type Point = [lng: number, lat: number];
type Place = { at: Point; url?: string; web?: string; photo?: keyof typeof PHOTOS; en: Text; fr: Text } & Hotel & Evening;
/** `cover`: for a hotel, always the hotel's building, never a room or a dish; leave it out if there is none. A frame of the place's own YouTube video ("default", "1" to "3", "maxresdefault", "maxres1" to "maxres3" or "sddefault" when the video has them, or "oardefault", "oar1" to "oar3" for an upright one), served by YouTube, or a free photo with its `credit`. `price`: lowest and highest seen for one night, FCFA. */
/** For a meal or an evening out. `nights`: a restaurant that also shows in the Nights tab. `best`: the busiest hours on Google Maps, or the only nights it opens; leave it out if nothing shows it. `page`: the place's own page, when `url` is a video. */
type Evening = { hours?: { en: string; fr: string }; best?: { en: string; fr: string }; page?: string; nights?: true };
/** `web`: the place's own website, opened and working in December 2026. */
/** `still`: no picture we may use, so the list shows the first frame of the place's own TikTok or Facebook video, in that site's player: how far down the frame (of 400) our crop starts. */
type Hotel = { still?: number; cover?: string; credit?: { author: string; license: string; url: string; page: string }; stars?: number; price?: [low: number, high?: number] };
/** `color`: the category on the map, its pins and photo frames, and in the tabs. */
type Group = { color: string; short: Record<Lang, string>; en: string; fr: string; places: Place[] };

/** Positions checked on OpenStreetMap or on the place's own Google Maps listing, December 2026. A place we could not find stays off the map: never guess one. */
const GROUPS: Group[] = [
  { color: "#b92f15", short: { en: "History", fr: "Histoire" }, en: "History and culture", fr: "Histoire et culture", places: [
    { at: [-1.5079, 12.37688], url: YT + "3sdovZGJkTc", photo: "mausolee", en: ["Thomas Sankara memorial", "His statue, and the mausoleum opened in 2025, designed by Francis Kéré."], fr: ["Mémorial Thomas Sankara", "Sa statue, et le mausolée ouvert en 2025, dessiné par Francis Kéré."] },
    { at: [-1.47322, 12.37568], url: YT + "ZnyEZE-1kiQ", cover: "maxres1", en: ["National Museum", "Masks, village houses and objects from across the country."], fr: ["Musée national", "Masques, maisons de village et objets de tout le pays."] },
    { at: [-1.52701, 12.36197], url: YT + "X1_palPE8H4", photo: "cathedrale", en: ["Ouagadougou Cathedral", "A large earth-brick church from the 1930s, with two uneven towers."], fr: ["Cathédrale de Ouagadougou", "Une grande église en briques de terre des années 1930, aux deux tours inégales."] },
    { at: [-1.52874, 12.35788], url: YT + "daoXv1dpQEA", cover: COMMONS + "BF-Ouaga-Entr%C3%A9e_du_Palais_du_Mogho_Naaba_(Roi)_(cropped).jpg", credit: { author: "WILLAV-FR", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "BF-Ouaga-Entr%C3%A9e_du_Palais_du_Mogho_Naaba_(Roi)_(cropped).jpg" }, en: ["Palace of the Moro-Naba", "The Mossi king's palace, with a short ritual early on Friday morning."], fr: ["Palais du Moro-Naba", "Le palais du roi des Mossi, avec un court rituel tôt le vendredi matin."] },
    { at: [-1.52753, 12.36853], photo: "cineastes", en: ["Filmmakers' monument", "On its roundabout in the city centre, for Africa's film capital."], fr: ["Place des Cinéastes", "Le monument au centre-ville, dans la capitale du cinéma africain."] },
    { at: [-1.50262, 12.31219], url: YT + "1O-1Te4Ia2M", cover: COMMONS + "DSC_0597-3.jpg", credit: { author: "The black photographer", license: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/", page: "DSC_0597-3.jpg" }, en: ["Martyrs' Monument", "The great tower of Ouaga 2000, officially the Monument to the National Heroes. Renovation started in August 2025: we check whether you can go inside."], fr: ["Monument des Martyrs", "La grande tour de Ouaga 2000, officiellement Monument des Héros nationaux. Des travaux ont commencé en août 2025 : nous vérifions si l'intérieur se visite."] },
    { at: [-1.52949, 12.36975], cover: COMMONS + "Place_de_la_nation_Ouagadougou.jpg", credit: { author: "IdealCom", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Place_de_la_nation_Ouagadougou.jpg" }, en: ["Place de la Nation", "The square of the great rallies, with its flame of the Revolution."], fr: ["Place de la Nation", "La place des grands rassemblements, avec son flambeau de la Révolution."] },
    { at: [-1.51963, 12.3714], url: YT + "UU8ChPsBW4Y", cover: COMMONS + "Rond-Point_Nations_Unies_de_Ouagadougou_au_Burkina_Faso_01.jpg", credit: { author: "Barke11", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Rond-Point_Nations_Unies_de_Ouagadougou_au_Burkina_Faso_01.jpg" }, en: ["United Nations roundabout", "The globe in the middle of the city centre traffic, lit up at night."], fr: ["Rond-point des Nations Unies", "Le globe au milieu de la circulation du centre-ville, éclairé la nuit."] },
    { at: [-1.52139, 12.36622], cover: COMMONS + "Ouaga_grande_mosquee.jpg", credit: { author: "Sputniktilt", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Ouaga_grande_mosquee.jpg" }, en: ["Grand Mosque", "Its tall minarets rise above the streets near the central market."], fr: ["Grande Mosquée", "Ses hauts minarets dominent les rues, près du grand marché."] },
    { at: [-1.5236, 12.37219], cover: COMMONS + "Ouagadougou_Maison_du_peuple.jpg", credit: { author: "Sputniktilt", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Ouagadougou_Maison_du_peuple.jpg" }, en: ["Maison du Peuple", "A 1965 theatre by René Faublée, inspired by village architecture. Seen from outside."], fr: ["Maison du Peuple", "Un théâtre de 1965 dessiné par René Faublée, inspiré de l'architecture des villages. À voir de l'extérieur."] },
    { at: [-1.51675, 12.37356], url: TT + "lamine_ot/video/7644308868750757127", cover: "https://i.ytimg.com/vi/I5Rg9cBu5T4/mq2.jpg", page: YT + "I5Rg9cBu5T4", en: ["Music Museum", "Drums, balafons and koras: over 300 traditional instruments."], fr: ["Musée de la Musique", "Tambours, balafons et koras : plus de 300 instruments traditionnels."] },
    { at: [-1.53568, 12.36429], photo: "fespaco", web: "https://fespaco.bf/", en: ["FESPACO", "The home of the film festival. Next edition: 20 to 27 March 2027."], fr: ["FESPACO", "La maison du festival de cinéma. Prochaine édition : du 20 au 27 mars 2027."] },
  ] },
  { color: "#c4177c", short: { en: "Shopping", fr: "Achats" }, en: "Markets and shopping", fr: "Marchés et boutiques", places: [
    { at: [-1.5235, 12.36829], url: YT + "SPekvMzCmF8", cover: "maxres3", en: ["Rood Woko", "The central market: fabric, spices, shoes, everything."], fr: ["Rood Woko", "Le grand marché : tissus, épices, chaussures, tout."] },
    { at: [-1.49132, 12.348], url: YT + "bOQOSl-4PK0", cover: "https://i.ytimg.com/vi/wS919S8BQH8/maxres1.jpg", page: YT + "wS919S8BQH8", en: ["Village artisanal", "Bronze, weaving, leather and wood, made on site."], fr: ["Village artisanal", "Bronze, tissage, cuir et bois, faits sur place."] },
    { at: [-1.52706, 12.30648], url: YT + "RP6M0o3RXds", cover: "oardefault", en: ["Ouaga Mall", "Shops, cafés and burgers under one roof."], fr: ["Ouaga Mall", "Boutiques, cafés et burgers sous un même toit."] },
  ] },
  { color: "#e08a00", short: { en: "Food", fr: "Manger" }, en: "Restaurants", fr: "Restaurants", places: [
    { at: [-1.49529, 12.30733], url: TT + "laterracottaouaga/video/7707048203975183637", page: "https://www.instagram.com/la_terra_cotta_ouaga", hours: { en: "Every day from 10 AM to midnight, Monday to 6 PM", fr: "Tous les jours de 10 h à minuit, le lundi jusqu'à 18 h" }, best: { en: "Sunday from noon", fr: "dimanche dès 12 h" }, still: 95, en: ["La Terra Cotta", "Home cooking from across West Africa, in a large decorated room."], fr: ["La Terra Cotta", "La cuisine familiale de toute l'Afrique de l'Ouest, dans une grande salle décorée."] },
    { at: [-1.50554, 12.31236], url: TT + "la.baguette.du.faso/video/7577521897051589900", cover: "https://i.ytimg.com/vi/fTHw7YbFhsU/mqdefault.jpg", nights: true, hours: { en: "hours not published. Ask us and we will check", fr: "non publiés. Demandez-nous, nous vérifions" }, en: ["La Baguette du Faso, Martyrs' Monument", "Restaurant and pastries, with live bands in the evening. Jazz à Ouaga held its November 2026 festival here."], fr: ["La Baguette du Faso, monument des Martyrs", "Restaurant et pâtisserie, avec des concerts le soir. Jazz à Ouaga y a tenu son festival de novembre 2026."] },
    { at: [-1.52894, 12.3161], url: REEL + "868684925838937/", page: FB + "labaguettedufaso/", hours: { en: "hours not published. Ask us and we will check", fr: "non publiés. Demandez-nous, nous vérifions" }, still: 215, en: ["La Baguette du Faso, Azimmo", "Bakery, pastries and restaurant, in Cité Azimmo."], fr: ["La Baguette du Faso, Azimmo", "Boulangerie, pâtisserie et restaurant, à la Cité Azimmo."] },
    { at: [-1.50279, 12.3334], url: TT + "tounsidarania/video/7320596452684827909", page: TT + "latelierbydiacfa", hours: { en: "Noon to 3 PM and 7 to 11 PM, closed on Tuesday", fr: "De 12 h à 15 h et de 19 h à 23 h, fermé le mardi" }, best: { en: "Saturday from 8 PM", fr: "samedi dès 20 h" }, still: 70, en: ["L'Atelier by Diacfa", "International dishes, above the boulevard."], fr: ["L'Atelier by Diacfa", "Des plats du monde, au-dessus du boulevard."] },
    { at: [-1.52329, 12.31511], url: TT + "restolaterrace/video/7671689725777923346", hours: { en: "Every day from 11 AM to 3 AM", fr: "Tous les jours de 11 h à 3 h" }, best: { en: "Saturday from 9 PM", fr: "samedi dès 21 h" }, still: 125, en: ["La Terrace", "Generous plates and cocktails, on a terrace lit up at night."], fr: ["La Terrace", "Des assiettes généreuses et des cocktails, sur une terrasse illuminée le soir."] },
    { at: [-1.54089, 12.35829], url: TT + "ptit_paris_official/video/7285780529302048006", page: FB + "infoptitparis", hours: { en: "Every day from 6:30 AM; to 11:30 PM Friday to Sunday, 10:30 PM on Monday, 11 PM otherwise", fr: "Tous les jours dès 6 h 30 ; jusqu'à 23 h 30 du vendredi au dimanche, 22 h 30 le lundi, 23 h sinon" }, best: { en: "Noon to 5 PM", fr: "de 12 h à 17 h" }, still: 110, en: ["Le P'tit Paris, Gounghin", "Bakery, pastries, ice cream and full meals. There is another one in Koulouba."], fr: ["Le P'tit Paris, Gounghin", "Boulangerie, pâtisserie, glaces et vrais repas. Il y en a un autre à Koulouba."] },
    { at: [-1.5182, 12.35256], url: YT + "kcej2QSixj4", cover: "oar1", hours: { en: "Every day from 9 AM to 10 PM", fr: "Tous les jours de 9 h à 22 h" }, best: { en: "Sunday, noon to 2 PM or 6 to 8 PM", fr: "dimanche, de 12 h à 14 h ou de 18 h à 20 h" }, en: ["La Cantine de l'Aéroport", "Flambéed chicken, grilled meats and local dishes at outdoor tables, close to the terminal."], fr: ["La Cantine de l'Aéroport", "Poulet flambé, grillades et plats du pays, sur des tables en plein air, tout près de l'aérogare."] },
    { at: [-1.51027, 12.31313], url: TT + "fabriceguenguere/video/7594118508380704056", hours: { en: "Every day from 10 AM to 11:30 PM", fr: "Tous les jours de 10 h à 23 h 30" }, best: { en: "Sunday, 7 to 10 PM", fr: "dimanche, de 19 h à 22 h" }, still: 120, en: ["Le Continental chez Fabrice", "Grilled chicken, soumbala rice and spaghetti, outside or in an air-conditioned room."], fr: ["Le Continental chez Fabrice", "Poulet grillé, riz au soumbala et spaghettis, dehors ou en salle climatisée."] },
  ] },
  // Hours and busiest times, here and for the restaurants: Google Maps, 25 December 2026. Pictures: frames of videos filmed in the place itself. None found for Bounce Ouaga; for Le P'tit Paris, none that says which of the two it shows.
  { color: "#7440d6", short: { en: "Nights", fr: "Soirées" }, en: "Bars, clubs and live music", fr: "Bars, boîtes de nuit et musique live", places: [
    { at: [-1.5281, 12.31981], url: TT + "sunset_ouaga/video/7687750775908388104", cover: "https://i.ytimg.com/vi/ng8wiRBKTEQ/oardefault.jpg", hours: { en: "Every day from 5 PM to 4 AM, Saturday to 5 AM", fr: "Tous les jours de 17 h à 4 h, le samedi jusqu'à 5 h" }, best: { en: "Friday from 9 PM", fr: "vendredi dès 21 h" }, en: ["Sunset", "Rooftop bar and restaurant, with DJs and karaoke until late."], fr: ["Sunset", "Bar-restaurant sur le toit, avec DJ et karaoké jusque tard."] },
    { at: [-1.49934, 12.32462], url: YT + "pyx4qAZOqlg", cover: "maxresdefault", page: FB + "squashtimeburkina/", hours: { en: "Every day from 9 AM; to 3 AM on Friday and Saturday, 2 AM on Sunday, midnight otherwise", fr: "Tous les jours dès 9 h ; jusqu'à 3 h vendredi et samedi, 2 h dimanche, minuit sinon" }, best: { en: "Saturday from 10 PM", fr: "samedi dès 22 h" }, en: ["Squash Time", "Terrace, lounge and restaurant, with concerts and karaoke nights."], fr: ["Squash Time", "Terrasse, lounge et restaurant, avec concerts et soirées karaoké."] },
    { at: [-1.51938, 12.3174], url: TT + "bounceouaga2000/video/7352249479384370437", hours: { en: "Every day from 6 PM to 4 AM", fr: "Tous les jours de 18 h à 4 h" }, best: { en: "Friday from 10 PM", fr: "vendredi dès 22 h" }, still: 100, en: ["Bounce Ouaga", "Cocktails, low light and bands."], fr: ["Bounce Ouaga", "Cocktails, lumière tamisée et groupes de musique."] },
    { at: [-1.52587, 12.30701], url: YT + "EmtoW5Numrc", cover: "oardefault", page: FB + "themask2000/", hours: { en: "hours not published. Ask us and we will check", fr: "non publiés. Demandez-nous, nous vérifions" }, best: { en: "11 PM to 3 AM", fr: "de 23 h à 3 h" }, en: ["The Mask", "Nightclub, for dancing at the weekend."], fr: ["The Mask", "Boîte de nuit, pour danser le week-end."] },
    { at: [-1.51145, 12.30622], url: YT + "gdknjt72OoE", cover: "oar1", page: FB + "profile.php?id=100083270436083", hours: { en: "Friday 10 PM to 5 AM, Saturday 10 PM to 6 AM", fr: "Vendredi de 22 h à 5 h, samedi de 22 h à 6 h" }, best: { en: "2 AM to 6 AM", fr: "de 2 h à 6 h" }, en: ["The 1XL", "Nightclub with Afrobeats and current hits, on Friday and Saturday nights."], fr: ["The 1XL", "Boîte de nuit, afrobeats et tubes du moment, les vendredis et samedis soir."] },
    { at: [-1.48817, 12.37482], url: YT + "kX57hZosZW4", cover: "3", page: FB + "Belle.Etoile.BF", hours: { en: "From 4 PM: Thursday to 2 AM, Friday to 3:30 AM, Saturday to 3 AM", fr: "Dès 16 h : jeudi jusqu'à 2 h, vendredi 3 h 30, samedi 3 h" }, best: { en: "Friday from 10 PM", fr: "vendredi dès 22 h" }, en: ["La Belle Étoile", "Garden bar, restaurant and stage: kora nights, theatre, DJs and a crowd that dances."], fr: ["La Belle Étoile", "Bar-restaurant et scène en plein air : soirées kora, théâtre, DJ et un public qui danse."] },
    { at: [-1.51588, 12.37411], url: YT + "18DT1v2gTDo", cover: "maxresdefault", page: FB + "CENASABurkinaPageofficielle", hours: { en: "On show nights. The programme is on its Facebook page", fr: "Les soirs de spectacle. Le programme est sur sa page Facebook" }, en: ["CENASA", "The national stage for concerts and shows by Burkinabè artists."], fr: ["CENASA", "La scène nationale, pour les concerts et spectacles d'artistes burkinabè."] },
  ] },
  // Hotels: 4 or 5 stars on Google Maps, rated 4.0 or more by over 350 guests, open in December 2026; then more well-rated ones (4.1 or more), some without stars. RiiM Palace, outside the city, was picked by hand.
  // Stars as Google Maps shows them; Zind Naaba's five are from its opening in the press. Prices: Google Maps and Booking.com on 25 December 2026, for nights from December to April.
  { color: "#0b69c7", short: { en: "Hotels", fr: "Hôtels" }, en: "Hotels", fr: "Hôtels", places: [
    { at: [-1.51826, 12.31232], url: YT + "Q_w3VrYstfQ", cover: "maxres3", stars: 5, price: [206000], en: ["Zind Naaba Appart Hôtel", "Opened in April 2025 in Ouaga 2000: 33 apartments, two pools and a spa."], fr: ["Zind Naaba Appart Hôtel", "Ouvert en avril 2025 à Ouaga 2000 : 33 appartements, deux piscines et un spa."] },
    { at: [-1.51537, 12.37125], url: YT + "wVlo8AP27xM", cover: "sddefault", stars: 4, price: [80000, 137000], web: "https://www.azalai.com/azalai-hotel-ouagadougou", en: ["Azalaï Hôtel Ouagadougou", "Red walls, tall arches, a garden and a pool."], fr: ["Azalaï Hôtel Ouagadougou", "Des murs rouges, de hautes arches, un jardin et une piscine."] },
    { at: [-1.5196, 12.35233], url: TT + "wekasseur2/video/7666843162236701984", cover: "https://i.ytimg.com/vi/5DpPYfjlrRw/mq3.jpg", page: YT + "5DpPYfjlrRw", stars: 4, price: [67000, 94000], en: ["Sonia Hotels", "In Kamsonghin, close to the centre: pool, spa and breakfast."], fr: ["Sonia Hotels", "À Kamsonghin, près du centre : piscine, spa et petit déjeuner."] },
    { at: [-1.51667, 12.35959], url: YT + "NJrfEgb2kpA", cover: "2", stars: 4, price: [69000, 99000], web: "https://www.braviahotels.com/", en: ["Bravia Hotel", "In Koulouba, in the business centre, with a pool."], fr: ["Bravia Hotel", "À Koulouba, dans le centre des affaires, avec piscine."] },
    { at: [-1.52524, 12.30625], url: YT + "WZ8Az1IacSc", cover: "sddefault", stars: 5, price: [100000, 154000], web: "https://www.lancasterouaga2000.com/", en: ["Lancaster Ouaga 2000", "The former Laico, next to Ouaga Mall, with a pool and spa."], fr: ["Lancaster Ouaga 2000", "L'ancien Laico, à côté de Ouaga Mall, avec piscine et spa."] },
    { at: [-1.50179, 12.39201], url: YT + "Z8Lg3TCPLfw", cover: COMMONS + "Silmand%C3%A93.JPG", credit: { author: "Zenman", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Silmand%C3%A93.JPG" }, stars: 4, price: [67000, 99000], web: "https://sopatelsilmande.com/fr", en: ["Sopatel Silmandé", "North of the centre, near the reservoir and Bangr-Weoogo park, with a pool and spa."], fr: ["Sopatel Silmandé", "Au nord du centre, près du barrage et du parc Bangr-Weoogo, avec piscine et spa."] },
    { at: [-1.51618, 12.35549], url: TT + "omaribrahim.13/video/7617133230214434066", stars: 4, price: [56000, 68000], web: "https://hotelhaciendaouagadougou.com/", still: 130, en: ["Hôtel L'Hacienda", "Between the centre and the airport, with a pool and breakfast."], fr: ["Hôtel L'Hacienda", "Entre le centre et l'aéroport, avec piscine et petit déjeuner."] },
    { at: [-1.4738, 12.39098], url: YT + "CY393kqDQKo", cover: "maxres3", stars: 5, price: [144000], en: ["Royal Beach Hotel", "In Dassasgho, on the National Museum side: a pool, and another for children."], fr: ["Royal Beach Hotel", "À Dassasgho, du côté du Musée national : une piscine, et une autre pour les enfants."] },
    { at: [-1.51709, 12.36417], url: YT + "VSuN9HEsTGk", cover: "maxres2", stars: 4, price: [53000, 62000], en: ["Ramada Pearl Hotel", "In Koulouba, a short ride from the central market and the cathedral."], fr: ["Ramada Pearl Hotel", "À Koulouba, à quelques minutes du grand marché et de la cathédrale."] },
    { at: [-1.51899, 12.30695], url: TT + "villadelintegration/video/7223420265827405061", stars: 4, price: [69000], web: "https://villa-integration.com/", still: 120, en: ["La Villa de l'Intégration", "In Ouaga 2000, on the south side of the city."], fr: ["La Villa de l'Intégration", "À Ouaga 2000, au sud de la ville."] },
    { at: [-1.47303, 12.30222], url: TT + "mp226officiel2.0/video/7353915291996359941", stars: 4, still: 95, en: ["Viva Hôtel", "In Karpala, in the south-east of the city."], fr: ["Viva Hôtel", "À Karpala, au sud-est de la ville."] },
    { at: [-1.5115, 12.36936], url: YT + "RVRSzyTamhs", cover: "3", stars: 4, price: [21000, 26000], en: ["Villa Yiri Suma", "On Avenue Maurice Yaméogo, close to the centre."], fr: ["Villa Yiri Suma", "Sur l'avenue Maurice Yaméogo, près du centre."] },
    { at: [-1.52532, 12.36482], url: YT + "v2eh7-Ne9oo", cover: "default", price: [27000, 50000], en: ["Hôtel Les Palmiers", "Red walls and trees around a pool, in the centre."], fr: ["Hôtel Les Palmiers", "Des murs rouges et des arbres autour d'une piscine, dans le centre."] },
    { at: [-1.49535, 12.3681], price: [24000, 35000], en: ["AG Hotel", "In the 1200 Logements district, east of the centre."], fr: ["AG Hotel", "Dans le quartier des 1200 Logements, à l'est du centre."] },
    { at: [-1.3694, 12.43251], url: TT + "riim.palace.gampela/video/7713514453353975041", still: 65, en: ["RiiM Palace, Gampéla", "East of the city: pool, garden, restaurant and a resident tortoise."], fr: ["RiiM Palace, Gampéla", "À l'est de la ville : piscine, jardin, restaurant et une tortue à demeure."] },
  ] },
  // Outings people show most on TikTok, found again on Google Maps, 25 December 2026.
  { color: "#8a5a2b", short: { en: "Outings", fr: "Sorties" }, en: "Outings", fr: "Sorties", places: [
    { at: [-1.50955, 12.1654], url: YT + "izfISye-RAQ", cover: "3", page: TT + "clubchahifad", en: ["Club Chahifad", "A large pool with palm trees and islands, south of the city."], fr: ["Club Chahifad", "Une grande piscine avec palmiers et îlots, au sud de la ville."] },
    { at: [-1.59169, 12.26906], url: TT + "adiaexplores/video/7331083810248936710", still: 90, en: ["Le Paradisier", "Restaurant in a green garden, on the Komsilga road."], fr: ["Le Paradisier", "Un restaurant dans un jardin verdoyant, sur la route de Komsilga."] },
    { at: [-1.47808, 12.33891], url: YT + "oDvM3kO1Ldo", cover: "3", page: TT + "ld.lobis/video/7629270396985937174", en: ["Espace Komi", "A former rubbish dump in Karpala, turned into a garden of rocks and sculpted animals."], fr: ["Espace Komi", "Un ancien dépotoir de Karpala, devenu un jardin de rochers et d'animaux sculptés."] },
    { at: [-1.65219, 12.31438], url: TT + "kambs.land.officiel/video/7695732787017469204", still: 52, en: ["Kambs Land", "Pool, games and food under the trees, west of the city."], fr: ["Kambs Land", "Piscine, jeux et repas sous les arbres, à l'ouest de la ville."] },
  ] },
  { color: "#1c8548", short: { en: "City", fr: "Ville" }, en: "Around the city", fr: "Dans la ville", places: [
    { at: [-1.49214, 12.39702], url: YT + "MaJiZc2-s58", cover: "maxres1", en: ["Bangr-Weoogo park", "The city's forest. Renovation work started in August 2026."], fr: ["Parc Bangr-Weoogo", "La forêt de la ville. Des travaux ont commencé en août 2026."] },
    { at: [-1.5562, 12.3865], photo: "echangeur", en: ["Northern interchange", "The city's great crossroads. In December 2026 it took the name of Princess Nabi Poaka Pabré."], fr: ["Échangeur du Nord", "Le grand carrefour de la ville. En décembre 2026, il a pris le nom de la princesse Nabi Poaka Pabré."] },
    { at: [-1.51396, 12.3551], url: YT + "YcdpgD0omZY", cover: "oar3", en: ["Airport", "Where our team waits for you."], fr: ["Aéroport", "Là où notre équipe vous attend."] },
  ] },
];
const PLACES = GROUPS.flatMap((g) => g.places);
const GROUP_OF = PLACES.map((p) => GROUPS.findIndex((g) => g.places.includes(p)));
const tint = (group: number) => ({ "--c": GROUPS[group].color }) as CSSProperties;
const AIRPORT = PLACES[PLACES.length - 1];
const CITY: [Point, Point] = [[-1.541, 12.302], [-1.468, 12.401]];

/** "A day in Ouaga": where the city takes you, from morning to night. `from` is the second where the video shows the place itself. */
const at = (name: string) => PLACES.findIndex((p) => p.en[0] === name);
const DAY: { light: Light; place: number; from?: number }[] = [
  { light: "morning", place: at("Thomas Sankara memorial"), from: 25 },
  { light: "morning", place: at("Ouagadougou Cathedral"), from: 21 },
  { light: "midday", place: at("Rood Woko"), from: 12 },
  { light: "midday", place: at("Village artisanal"), from: 43 },
  { light: "sunset", place: at("Filmmakers' monument") },
  { light: "sunset", place: at("Martyrs' Monument") },
  { light: "night", place: at("La Terra Cotta") },
  { light: "night", place: at("La Belle Étoile") },
  { light: "night", place: at("The Mask") },
];
const PARTS: Light[] = ["morning", "midday", "sunset", "night"];
/** Time of day for each group while people explore by themselves. */
const GROUP_LIGHT: Light[] = ["midday", "midday", "sunset", "night", "midday", "midday", "midday"];
const HOTELS = GROUPS.findIndex((g) => g.en === "Hotels");
const FOOD = GROUPS.findIndex((g) => g.en === "Restaurants");
const NIGHTS = GROUPS.findIndex((g) => g.short.en === "Nights");
const inGroup = (i: number, group: number) => GROUP_OF[i] === group || (group === NIGHTS && !!PLACES[i].nights);
const whatsapp = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const FLIGHT = 3400;
const isVideo = (p: Place) => !!p.url?.startsWith(YT);
/** YouTube's name for a frame. "maxres" and "sd" exist only for some videos: check before using one. */
const frame = (name: string, size: "mq" | "hq") => name.startsWith("oar") ? name : /^(maxres|sd)/.test(name) ? (size === "hq" ? name : name.replace(/^(maxres|sd)/, "mq")) : size + name;
/** The number of a TikTok video. Its own player shows the picture and plays it. One at a time only: TikTok refuses a page that asks for many. */
const tiktok = (p: Place) => (p.url?.startsWith(TT) && p.url.split("/video/")[1]) || null;
const cover = (p: Place, size: "mq" | "hq") => !p.cover ? null : p.cover.startsWith("https://i.") ? p.cover : p.cover.startsWith("https") ? `${p.cover}?width=${size === "mq" ? 320 : 800}` : `https://i.ytimg.com/vi/${p.url!.slice(YT.length)}/${frame(p.cover, size)}.jpg`;
const fcfa = (n: number) => n.toLocaleString("en-US");
const euro = (p: [number, number?]) => `€${p.filter((n) => n !== undefined).map((n) => Math.round(n / 655.957)).join("–")}`; // fixed rate
const price = (p: Place, lang: Lang) => !p.price ? null : p.price[1] ? `${fcfa(p.price[0])}–${fcfa(p.price[1])} FCFA` : `${lang === "fr" ? "dès" : "from"} ${fcfa(p.price[0])} FCFA`;
/** Turn-by-turn directions from where the visitor is, in the phone's own maps app: the app asks for the location, we never see it. */
const directions = ([lng, lat]: Point) => /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=d` : `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
const stay = (p: Place) => (isVideo(p) ? 17000 : p.photo ? 10000 : 8500);

const T = {
  en: { map: "Map of Ouagadougou", start: "Start the day", explore: "Explore the map", leave: "Explore", again: "Watch it again", back: "Back", next: "Next", pause: "Pause", play: "Play", parts: { morning: "Morning", midday: "Midday", sunset: "Sunset", night: "Night" }, endTitle: "Want to see it for real?", endText: "Tell us when you would like to come. Our team in Ouagadougou plans the rest with you.", write: "Write to us on WhatsApp", hello: "Hello, I saw the map of Ouagadougou and I would like to visit.", room: "Ask us for a room", roomText: (hotel: string) => `Hello, I would like a room at ${hotel}, Ouagadougou. My dates: `, stay: "Ask us about other hotels and residences", stayText: "Hello, I am looking for a hotel or a residence in Ouagadougou. My dates and budget: ", stars: (n: number) => `${n} stars`, night: "a night", about: "about", seen: "Seen online, December 2026. Varies with your dates.", best: "Best time:", go: "Best:", hours: "Open:", times: "Google Maps, December 2026. Hours can change.", watch: "Play the video", tiktok: "Watch on TikTok", all: "All", every: "Show all", tick: "Show on the map:", city: "Whole city", below: "More below", close: "Close", failed: "The map can't load here. The list of places still works.", see: "See it on", km: "km from the airport by road.", drive: "See the way", closer: "Back to the place", touch: "Use two fingers to move the map", route: "Directions", me: "Show where I am", lost: "Your location is not available", web: "Website", zoomIn: "Zoom in", zoomOut: "Zoom out", crop: "cropped" },
  fr: { map: "Carte de Ouagadougou", start: "Commencer la journée", explore: "Explorer la carte", leave: "Explorer", again: "Revoir la journée", back: "Retour", next: "Suivant", pause: "Pause", play: "Lire", parts: { morning: "Matin", midday: "Midi", sunset: "Soir", night: "Nuit" }, endTitle: "Envie de voir tout ça en vrai ?", endText: "Dites-nous quand vous aimeriez venir. Notre équipe à Ouagadougou prépare la suite avec vous.", write: "Écrivez-nous sur WhatsApp", hello: "Bonjour, j'ai vu la carte de Ouagadougou et j'aimerais venir.", room: "Demandez-nous une chambre", roomText: (hotel: string) => `Bonjour, je voudrais une chambre à ${hotel}, Ouagadougou. Mes dates : `, stay: "Demandez-nous d'autres hôtels et résidences", stayText: "Bonjour, je cherche un hôtel ou une résidence à Ouagadougou. Mes dates et mon budget : ", stars: (n: number) => `${n} étoiles`, night: "la nuit", about: "environ", seen: "Vu en ligne, décembre 2026. Varie selon vos dates.", best: "Le bon moment :", go: "Idéal :", hours: "Horaires :", times: "Google Maps, décembre 2026. Les horaires peuvent changer.", watch: "Lire la vidéo", tiktok: "Voir sur TikTok", all: "Tout", every: "Tout afficher", tick: "Montrer sur la carte :", city: "Toute la ville", below: "La suite", close: "Fermer", failed: "La carte ne se charge pas ici. La liste des lieux reste disponible.", see: "Voir sur", km: "km de l'aéroport par la route.", drive: "Voir le trajet", closer: "Revenir au lieu", touch: "Utilisez deux doigts pour déplacer la carte", route: "Itinéraire", me: "Montrer ma position", lost: "Votre position n'est pas disponible", web: "Site web", zoomIn: "Zoomer", zoomOut: "Dézoomer", crop: "recadrée" },
};

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = () => window.innerWidth >= 1024;
/** Room taken by whatever floats over the map right now: the list or the day's controls, and the card. */
const room = () => {
  const size = (c: string) => document.querySelector<HTMLElement>(c)?.getBoundingClientRect();
  const card = size(".city-card"), panel = size(".city-panel"), day = size(".city-day");
  if (wide()) return { top: 60, bottom: day ? day.height + 30 : 40, left: card && (day || window.innerWidth >= 1280) ? card.width + 80 : 40, right: panel ? panel.width + 40 : 40 };
  return { top: 50, bottom: (panel ?? day)?.height ?? 40, left: 72, right: 48, ...(card ? { bottom: ((panel ?? day)?.height ?? 0) + card.height + 20 } : {}) };
};

/** The road between two places, from scripts/city-roads.mjs. No road known: no line, never a guess. */
const road = (from: Place, to: Place) => ROADS[`${from.en[0]} > ${to.en[0]}`];
/** Decodes the road and gives the metres-like length at each point, so it draws at an even speed. */
function way(from: Place, to: Place): { points: Point[]; along: number[] } {
  const code = road(from, to)?.[1] ?? "", points: Point[] = [], along: number[] = [];
  for (let i = 0, lat = 0, lng = 0; i < code.length; ) {
    const next = () => { let byte, shift = 0, value = 0; do { byte = code.charCodeAt(i++) - 63; value |= (byte & 31) << shift; shift += 5; } while (byte >= 32); return value & 1 ? ~(value >> 1) : value >> 1; };
    lat += next(); lng += next();
    const last = points[points.length - 1], point: Point = [lng / 1e5, lat / 1e5];
    along.push(last ? along[along.length - 1] + Math.hypot(point[0] - last[0], point[1] - last[1]) : 0);
    points.push(point);
  }
  return { points, along };
}
/** The first part of the road, `k` from 0 to 1. */
const part = ({ points, along }: ReturnType<typeof way>, k: number): Point[] => {
  const goal = (along[along.length - 1] ?? 0) * k, n = along.findIndex((a) => a >= goal);
  if (k >= 1 || n < 0) return points;
  if (n === 0) return [];
  const u = (goal - along[n - 1]) / (along[n] - along[n - 1] || 1), [x1, y1] = points[n - 1], [x2, y2] = points[n];
  return [...points.slice(0, n), [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u]];
};
const line = (coordinates: Point[]) => ({ type: "FeatureCollection" as const, features: coordinates.length > 1 ? [{ type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates } }] : [] });
/** A column of light over the chosen place, with the diamond shape of our band. */
const beam = (at: Point | null) => ({ type: "FeatureCollection" as const, features: at ? [[0.0001, 220], [0.00004, 460]].map(([d, top]) => ({ type: "Feature" as const, properties: { top }, geometry: { type: "Polygon" as const, coordinates: [[[at[0] - d, at[1]], [at[0], at[1] - d], [at[0] + d, at[1]], [at[0], at[1] + d], [at[0] - d, at[1]]]] } })) : [] });

type Box = [left: number, top: number, right: number, bottom: number];
const SIDES = ["right", "left", "top", "bottom"] as const;
/** Puts each name on the first free side of its pin. A name with no free side shows on hover, when chosen, or closer in. */
function placeNames(m: LibreMap, all: HTMLButtonElement[]) {
  // Hotel photos that would cover each other shrink to the diamond until the map is closer. The chosen one keeps its photo.
  const kept: { x: number; y: number }[] = [];
  const near = m.getZoom() > 13.6, [w, h] = near ? [96, 74] : [62, 50];
  all.map((el, i) => ({ el, i })).filter(({ el }) => !el.hidden && el.classList.contains("pin-hotel"))
    .sort((a, b) => Number(b.el.ariaPressed === "true") - Number(a.el.ariaPressed === "true"))
    .forEach(({ el, i }) => {
      const spot = m.project(PLACES[i].at), clash = kept.some((k) => Math.abs(k.x - spot.x) < w && Math.abs(k.y - spot.y) < h);
      el.toggleAttribute("data-small", clash);
      if (!clash) kept.push(spot);
    });
  const shown = all.map((el, i) => ({ el, i })).filter(({ el }) => !el.hidden).map(({ el, i }) => {
    const name = el.lastElementChild as HTMLElement;
    return { el, at: m.project(PLACES[i].at), w: name.offsetWidth, h: name.offsetHeight, r: el.offsetWidth / 2 - 4, v: el.offsetHeight / 2 - 4 };
  });
  const width = m.getContainer().clientWidth - (wide() && document.querySelector(".city-panel") ? 460 : 0);
  const taken: Box[] = shown.map(({ at: { x, y }, r, v }) => [x - r, y - v, x + r, y + v]);
  const sides = shown.map(({ at: { x, y }, w, h, r, v }, i) => {
    const spots: Record<(typeof SIDES)[number], Box> = {
      right: [x + r + 1, y - h / 2, x + r + 6 + w, y + h / 2], left: [x - r - 6 - w, y - h / 2, x - r - 1, y + h / 2],
      top: [x - w / 2, y - v - 2 - h, x + w / 2, y - v - 2], bottom: [x - w / 2, y + v + 2, x + w / 2, y + v + 2 + h],
    };
    const inside = (b: Box) => x < 0 || x > width || (b[0] >= 4 && b[2] <= width - 4);
    const side = SIDES.find((k) => inside(spots[k]) && taken.every((b, j) => j === i || spots[k][2] <= b[0] || spots[k][0] >= b[2] || spots[k][3] <= b[1] || spots[k][1] >= b[3]));
    if (side) taken.push(spots[side]);
    return side ?? "none";
  });
  shown.forEach(({ el }, i) => { el.dataset.side = sides[i]; });
}

/** A TikTok video in TikTok's own player, which shows its picture first. When TikTok turns a visitor away, its black screen gives way to our pattern and a link. */
function Tok({ place, lang }: { place: Place; lang: Lang }) {
  const player = useRef<HTMLIFrameElement>(null);
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    const hear = (e: MessageEvent) => { if (e.origin === "https://www.tiktok.com" && e.source === player.current?.contentWindow && e.data?.type === "onPlayerError") setRefused(true); };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, []);
  return (
    <div className="city-media city-reel">
      {refused
        ? <>{cover(place, "hq") ? <img src={cover(place, "hq")!} alt={place[lang][0]} className="city-cover" data-tall={place.cover?.includes("oar")} /> : <Wall id="city-wall" />}<a className="city-watch" href={place.url} target="_blank" rel="noopener noreferrer"><span>{T[lang].tiktok}</span></a></>
        : <iframe ref={player} data-visible title={place[lang][0]} src={`https://www.tiktok.com/player/v1/${tiktok(place)}?autoplay=0&description=0&music_info=0&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
    </div>
  );
}

/** The first frame of a TikTok or Facebook video, small, in the list. It loads when its row comes into view; if the site refuses, our pattern shows. */
function Still({ place }: { place: Place }) {
  const player = useRef<HTMLIFrameElement>(null);
  const spot = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    const row = spot.current?.parentElement;
    if (!row || seen) return;
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); });
    eye.observe(row);
    return () => eye.disconnect();
  }, [seen]);
  useEffect(() => {
    const hear = (e: MessageEvent) => { if (e.origin === "https://www.tiktok.com" && e.source === player.current?.contentWindow && e.data?.type === "onPlayerError") setRefused(true); };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, []);
  if (refused) return null;
  if (!seen) return <i ref={spot} hidden />;
  const src = place.url!.startsWith(REEL) ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(place.url!)}&show_text=false&width=225&height=400` : `https://www.tiktok.com/player/v1/${tiktok(place)}?autoplay=0&controls=0&description=0&music_info=0&rel=0`;
  return <iframe ref={player} src={src} title="" aria-hidden="true" tabIndex={-1} style={{ marginTop: -place.still! * 0.42 }} />;
}

/** The photo or the video of a place. In the day, the video starts by itself without sound once the camera has landed. */
function Media({ place, lang, auto, from, onWatch }: { place: Place; lang: Lang; auto: boolean; from?: number; onWatch: () => void }) {
  const t = T[lang];
  const [playing, setPlaying] = useState<"no" | "muted" | "sound">("no");
  const video = isVideo(place) ? place.url!.slice(YT.length) : null;
  const photo = place.photo && PHOTOS[place.photo];
  const picture = cover(place, "hq");
  useEffect(() => {
    if (!auto || !video || still()) return;
    const id = window.setTimeout(() => setPlaying((p) => (p === "no" ? "muted" : p)), FLIGHT);
    return () => clearTimeout(id);
  }, [auto, video]);
  // YouTube sometimes shows a sign-in page instead of the video. So the player stays behind our own picture until it says it is playing.
  const player = useRef<HTMLIFrameElement>(null);
  const [showing, setShowing] = useState(false);
  useEffect(() => {
    if (playing === "no") return;
    const hear = (e: MessageEvent) => {
      if (e.source !== player.current?.contentWindow || typeof e.data !== "string") return;
      try { if (JSON.parse(e.data).info?.playerState === 1) setShowing(true); } catch { /* not a message for us */ }
    };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, [playing]);
  // A reel from the place's own Facebook page: Facebook's own player, upright, with its own Play button.
  if (place.url?.startsWith(REEL)) return <div className="city-media city-reel"><iframe data-visible title={place[lang][0]} src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(place.url)}&show_text=false&width=220&height=391`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>;
  if (tiktok(place)) return <Tok key={place.url} place={place} lang={lang} />;
  if (!video && !photo && !picture) return null;
  const visible = showing || playing === "sound"; // someone who pressed Play sees whatever YouTube answers
  return (
    <div className="city-media">
      {photo && place.photo && <Image src={`/burkina/${place.photo}.jpg`} alt={photo[lang]} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />}
      {!photo && <Wall id="city-wall" />}
      {picture && <img src={picture} alt={place[lang][0]} className="city-cover" data-tall={place.cover?.includes("oar")} onError={(e) => { e.currentTarget.hidden = true; }} />}
      {video && playing !== "no" && (
        <iframe key={playing} ref={player} data-visible={visible} tabIndex={visible ? undefined : -1} title={place[lang][0]} src={`https://www.youtube.com/embed/${video}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${from ? `&start=${from}` : ""}&origin=${encodeURIComponent(window.location.origin)}${playing === "muted" ? "&mute=1" : ""}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
          onLoad={(e) => e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "https://www.youtube.com")} />
      )}
      {video && !visible && <button type="button" className="city-watch" onClick={() => { setPlaying("sound"); onWatch(); }}><span>{t.watch}</span></button>}
    </div>
  );
}

type Mode = "day" | "end" | "explore";

/** Opens the map on the restaurants, from a button further down the page. */
export const FOOD_EVENT = "city:food";

export function CityMap({ lang }: { lang: Lang }) {
  const t = T[lang];
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const map = useRef<LibreMap | null>(null);
  const pins = useRef<HTMLButtonElement[]>([]);
  const drawing = useRef(0);
  const [mode, setMode] = useState<Mode>("explore");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [picked, setPicked] = useState<number | null>(null);
  const [group, setGroup] = useState<number | null>(null);
  const [chosen, setChosen] = useState<number[]>([]); // ticked in the list: the map then shows only these
  const [trip, setTrip] = useState(0); // 1: the whole drive from the airport; 0: the place itself
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => { if (mode === "explore" && picked !== null) placeOpened(PLACES[picked].en[0]); }, [mode, picked]);
  const open = mode === "day" ? DAY[step].place : mode === "explore" ? picked : null;
  const light: Light = mode === "day" ? DAY[step].light : mode === "end" ? "night" : GROUP_LIGHT[picked === null ? group ?? 0 : group !== null && inGroup(picked, group) ? group : GROUP_OF[picked]];

  useEffect(() => {
    let gone = false;
    (async () => {
      try {
        const lib = (await import("maplibre-gl")).default;
        if (gone || !box.current) return;
        const m = new lib.Map({
          container: box.current, style: cityStyle(still() ? 0 : 2600), attributionControl: false, minZoom: 2, maxZoom: 18, maxPitch: 70,
          ...(still() ? { bounds: CITY, fitBoundsOptions: { padding: 40 } } : { center: [-1.52, 12.35] as Point, zoom: 10.6 }),
          cooperativeGestures: window.matchMedia("(pointer: coarse)").matches, // phones: one finger scrolls the page, two move the map
          locale: { "CooperativeGesturesHandler.MobileHelpText": t.touch, "GeolocateControl.FindMyLocation": t.me, "GeolocateControl.LocationNotAvailable": t.lost, "NavigationControl.ZoomIn": t.zoomIn, "NavigationControl.ZoomOut": t.zoomOut, "Map.Title": t.map },
        });
        map.current = m;
        m.addControl(new lib.AttributionControl({ compact: true }), "top-left");
        if (wide()) m.addControl(new lib.NavigationControl({ visualizePitch: true }), "top-left");
        else m.addControl(new lib.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true, fitBoundsOptions: { maxZoom: 14 } }), "top-right");
        pins.current = PLACES.map((p, i) => {
          const el = document.createElement("button");
          el.type = "button"; el.className = "pin"; el.hidden = true; el.style.setProperty("--c", GROUPS[GROUP_OF[i]].color); el.setAttribute("aria-label", p[lang][0]); el.setAttribute("aria-pressed", "false");
          if (p.photo) {
            const { props } = getImageProps({ src: `/burkina/${p.photo}.jpg`, alt: "", width: 64, height: 64 });
            const img = document.createElement("img"); img.alt = ""; img.src = props.src; if (props.srcSet) img.srcset = props.srcSet;
            el.classList.add("pin-photo"); el.append(img);
          }
          const small = cover(p, "mq");
          if (small) { const img = document.createElement("img"); img.alt = ""; img.src = small; el.classList.add("pin-photo", "pin-hotel"); el.append(img); }
          const name = document.createElement("span"); name.className = "pin-name"; name.textContent = p[lang][0];
          if (p.stars || p.price) {
            const more = document.createElement("span"), stars = document.createElement("i");
            stars.textContent = "★".repeat(p.stars ?? 0); more.className = "pin-price"; more.append(stars, ` ${price(p, lang) ?? ""}`); name.append(more);
            el.setAttribute("aria-label", [p[lang][0], p.stars && t.stars(p.stars), p.price && `${price(p, lang)} ${t.night}`].filter(Boolean).join(", "));
          }
          el.append(name);
          el.addEventListener("click", () => {
            const stop = DAY.findIndex((d) => d.place === i);
            setPicked(i);
            setMode((now) => { if (now === "day" && stop >= 0) { setStep(stop); return now; } return "explore"; });
          });
          new lib.Marker({ element: el }).setLngLat(p.at).addTo(m);
          return el;
        });
        const names = () => { root.current?.toggleAttribute("data-near", m.getZoom() > 13.6); placeNames(m, pins.current); };
        m.on("move", names); m.on("resize", names);
        document.fonts.ready.then(() => { if (!gone) names(); });
        const pause = () => setPlaying(false);
        m.on("dragstart", pause); m.on("wheel", pause);
        m.once("load", () => {
          if (gone) return;
          setReady(true);
        });
      } catch { if (!gone) setFailed(true); }
    })();
    return () => { gone = true; cancelAnimationFrame(drawing.current); map.current?.remove(); map.current = null; pins.current = []; setReady(false); };
  }, [lang, t]);

  useEffect(() => { if (ready && map.current) setLight(map.current, light); }, [light, ready]);
  // The wheel zooms while exploring; during the day it scrolls the page.
  useEffect(() => { const wheel = map.current?.scrollZoom; if (mode === "explore") wheel?.enable(); else wheel?.disable(); }, [mode, ready]);
  useEffect(() => {
    const food = () => { setPicked(null); setChosen([]); setGroup(FOOD); setMode("explore"); root.current?.scrollIntoView({ behavior: still() ? "auto" : "smooth" }); };
    window.addEventListener(FOOD_EVENT, food);
    return () => window.removeEventListener(FOOD_EVENT, food);
  }, []);

  // Which places show: the stops during the day, one group or all while exploring.
  useEffect(() => {
    pins.current.forEach((el, i) => {
      el.hidden = mode === "end" || (mode === "day" ? !DAY.some((d) => d.place === i) : chosen.length ? !chosen.includes(i) && i !== open : group !== null && !inGroup(i, group));
      el.setAttribute("aria-pressed", String(i === open));
    });
    if (map.current) placeNames(map.current, pins.current);
    const row = list.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.parentElement;
    if (row && list.current) list.current.scrollTo({ left: row.offsetLeft - 20, top: row.offsetTop - 120, behavior: still() ? "auto" : "smooth" });
  }, [mode, group, chosen, open, ready]);

  // Fly to the place and draw the way there: from the stop before during the day, from the airport while exploring.
  useEffect(() => {
    const m = map.current;
    if (!m || !ready || trip) return;
    cancelAnimationFrame(drawing.current);
    const route = m.getSource<GeoJSONSource>("route"), column = m.getSource<GeoJSONSource>("beam");
    const to = open === null ? null : PLACES[open].at;
    column?.setData(beam(to));
    if (!to) { route?.setData(line([])); return; }
    const drive = way(mode === "day" ? PLACES[DAY[Math.max(0, step - 1)].place] : AIRPORT, PLACES[open!]);
    if (still()) route?.setData(line(drive.points));
    else {
      const start = performance.now();
      const draw = (now: number) => { const k = Math.min(1, Math.max(0, now - start) / 2200); route?.setData(line(part(drive, k))); if (k < 1) drawing.current = requestAnimationFrame(draw); };
      drawing.current = requestAnimationFrame(draw);
    }
    m.flyTo({ center: to, zoom: 15.7, pitch: 60, bearing: ((open ?? 0) * 47) % 360 - 180, padding: room(), duration: still() ? 0 : FLIGHT - 200, curve: 1.3 });
  }, [open, mode, step, ready, trip]);

  useEffect(() => setTrip(0), [open, mode]);
  // "See the way": the whole drive from the airport. On phones the card gets smaller first, so the road has room.
  useEffect(() => {
    const m = map.current;
    if (!m || !trip || open === null) return;
    const { points } = way(AIRPORT, PLACES[open]);
    if (!points.length) return;
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]), want = room(), now = m.getPadding();
    m.fitBounds([[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]], { padding: { top: want.top + 40 - (now.top ?? 0), bottom: want.bottom + 20 - (now.bottom ?? 0), left: want.left + 10 - (now.left ?? 0), right: want.right + 10 - (now.right ?? 0) }, pitch: wide() ? 40 : 20, bearing: wide() ? -14 : 0, maxZoom: 15.5, duration: still() ? 0 : 2200 });
  }, [trip, open]);

  // The day moves on by itself: a slow turn around the place, then the next one.
  useEffect(() => {
    if (mode !== "day" || !playing || !ready || still()) return;
    const m = map.current, time = stay(PLACES[DAY[step].place]);
    let turning = false;
    const turn = window.setTimeout(() => { turning = true; m?.easeTo({ bearing: m.getBearing() + 34, duration: time - FLIGHT, easing: (x) => x }); }, FLIGHT);
    const next = window.setTimeout(() => { turning = false; if (step < DAY.length - 1) setStep(step + 1); else setMode("end"); }, time);
    return () => { clearTimeout(turn); clearTimeout(next); if (turning) m?.stop(); };
  }, [mode, step, playing, ready]);

  // A click inside the video is a visitor who wants to watch it: hold the day there.
  useEffect(() => {
    const hold = () => { if (root.current?.contains(document.activeElement) && document.activeElement?.tagName === "IFRAME") setPlaying(false); };
    window.addEventListener("blur", hold);
    return () => window.removeEventListener("blur", hold);
  }, []);

  // Each screen replaces the one before, so the keyboard follows to its main button.
  const seen = useRef<Mode>(mode);
  useEffect(() => { if (seen.current !== mode) { seen.current = mode; root.current?.querySelector<HTMLElement>("[data-first]")?.focus({ preventScroll: true }); } }, [mode]);

  const whole = useCallback((g: number | null, only: number[] = []) => {
    const m = map.current;
    if (!m) return;
    const all = only.length ? only.flatMap((i) => PLACES[i].at) : g === null ? CITY.flat() : GROUPS[g].places.filter((p) => p.at[0] < -1.4).flatMap((p) => p.at);
    const xs = all.filter((_, i) => i % 2 === 0), ys = all.filter((_, i) => i % 2 === 1);
    // The map adds its current padding to the one we ask for, so ask only for the difference.
    const want = room(), now = m.getPadding();
    const padding = { top: want.top - (now.top ?? 0), bottom: want.bottom - (now.bottom ?? 0), left: want.left - (now.left ?? 0), right: want.right - (now.right ?? 0) };
    m.fitBounds([[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]], { padding, pitch: 48, bearing: -14, maxZoom: 14, duration: still() ? 0 : 2200 });
  }, []);
  // The whole city, or a whole group, whenever no place is chosen.
  useEffect(() => { if (ready && ((mode === "explore" && picked === null) || mode === "end")) whole(mode === "end" ? null : group, mode === "end" ? [] : chosen); }, [mode, picked, group, chosen, ready, whole]);

  const begin = () => { setStep(0); setPlaying(true); setMode("day"); };
  const explore = () => { setPicked(null); setGroup(null); setMode("explore"); };
  const filter = (g: number | null) => { setPicked(null); setGroup(g); if (g === group && picked === null) whole(g, chosen); };
  const tick = (i: number) => { setPicked(null); setChosen(chosen.includes(i) ? chosen.filter((c) => c !== i) : [...chosen, i]); };
  const every = () => { setPicked(null); setChosen([]); };
  const go = (n: number) => { if (n >= DAY.length) setMode("end"); else setStep(Math.max(0, n)); };

  const place = open === null ? null : PLACES[open];
  const photo = place?.photo && PHOTOS[place.photo];
  const distance = mode === "explore" && place && place !== AIRPORT ? road(AIRPORT, place)?.[0].toLocaleString(lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 }) : null;
  const site = (url: string) => <><Logo url={url} />{t.see} {siteOf(url)}</>;

  return (
    <section ref={root} id="map" className="city" data-mode={mode} data-light={light}>
      <div ref={box} className="city-canvas" />
      {failed && <p role="status" className="city-card p-5">{t.failed}</p>}

      {mode === "end" && (
        <div className="city-end on-dark">
          <h2>{t.endTitle}</h2>
          <p>{t.endText}</p>
          <div className="city-acts">
            <a data-first className="btn btn-millet" href={whatsapp(t.hello)} target="_blank" rel="noopener noreferrer">{t.write}</a>
            <button type="button" className="plain" onClick={explore}>{t.explore}</button>
            <button type="button" className="plain" onClick={begin}>{t.again}</button>
          </div>
        </div>
      )}

      {place && (
        <div className="city-card" style={open === null ? undefined : tint(GROUP_OF[open])} data-hotel={open !== null && (GROUP_OF[open] === HOTELS || (!!place.hours && !!place.cover))} data-trip={trip > 0} key={`${mode}-${place.en[0]}`}>
          <Media place={place} lang={lang} auto={mode === "day"} from={mode === "day" ? DAY[step].from : undefined} onWatch={() => setPlaying(false)} />
          {mode === "explore" && <button type="button" className="city-close" aria-label={t.close} onClick={() => setPicked(null)}>×</button>}
          <div className="city-text">
            <div role="status">
              <h2>{place[lang][0]}</h2>
              <p className="mt-2">{place[lang][1]}</p>
            </div>
            {(place.stars || place.price) && (
              <div className="city-rate">
                {place.stars && <p><span aria-hidden="true" className="city-stars">{"★".repeat(place.stars)}</span><span className="sr-only">{t.stars(place.stars)}</span></p>}
                {place.price && <p><strong>{price(place, lang)}</strong> {t.night} <span className="city-euro">({t.about} {euro(place.price)})</span></p>}
                {place.price && <p className="city-credit">{t.seen}</p>}
              </div>
            )}
            {place.hours && (
              <div className="city-rate city-when">
                {place.best && <p>{t.best} <strong>{place.best[lang]}</strong></p>}
                <p>{t.hours} {place.hours[lang]}.</p>
                {place.best && !place.hours.en.startsWith("hours not") && <p className="city-credit">{t.times}</p>}
              </div>
            )}
            <div className="city-way">
              {distance && <p className="city-km"><strong>{distance}</strong> {t.km} <button type="button" className="plain" onClick={() => setTrip(trip ? 0 : 1)}>{trip ? t.closer : t.drive}</button></p>}
              {mode === "explore" && <a className="btn city-go" href={directions(place.at)} target="_blank" rel="noopener noreferrer">{t.route}</a>}
            </div>
            {open !== null && GROUP_OF[open] === HOTELS && <a className="btn btn-millet city-room" href={whatsapp(t.roomText(place[lang][0]))} target="_blank" rel="noopener noreferrer">{t.room}</a>}
            {place.url && !place.url.startsWith(REEL) && <a className="plain inline-flex items-center font-bold" href={place.url} target="_blank" rel="noopener noreferrer">{site(place.url)}</a>}
            {place.page && <a className="plain city-page inline-flex items-center font-bold" href={place.page} target="_blank" rel="noopener noreferrer">{site(place.page)}</a>}
            {place.web && <a className="plain city-page inline-flex items-center font-bold" href={place.web} target="_blank" rel="noopener noreferrer"><Globe />{t.web}</a>}
            {place.credit && <p className="city-credit">Photo: <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${place.credit.page}`} target="_blank" rel="noreferrer">{place.credit.author}</a>, <a className="underline" href={place.credit.url} target="_blank" rel="noreferrer">{place.credit.license}</a>, {t.crop}</p>}
            {photo && <p className="city-credit">Photo: <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${photo.page}`} target="_blank" rel="noreferrer">{photo.author}</a>, <a className="underline" href={photo.url} target="_blank" rel="noreferrer">{photo.license}</a>, {t.crop}</p>}
          </div>
        </div>
      )}

      {mode === "day" && (
        <div className="city-day">
          <div className="city-parts">
            {PARTS.map((part) => {
              const stops = DAY.map((d, i) => ({ ...d, i })).filter((d) => d.light === part);
              return (
                <button key={part} type="button" aria-current={part === light ? "step" : undefined} onClick={() => go(stops[0].i)} style={{ flexGrow: stops.length }}>
                  <span className="city-bars">{stops.map(({ i }) => (
                    <i key={i} data-state={i < step ? "done" : i === step ? "now" : "next"} data-playing={playing}><b key={`${step}-${playing}`} style={{ animationDuration: `${stay(PLACES[DAY[i].place])}ms` }} /></i>
                  ))}</span>
                  {t.parts[part]}
                </button>
              );
            })}
          </div>
          <div className="city-keys">
            <button type="button" className="plain" disabled={step === 0} onClick={() => go(step - 1)}>{t.back}</button>
            <button data-first type="button" className="btn btn-millet" onClick={() => setPlaying(!playing)}>{playing ? t.pause : t.play}</button>
            <button type="button" className="plain" onClick={() => go(step + 1)}>{t.next}</button>
            <button type="button" className="plain city-leave" onClick={explore}>{t.leave}</button>
          </div>
        </div>
      )}

      {mode === "explore" && (
        <div className="city-panel">
          <div className="city-head">
            <h1>{t.map}</h1>
            <div className="city-acts">
              <button data-first type="button" className="btn btn-millet" onClick={begin}>{t.start}</button>
              {chosen.length ? <button type="button" className="plain" onClick={every}>{t.every}</button> : <button type="button" className="plain" onClick={() => filter(null)}>{t.city}</button>}
              <a className="plain inline-flex items-center" href="#more">{t.below}</a>
            </div>
            <div className="city-tabs" role="group" aria-label={t.map}>
              <button type="button" aria-pressed={group === null} onClick={() => filter(null)}>{t.all}</button>
              {GROUPS.map((g, i) => <button key={g.en} type="button" className="city-tint" style={tint(i)} aria-pressed={group === i} aria-label={g[lang]} onClick={(e) => { filter(i); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest" }); }}>{g.short[lang]}</button>)}
            </div>
          </div>
          <ul ref={list} className="city-list">
            {chosen.length > 0 && <li className="city-every"><button type="button" onClick={every}>{t.every}</button></li>}
            {PLACES.map((p, i) => (group === null || inGroup(i, group)) && (
              <li key={p.en[0]} style={tint(GROUP_OF[i])}><button type="button" role="checkbox" className="city-tick" aria-checked={chosen.includes(i)} aria-label={`${t.tick} ${p[lang][0]}`} onClick={() => tick(i)} /><button type="button" className="city-row" aria-pressed={i === open} onClick={() => setPicked(i)}>
                <span className="city-hotel">
                  <span className="city-thumb" data-film={!!p.url}>{p.photo ? <Image src={`/burkina/${p.photo}.jpg`} alt="" width={84} height={56} /> : p.cover ? <img src={cover(p, "mq")!} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} /> : p.still !== undefined && <Still place={p} />}</span>
                  <span>{p[lang][0]}{(p.stars || p.price) && <small>{p.stars && <><span aria-hidden="true" className="city-stars">{"★".repeat(p.stars)}</span><span className="sr-only">{t.stars(p.stars)}</span> </>}{price(p, lang)}</small>}{p.best && <small>{t.go} {p.best[lang]}</small>}{!p.stars && !p.price && !p.best && <small>{p[lang][1]}</small>}</span>
                </span>
              </button></li>
            ))}
            {group === HOTELS
              && <li className="city-more"><p className="city-credit">{t.seen}</p><a href={whatsapp(t.stayText)} target="_blank" rel="noopener noreferrer">{t.stay}</a></li>}
          </ul>
        </div>
      )}
    </section>
  );
}
