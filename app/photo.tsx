import Image from "next/image";

const BY = "https://creativecommons.org/licenses/by/4.0/";
export const PHOTOS = {
  cathedrale: { w: 2000, h: 1125, author: "Sputniktilt", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Cathedrale_Ouagadougou.jpg", en: "Ouagadougou cathedral in late light", fr: "La cathédrale de Ouagadougou en fin de journée" },
  memorial: { w: 1400, h: 1050, author: "Yendifa", license: "CC BY 4.0", url: BY, page: "M%C3%A9morial_Thomas_Sankara.jpg", en: "Entrance of the Thomas Sankara memorial", fr: "L'entrée du Mémorial Thomas Sankara" },
  cineastes: { w: 1323, h: 1400, author: "Rikyelle Momo Nguematio", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Place_des_cin%C3%A9astes.jpg", en: "The filmmakers' monument, city centre", fr: "Le monument des cinéastes, au centre-ville" },
  laongo: { w: 1400, h: 936, author: "Yendifa", license: "CC BY 4.0", url: BY, page: "Entr%C3%A9e_sculpture_sur_granite_de_Laongo.jpg", en: "Entrance of the Laongo sculpture site", fr: "L'entrée du site de sculpture de Laongo" },
  or: { w: 1200, h: 800, author: "IAMGOLD", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Essakane_Mill_in_Burkina_Faso.jpg", en: "The Essakane gold plant at night", fr: "L'usine d'or d'Essakane, la nuit" },
  maraichage: { w: 1400, h: 933, author: "Jacoma226", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Harmonie_v%C3%A9g%C3%A9tale.jpg", en: "A market garden, 2025", fr: "Un jardin maraîcher, 2025" },
  cereales: { w: 1400, h: 933, author: "Jacoma226", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Sortie_terrain_29.jpg", en: "Grain in woven baskets, 2025", fr: "Des céréales dans des paniers tressés, 2025" },
  mebo: { w: 1400, h: 1050, author: "Kirakoya Tidiane", license: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/", page: "Lancement_officiel_de_Faso_M%C3%AAbo_%C3%A0_Ouahigouya_11.jpg", en: "Laying paving stones at the Faso Mêbo launch in Ouahigouya, August 2026", fr: "La pose de pavés au lancement de Faso Mêbo à Ouahigouya, août 2026" },
  mausolee: { w: 1400, h: 1050, author: "Yendifa", license: "CC BY 4.0", url: BY, page: "Le_Mausol%C3%A9e_Thomas_Sankara.jpg", en: "The Thomas Sankara mausoleum, 2025", fr: "Le mausolée Thomas Sankara, 2025" },
  echangeur: { w: 1400, h: 1050, author: "Séba79", license: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/", page: "Echangeur_du_Nord.jpg", en: "The northern interchange in Ouagadougou, 2025", fr: "L'échangeur du Nord à Ouagadougou, 2025" },
  concert: { w: 1400, h: 1328, author: "Yendifa", license: "CC BY 4.0", url: BY, page: "Z%C3%AAdess.jpg", en: "Zêdess in concert, September 2026", fr: "Zêdess en concert, septembre 2026" },
  poulet: { w: 1050, h: 1400, author: "Lionoor20", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "Poulet_brais%C3%A9_au_Burkina_Faso.jpg", en: "Chicken on the grill", fr: "Le poulet braisé sur la grille" },
  toecin: { w: 1050, h: 1400, author: "Ibrahim Somgalia Guitti", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", page: "TOECIN_yaar_%28le_march%C3%A9_de_TOECIN_%C3%A0_Tampouy%29_01.jpg", en: "Toecin market, in the Tampouy district, 2025", fr: "Le marché de Toecin, à Tampouy, 2025" },
  crocodile: { w: 1400, h: 918, author: "Marco Schmidt", license: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/", page: "Bazoule_sacred_crocodiles_MS_6709cropped.JPG", en: "A sacred crocodile at Bazoulé", fr: "Un crocodile sacré de Bazoulé" },
  fespaco: { w: 1400, h: 1050, author: "Yendifa", license: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/", page: "29e_FESPACO.jpg", en: "Opening ceremony of the 29th FESPACO, 2025", fr: "La cérémonie d'ouverture du 29e FESPACO, 2025" },
};

export function Photo({ id, lang, ratio, sizes, dark }: { dark?: boolean; id: keyof typeof PHOTOS; lang: "en" | "fr"; ratio: string; sizes: string }) {
  const p = PHOTOS[id];
  return (
    <figure>
      <Image src={`/burkina/${id}.jpg`} alt={p[lang]} width={p.w} height={p.h} sizes={sizes} className="w-full object-cover" style={{ aspectRatio: ratio }} />
      <figcaption className="mt-2 text-sm" style={{ color: dark ? "#d9d2c8" : "var(--muted)" }}>
        {p[lang]}. Photo: <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${p.page}`} target="_blank" rel="noreferrer">{p.author}</a>, <a className="underline" href={p.url} target="_blank" rel="noreferrer">{p.license}</a>{lang === "fr" ? ", recadrée" : ", cropped"}
      </figcaption>
    </figure>
  );
}
