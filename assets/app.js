/* Coloc & Home — Shared bilingual FR/EN engine, gallery, favorites, quick-question modal & Formspree forms */
(function () {
  "use strict";

  const FORMSPREE_URL = "https://formspree.io/f/mvkzqbgr";
  const IS_SUBPAGE = document.body.dataset.subpage === "true";
  const ASSET_PREFIX = IS_SUBPAGE ? "../" : "";

  function resolveRoute(cleanPath) {
    if (window.location.protocol !== "file:") return cleanPath;
    const [pathPart, hashPart] = cleanPath.split("#");
    const [routeOnly, queryPart] = pathPart.split("?");
    let mapped = "";
    if (routeOnly === "/" || routeOnly === "") {
      mapped = IS_SUBPAGE ? "../index.html" : "index.html";
    } else {
      const slug = routeOnly.replace(/^\//, "").replace(/\/$/, "");
      mapped = (IS_SUBPAGE ? "../" : "") + slug + "/index.html";
    }
    if (queryPart) mapped += "?" + queryPart;
    if (hashPart) mapped += "#" + hashPart;
    return mapped;
  }

  function resolveMedia(relPath) {
    return ASSET_PREFIX + relPath.replace(/^\//, "");
  }

  const APARTMENTS = [
    {
      id: 34,
      slug: "/colocation-bron-mermoz-pinel-appart-34",
      sector: "bron",
      available: true,
      availableRooms: 1,
      formOptionValue: "Bron Mermoz-Pinel — Appartement 34 (1 ch. dispo)",
      city: "Bron",
      neighborhood: "Mermoz-Pinel",
      totalSize: "75 m²",
      price: 460,
      dpe: { letter: "D", value: { fr: "Classe énergie D", en: "Energy rating D" } },
      badgeColor: "bg-emerald-600",
      video: "media/appart-34/visite.mp4",
      i18n: {
        fr: {
          title: "Colocation Bron Mermoz-Pinel — Appart 34",
          shortTitle: "Bron Mermoz-Pinel #34",
          roomsCount: "3 colocataires max",
          priceDetail: "400 € loyer + 60 € charges",
          chargesIncluded: "Chauffage, eau, gaz et électricité inclus",
          chargesNote: "Box internet partagée librement entre colocataires",
          deposit: "800 €",
          badge: "1 chambre disponible",
          transportShort: "Au pied du Métro D (Mermoz-Pinel), Tram T6 & Bus C15 Express",
          description: "Chambre meublée à louer en colocation étudiante et jeune active (colocation féminine entre filles, 100 % femmes, 3 colocataires maximum) dans un appartement lumineux de 75 m² à Bron Mermoz-Pinel (limite Lyon 8ᵉ), loué de particulier à particulier sans frais d'agence (460 € charges comprises). Idéal étudiante, alternante, stagiaire ou Erasmus : vrai grand salon lumineux, espace nuit bien séparé et rencontre préalable avec les colocataires avant engagement. Chambre équipée : lit simple de qualité, bureau, rangements et fermeture à clé.",
          transports: [
            "Métro D (Mermoz-Pinel) & Tram T6 au pied de la résidence (limite Lyon 8ᵉ)",
            "Tram T6 direct vers l'Université Lyon I — Claude Bernard (Campus de la Doua) & Hôpitaux Est",
            "Métro D direct : Grange Blanche (Fac de Médecine, IFSI), Lyon III Manufacture des Tabacs, Bellecour",
            "Bus C15 Express (accès direct Université Lyon II — Porte des Alpes) & station de covoiturage",
            "Commerces & parcs à deux pas : Galeries Lafayette, Intermarché, Auchan, Parc de Parilly & Bois des Essarts"
          ],
          amenities: [
            "Colocation 100 % femmes (3 max)",
            "Bail individuel sans solidarité ni durée min. de 12 mois",
            "Éligible APL / CAF • 0 € frais d'agence",
            "Rencontre colocataires avant engagement",
            "Chambre fermant à clé (lit simple, bureau, rangements)",
            "Vrai grand salon lumineux",
            "Espace nuit bien séparé",
            "Vue dégagée sur espaces verts",
            "Chauffage, eau, gaz & électricité inclus",
            "DPE Classe D • Garant physique, GarantMe ou SmartGarant"
          ],
          rules: [
            "Colocation exclusivement féminine (3 colocataires max)",
            "Logement non-fumeur • Animaux non acceptés",
            "Garant physique (parents/proche), GarantMe ou SmartGarant (Visale non proposée)",
            "Box internet partagée entre colocataires"
          ]
        },
        en: {
          title: "Shared Flat Bron Mermoz-Pinel — Flat 34",
          shortTitle: "Bron Mermoz-Pinel #34",
          roomsCount: "3 flatmates max",
          priceDetail: "€400 base rent + €60 charges",
          chargesIncluded: "Heating, water, gas & electricity included",
          chargesNote: "High-speed Internet shared freely among flatmates",
          deposit: "€800",
          badge: "1 room available",
          transportShort: "Steps from Metro D (Mermoz-Pinel), Tram T6 & Bus C15 Express",
          description: "Furnished bedroom for students or young professionals in a women-only shared flat (3 flatmates max, bright 75 m² apartment in Bron Mermoz-Pinel, bordering Lyon 8th), direct from private landlords with no agency fees (€460 utilities included). Ideal for university, internship, or Erasmus stays: real sunlit living room, quiet separated sleeping area, and meet-and-greet before committing. Lockable bedroom with single bed, desk, and storage.",
          transports: [
            "Metro D (Mermoz-Pinel) & Tram T6 right at the doorstep (bordering Lyon 8th)",
            "Direct Tram T6 to Lyon I University — Claude Bernard (La Doua Campus) & East Hospitals",
            "Direct Metro D to Grange Blanche (Medical School, Nursing / IFSI), Lyon III Manufacture des Tabacs & Bellecour",
            "Bus C15 Express (direct to Lyon II Porte des Alpes Campus) & carpool stop",
            "Shops & parks nearby: Galeries Lafayette, Intermarché, Auchan, Parc de Parilly & Bois des Essarts"
          ],
          amenities: [
            "Women-only flatshare (3 max)",
            "Individual lease — no joint liability, no 12-month minimum",
            "CAF / APL eligible • €0 agency fees",
            "Meet flatmates before committing",
            "Lockable bedroom (single bed, desk, storage)",
            "Real sunlit spacious living room",
            "Separate quiet sleeping area",
            "Open view over green spaces",
            "Heating, water, gas & electricity included",
            "Energy Rating D • Individual guarantor, GarantMe or SmartGarant"
          ],
          rules: [
            "Women-only shared flat (3 flatmates maximum)",
            "Non-smoking apartment • No pets",
            "Personal guarantor (parents/relative), GarantMe or SmartGarant (Visale not offered)",
            "Internet subscription shared freely among flatmates"
          ]
        }
      },
      photos: [
        { src: "media/appart-34/01-salon.jpg", caption: { fr: "Vrai grand salon lumineux", en: "Spacious sunlit living room" } },
        { src: "media/appart-34/02-salon-vue.jpg", caption: { fr: "Salon et accès cuisine", en: "Living room & kitchen access" } },
        { src: "media/appart-34/03-cuisine.jpg", caption: { fr: "Cuisine équipée", en: "Equipped kitchen" } },
        { src: "media/appart-34/04-chambre-2.jpg", caption: { fr: "Chambre meublée", en: "Furnished bedroom" } },
        { src: "media/appart-34/05-chambre-3.jpg", caption: { fr: "Chambre lumineuse avec bureau", en: "Bright bedroom with desk" } },
        { src: "media/appart-34/06-chambre-3-angle.jpg", caption: { fr: "Chambre — autre angle", en: "Bedroom — alternate view" } },
        { src: "media/appart-34/07-salle-de-bain.jpg", caption: { fr: "Salle de bain", en: "Bathroom" } },
        { src: "media/appart-34/08-exterieur.jpg", caption: { fr: "Vue dégagée sur la verdure", en: "Open view over greenery" } }
      ]
    },
    {
      id: 1,
      slug: "/colocation-saint-priest-tram-t2",
      sector: "saint-priest",
      available: true,
      availableRooms: 2,
      formOptionValue: "Saint-Priest Hôtel de Ville — Place Molière (2 ch. dispo)",
      city: "Saint-Priest",
      neighborhood: "Place Molière (Hôtel de Ville)",
      totalSize: "86 m²",
      price: 460,
      dpe: { letter: "D", value: { fr: "Classe énergie D (181 – 250 kWhEP/m².an)", en: "Energy rating D (181 – 250 kWhEP/m².yr)" } },
      badgeColor: "bg-emerald-600",
      video: "media/saint-priest/visite.mp4",
      i18n: {
        fr: {
          title: "Colocation Saint-Priest — Tram T2 Hôtel de Ville",
          shortTitle: "Saint-Priest Tram T2",
          roomsCount: "3 colocataires max",
          priceDetail: "460 € charges comprises",
          chargesIncluded: "Chauffage, eau et électricité inclus",
          chargesNote: "Box internet partagée librement entre colocataires",
          deposit: "800 € (sans frais d'agence)",
          badge: "2 chambres disponibles",
          transportShort: "Au pied du Tram T2 (Hôtel de Ville) — Parc Tech 10 min, Bron 15 min, Grange Blanche 20 min",
          description: "Deux chambres meublées à louer en colocation étudiante et jeune active (colocation féminine entre filles, 100 % femmes, 3 colocataires maximum) dans un grand appartement T4 de 86 m² avec accès PMR, situé Place Molière au pied du Tram T2 Hôtel de Ville à Saint-Priest. Location de particulier à particulier sans frais d'agence (460 € charges comprises), idéale étudiante, alternante, stagiaire ou Erasmus. Très beau salon lumineux, cuisine équipée avec lave-vaisselle, grand cellier, salle de bain, WC séparé et deux balcons (dont un privatif). Chaque chambre ferme à clé avec lit double 140 × 190 cm, bureau, table de nuit et commode.",
          transports: [
            "Au pied du Tramway T2 (arrêt Saint-Priest Hôtel de Ville)",
            "Parc Technologique de Bron – Saint-Priest à 10 min en Tram T2",
            "Université Lyon II (Campus Porte des Alpes — Bron) à 15 min",
            "Grange Blanche (Fac de Médecine, IFSI, Hôpitaux Est) à 20 min • Correspondance Tram T6 vers Lyon I La Doua",
            "Gare de Lyon Perrache en direct (40 min) & accès rapide Lyon 8ᵉ / Bellecour"
          ],
          amenities: [
            "Grand appartement 86 m² • Accès PMR",
            "Lit double 140 × 190 cm + bureau + commode",
            "2 balcons (dont 1 balcon privatif)",
            "Cuisine équipée avec lave-vaisselle",
            "Grand cellier & nombreux rangements",
            "Salle de bain + WC séparé",
            "3 chambres fermant à clé • Espace nuit séparé",
            "Bail individuel sans solidarité ni durée min. de 12 mois",
            "Éligible APL / CAF • 0 € frais d'agence",
            "DPE Classe D • Chauffage, eau & électricité inclus"
          ],
          rules: [
            "Colocation exclusivement féminine (3 colocataires max)",
            "Logement non-fumeur • Animaux non acceptés",
            "Garant physique (parents/proche), GarantMe ou SmartGarant (Visale non proposée)",
            "Box internet partagée entre colocataires"
          ]
        },
        en: {
          title: "Shared Flat Saint-Priest — Tram T2 Hôtel de Ville",
          shortTitle: "Saint-Priest Tram T2",
          roomsCount: "3 flatmates max",
          priceDetail: "€460 utilities included",
          chargesIncluded: "Heating, water & electricity included",
          chargesNote: "High-speed Internet shared freely among flatmates",
          deposit: "€800 (€0 agency fees)",
          badge: "2 rooms available",
          transportShort: "Right by Tram T2 (Hôtel de Ville) — Tech Park 10 min, Bron 15 min, Grange Blanche 20 min",
          description: "Two furnished rooms for students or young professionals in a women-only shared flat (3 flatmates max, spacious 86 m² step-free PMR apartment) on Place Molière right by Tram T2 Hôtel de Ville in Saint-Priest. Direct from private landlords with no agency fees (€460 utilities included), ideal for university, internship, or Erasmus stays. Bright living room, equipped kitchen with dishwasher, large pantry, bathroom, separate WC, and two balconies (including one private). Each lockable bedroom includes a 140 × 190 cm double bed, desk, nightstand, and dresser.",
          transports: [
            "Right at the foot of Tram T2 (Saint-Priest Hôtel de Ville stop)",
            "Bron – Saint-Priest Technology Park in 10 min via Tram T2",
            "Lyon II University (Porte des Alpes Campus — Bron) in 15 min",
            "Grange Blanche (Medical Faculty, Nursing / IFSI, East Hospitals) in 20 min • Tram T6 connection to Lyon I La Doua",
            "Direct to Lyon Perrache train station (40 min) & easy access to Lyon 8th / Bellecour"
          ],
          amenities: [
            "Spacious 86 m² flat • Step-free PMR access",
            "Double bed 140 × 190 cm + desk + dresser",
            "2 balconies (including 1 private balcony)",
            "Equipped kitchen with dishwasher",
            "Large pantry & abundant storage",
            "Bathroom + separate WC",
            "3 lockable bedrooms • Separate sleeping area",
            "Individual lease — no joint liability, no 12-month minimum",
            "CAF / APL eligible • €0 agency fees",
            "Energy Rating D • Heating, water & electricity included"
          ],
          rules: [
            "Women-only shared flat (3 flatmates maximum)",
            "Non-smoking apartment • No pets",
            "Personal guarantor (parents/relative), GarantMe or SmartGarant (Visale not offered)",
            "Internet subscription shared freely among flatmates"
          ]
        }
      },
      photos: [
        { src: "media/saint-priest/01-salon.jpg", caption: { fr: "Grand séjour lumineux & accès balcon", en: "Bright living room & balcony access" } },
        { src: "media/saint-priest/02-salon-sejour.jpg", caption: { fr: "Salon et coin repas", en: "Living & dining area" } },
        { src: "media/saint-priest/03-salon-angle.jpg", caption: { fr: "Salon — vue d'ensemble", en: "Living room — overview" } },
        { src: "media/saint-priest/04-salon-detail.jpg", caption: { fr: "Espace détente", en: "Lounge corner" } },
        { src: "media/saint-priest/05-cuisine.jpg", caption: { fr: "Cuisine équipée avec lave-vaisselle", en: "Equipped kitchen with dishwasher" } },
        { src: "media/saint-priest/06-cuisine-angle.jpg", caption: { fr: "Cuisine — rangements", en: "Kitchen storage" } },
        { src: "media/saint-priest/07-cuisine-equipement.jpg", caption: { fr: "Équipements cuisine", en: "Kitchen appliances" } },
        { src: "media/saint-priest/08-chambre-1.jpg", caption: { fr: "Chambre 1 — lit double 140×190, dressing & bureau", en: "Bedroom 1 — 140×190 double bed, wardrobe & desk" } },
        { src: "media/saint-priest/09-chambre-1-bureau.jpg", caption: { fr: "Chambre 1 — bureau & balcon privatif", en: "Bedroom 1 — desk & private balcony" } },
        { src: "media/saint-priest/10-chambre-2.jpg", caption: { fr: "Chambre 2 équipée", en: "Furnished Bedroom 2" } },
        { src: "media/saint-priest/11-salle-de-bain.jpg", caption: { fr: "Salle de bain", en: "Bathroom" } },
        { src: "media/saint-priest/12-entree.jpg", caption: { fr: "Entrée & grand cellier", en: "Hallway & large pantry" } }
      ]
    },
    {
      id: 20,
      slug: "/colocation-bron-mermoz-pinel-appart-20",
      sector: "bron",
      available: false,
      availableRooms: 0,
      formOptionValue: "Bron Mermoz-Pinel — Appartement 20 (Liste d'attente)",
      city: "Bron",
      neighborhood: "Mermoz-Pinel",
      totalSize: "75 m²",
      price: 460,
      dpe: { letter: "D", value: { fr: "Classe énergie D", en: "Energy rating D" } },
      badgeColor: "bg-slate-700",
      video: "media/appart-20/visite.mp4",
      i18n: {
        fr: {
          title: "Colocation Bron Mermoz-Pinel — Appart 20",
          shortTitle: "Bron Mermoz-Pinel #20",
          roomsCount: "3 colocataires max",
          priceDetail: "400 € loyer + 60 € charges",
          chargesIncluded: "Chauffage, eau, gaz et électricité inclus",
          chargesNote: "Box internet partagée librement entre colocataires",
          deposit: "800 €",
          badge: "Complet • Liste d'attente",
          transportShort: "Même résidence que l'Appart 34 — Métro D, Tram T6 & Bus C15 Express",
          description: "Colocation étudiante et jeune active (colocation féminine entre filles, 100 % femmes, 3 colocataires maximum) dans un appartement lumineux de 75 m² (configuration identique à l'Appart 34) à Bron Mermoz-Pinel (limite Lyon 8ᵉ), au pied du Métro D et du Tram T6. Loué de particulier à particulier sans frais d'agence (460 € charges comprises) : grand salon lumineux avec verrière, cuisine moderne équipée, espace nuit séparé et chambres fermant à clé. Actuellement complet : inscrivez-vous sur liste d'attente pour être prévenue en priorité dès qu'une chambre se libère (ou découvrez l'Appart 34 disponible immédiatement dans la même résidence).",
          transports: [
            "Métro D (Mermoz-Pinel) & Tram T6 au pied de la résidence (limite Lyon 8ᵉ)",
            "Tram T6 direct vers l'Université Lyon I — Claude Bernard (Campus de la Doua) & Hôpitaux Est",
            "Métro D direct : Grange Blanche (Fac de Médecine, IFSI), Lyon III Manufacture des Tabacs, Bellecour",
            "Bus C15 Express (accès direct Université Lyon II — Porte des Alpes) & station de covoiturage",
            "Parc arboré de la résidence, Galeries Lafayette, Intermarché, Auchan, Parc de Parilly & Bois des Essarts"
          ],
          amenities: [
            "Colocation 100 % femmes (3 max)",
            "Bail individuel sans solidarité ni durée min. de 12 mois",
            "Éligible APL / CAF • 0 € frais d'agence",
            "Vrai grand salon avec verrière & coin repas",
            "Cuisine moderne équipée",
            "Chambres équipées fermant à clé",
            "Espace nuit bien séparé",
            "Parc arboré au pied de la résidence",
            "Chauffage, eau, gaz & électricité inclus",
            "DPE Classe D • Garant physique, GarantMe ou SmartGarant"
          ],
          rules: [
            "Actuellement complet — liste d'attente prioritaire ouverte",
            "Colocation exclusivement féminine (3 colocataires max)",
            "Garant physique (parents/proche), GarantMe ou SmartGarant (Visale non proposée)",
            "Box internet partagée entre colocataires"
          ]
        },
        en: {
          title: "Shared Flat Bron Mermoz-Pinel — Flat 20",
          shortTitle: "Bron Mermoz-Pinel #20",
          roomsCount: "3 flatmates max",
          priceDetail: "€400 base rent + €60 charges",
          chargesIncluded: "Heating, water, gas & electricity included",
          chargesNote: "High-speed Internet shared freely among flatmates",
          deposit: "€800",
          badge: "Full • Waitlist",
          transportShort: "Same residence as Flat 34 — Metro D, Tram T6 & Bus C15 Express",
          description: "Student & young professional women-only flatshare (3 flatmates max, bright 75 m² apartment identical to Flat 34) in Bron Mermoz-Pinel (bordering Lyon 8th), steps from Metro D and Tram T6. Direct from private landlords with no agency fees (€460 utilities included): large sunlit living room with glass partition, modern equipped kitchen, separated sleeping area, and lockable bedrooms. Currently full: join our priority waitlist to be notified first when a room opens up (or explore Flat 34 available right now in the same building).",
          transports: [
            "Metro D (Mermoz-Pinel) & Tram T6 right at the doorstep (bordering Lyon 8th)",
            "Direct Tram T6 to Lyon I University — Claude Bernard (La Doua Campus) & East Hospitals",
            "Direct Metro D to Grange Blanche (Medical School, Nursing / IFSI), Lyon III Manufacture des Tabacs & Bellecour",
            "Bus C15 Express (direct to Lyon II Porte des Alpes Campus) & carpool stop",
            "Wooded residence park, Galeries Lafayette, Intermarché, Auchan, Parc de Parilly & Bois des Essarts nearby"
          ],
          amenities: [
            "Women-only flatshare (3 max)",
            "Individual lease — no joint liability, no 12-month minimum",
            "CAF / APL eligible • €0 agency fees",
            "Sunlit living room with glass partition & dining table",
            "Modern equipped kitchen",
            "Lockable furnished bedrooms",
            "Separate quiet sleeping area",
            "Wooded park at the residence",
            "Heating, water, gas & electricity included",
            "Energy Rating D • Individual guarantor, GarantMe or SmartGarant"
          ],
          rules: [
            "Currently full — priority waitlist open",
            "Women-only shared flat (3 flatmates maximum)",
            "Personal guarantor (parents/relative), GarantMe or SmartGarant (Visale not offered)",
            "Internet subscription shared freely among flatmates"
          ]
        }
      },
      photos: [
        { src: "media/appart-20/01-salon.jpg", caption: { fr: "Salon lumineux avec verrière", en: "Bright living room with glass partition" } },
        { src: "media/appart-20/02-cuisine.jpg", caption: { fr: "Cuisine moderne équipée", en: "Modern equipped kitchen" } },
        { src: "media/appart-20/03-cuisine-angle.jpg", caption: { fr: "Cuisine — espace repas & rangements", en: "Kitchen — dining area & storage" } },
        { src: "media/appart-20/04-chambre-1.jpg", caption: { fr: "Chambre 1 équipée", en: "Furnished Bedroom 1" } },
        { src: "media/appart-20/05-chambre-2.jpg", caption: { fr: "Chambre 2 équipée", en: "Furnished Bedroom 2" } },
        { src: "media/appart-20/06-parc-residence.jpg", caption: { fr: "Parc arboré de la résidence", en: "Wooded residence park" } }
      ]
    }
  ];

  const MAP_LOCATIONS = {
    bron: {
      originQuery: "Métro Mermoz-Pinel, 69500 Bron, France",
      embedUrl: "https://maps.google.com/maps?q=M%C3%A9tro%20Mermoz-Pinel,%2069500%20Bron,%20France&t=&z=16&ie=UTF8&iwloc=&output=embed",
      openUrl: "https://www.google.com/maps/search/?api=1&query=M%C3%A9tro%20Mermoz-Pinel,%2069500%20Bron,%20France",
      i18n: {
        fr: {
          tabLabel: "Bron — Métro D & Tram T6",
          badge: "À 100 m du Métro D (Mermoz-Pinel) & Tram T6",
          originDisplay: "Bron — Mermoz-Pinel (Apparts 34 & 20)",
          subtitle: "Au pied de la station Mermoz-Pinel (Métro D direct vers Bellecour / Grange Blanche, Tram T6 et Bus C15 Express).",
          shortcuts: [
            { label: "Université Lyon I — Claude Bernard (Campus de la Doua)", tag: "Tram T6 direct", dest: "Université Claude Bernard Lyon 1 - Campus de la Doua, Villeurbanne" },
            { label: "Campus Lyon II — Porte des Alpes", tag: "Bus C15 / Tram", dest: "Université Lumière Lyon 2 Campus Porte des Alpes, Bron" },
            { label: "Grange Blanche (Médecine / Hôpitaux Est)", tag: "Métro D • 2 arrêts", dest: "Grange Blanche, Lyon" },
            { label: "Université Lyon III — Manufacture des Tabacs", tag: "Métro D direct", dest: "Université Jean Moulin Lyon 3 Manufacture des Tabacs, Lyon" },
            { label: "Place Bellecour (Centre de Lyon)", tag: "Métro D direct", dest: "Place Bellecour, Lyon" },
            { label: "Gare Lyon Part-Dieu", tag: "Transports TCL", dest: "Gare de Lyon Part-Dieu, Lyon" }
          ]
        },
        en: {
          tabLabel: "Bron — Metro D & Tram T6",
          badge: "100 m from Metro D (Mermoz-Pinel) & Tram T6",
          originDisplay: "Bron — Mermoz-Pinel (Flats 34 & 20)",
          subtitle: "Steps from Mermoz-Pinel station (direct Metro D to Bellecour / Grange Blanche, Tram T6 & Bus C15 Express).",
          shortcuts: [
            { label: "Lyon I University — Claude Bernard (La Doua Campus)", tag: "Direct Tram T6", dest: "Université Claude Bernard Lyon 1 - Campus de la Doua, Villeurbanne" },
            { label: "Lyon II Campus — Porte des Alpes", tag: "Bus C15 / Tram", dest: "Université Lumière Lyon 2 Campus Porte des Alpes, Bron" },
            { label: "Grange Blanche (Medical / East Hospitals)", tag: "Metro D • 2 stops", dest: "Grange Blanche, Lyon" },
            { label: "Lyon III University — Manufacture des Tabacs", tag: "Direct Metro D", dest: "Université Jean Moulin Lyon 3 Manufacture des Tabacs, Lyon" },
            { label: "Place Bellecour (Lyon City Center)", tag: "Direct Metro D", dest: "Place Bellecour, Lyon" },
            { label: "Lyon Part-Dieu Train Station", tag: "TCL Transit", dest: "Gare de Lyon Part-Dieu, Lyon" }
          ]
        }
      }
    },
    "saint-priest": {
      originQuery: "Place Molière, 69800 Saint-Priest, France",
      embedUrl: "https://maps.google.com/maps?q=Place%20Moli%C3%A8re,%2069800%20Saint-Priest,%20France&t=&z=16&ie=UTF8&iwloc=&output=embed",
      openUrl: "https://www.google.com/maps/search/?api=1&query=Place%20Moli%C3%A8re,%2069800%20Saint-Priest,%20France",
      i18n: {
        fr: {
          tabLabel: "Saint-Priest — Tram T2",
          badge: "À 100 m du Tram T2 (Saint-Priest Hôtel de Ville)",
          originDisplay: "Saint-Priest — Place Molière (Hôtel de Ville)",
          subtitle: "Au pied de l'arrêt Tram T2 Saint-Priest Hôtel de Ville : accès direct Parc Technologique, Campus Bron, Grange Blanche et Perrache.",
          shortcuts: [
            { label: "Parc Technologique Bron – St-Priest", tag: "Tram T2 • 10 min", dest: "Parc Technologique de Lyon, Saint-Priest" },
            { label: "Campus Lyon II — Porte des Alpes", tag: "Tram T2 • 15 min", dest: "Université Lumière Lyon 2 Campus Porte des Alpes, Bron" },
            { label: "Grange Blanche (Médecine / Hôpitaux)", tag: "Tram T2 • 20 min", dest: "Grange Blanche, Lyon" },
            { label: "Université Lyon I — Claude Bernard (Campus de la Doua)", tag: "Tram T2 + T6", dest: "Université Claude Bernard Lyon 1 - Campus de la Doua, Villeurbanne" },
            { label: "Gare Lyon Perrache", tag: "Tram T2 direct • 40 min", dest: "Gare de Lyon Perrache, Lyon" },
            { label: "Place Bellecour (Centre de Lyon)", tag: "Transports TCL", dest: "Place Bellecour, Lyon" }
          ]
        },
        en: {
          tabLabel: "Saint-Priest — Tram T2",
          badge: "100 m from Tram T2 (Saint-Priest Hôtel de Ville)",
          originDisplay: "Saint-Priest — Place Molière (Hôtel de Ville)",
          subtitle: "Right at Tram T2 Saint-Priest Hôtel de Ville stop: direct access to Tech Park, Bron Campus, Grange Blanche & Perrache.",
          shortcuts: [
            { label: "Bron – St-Priest Technology Park", tag: "Tram T2 • 10 min", dest: "Parc Technologique de Lyon, Saint-Priest" },
            { label: "Lyon II Campus — Porte des Alpes", tag: "Tram T2 • 15 min", dest: "Université Lumière Lyon 2 Campus Porte des Alpes, Bron" },
            { label: "Grange Blanche (Medical / Hospitals)", tag: "Tram T2 • 20 min", dest: "Grange Blanche, Lyon" },
            { label: "Lyon I University — Claude Bernard (La Doua Campus)", tag: "Tram T2 + T6", dest: "Université Claude Bernard Lyon 1 - Campus de la Doua, Villeurbanne" },
            { label: "Lyon Perrache Train Station", tag: "Direct Tram T2 • 40 min", dest: "Gare de Lyon Perrache, Lyon" },
            { label: "Place Bellecour (Lyon City Center)", tag: "TCL Transit", dest: "Place Bellecour, Lyon" }
          ]
        }
      }
    }
  };

  const I18N = {
    fr: {
      // Global nav & header
      top_badge: "3 chambres disponibles",
      top_text: "Colocations 100 % femmes à Bron (Métro D) et Saint-Priest (Tram T2) — Location directe propriétaire, 0 € frais d'agence.",
      logo_sub: "Lyon • Métro D, Tram T2 & T6",
      nav_listings: "Colocations",
      nav_map: "Transports",
      nav_accompagnement: "Accompagnement",
      nav_parents: "Garants",
      nav_faq: "FAQ",
      nav_favorites: "Favoris",
      nav_quick_q: "Question rapide",
      nav_apply: "Candidater",
      // Home Hero
      home_title: "Coloc & Home | Colocation étudiante & féminine Lyon — Bron (Métro D) & Saint-Priest (Tram T2)",
      hero_pill: "Colocations à taille humaine (3 max) • Location directe propriétaire",
      hero_title: 'Votre chambre meublée à <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600">Lyon</span>, avec un vrai accompagnement.',
      hero_subtitle: "Colocations étudiantes et jeunes actives <strong>100 % femmes (entre filles, 3 max)</strong> avec un <strong>vrai salon</strong>, au pied du <strong>Métro D Mermoz-Pinel &amp; Tram T6 (Bron / limite Lyon 8ᵉ)</strong> et du <strong>Tram T2 (Saint-Priest)</strong>. Location de particulier à particulier <strong>sans frais d'agence</strong> (460&nbsp;€ charges comprises), rencontre avant engagement et <strong>bail individuel sans solidarité ni durée minimum de 12 mois</strong>.",
      hero_cta_apply: "Déposer mon dossier",
      hero_cta_question: "Poser une question rapide",
      filter_all: "Tous les logements (3)",
      filter_bron: "Bron — Métro D Mermoz-Pinel",
      filter_sp: "Saint-Priest — Tram T2",
      trust_max3: "3 colocataires max • Vrai salon",
      trust_lease: "Bail individuel sans solidarité ni durée min.",
      trust_meet: "Rencontre colocataires avant engagement",
      trust_owner: "Direct propriétaire • 0 € frais d'agence",
      // Listings section
      listings_eyebrow: "Nos 3 appartements",
      listings_title: "Découvrez nos colocations au pied du Métro et du Tram",
      listings_sub: "Chaque appartement dispose de sa page dédiée avec photos, visite vidéo muette, DPE et détail complet.",
      // Accompagnement 4 steps
      acc_eyebrow: "Accompagnement humain & sur-mesure",
      acc_title: "Bien plus qu'une chambre : une colocation sereine dès le premier échange",
      acc_sub: "Parce qu'une colocation réussie repose avant tout sur la bonne entente, nous vous accompagnons personnellement à chaque étape.",
      acc1_title: "1. Échange préalable personnalisé",
      acc1_desc: "Avant toute démarche lourde, nous échangeons simplement sur vos études ou votre travail, vos horaires et l'ambiance que vous recherchez.",
      acc2_title: "2. Rencontre avec les colocataires",
      acc2_desc: "Nous organisons une visite sur place ou un appel visio avec les colocataires déjà installées pour valider le feeling avant tout engagement.",
      acc3_title: "3. Aide administrative concrète",
      acc3_desc: "Besoin d'un coup de main pour votre dossier CAF/APL, votre bail individuel ou GarantMe / SmartGarant ? Nous vous guidons pas à pas.",
      acc4_title: "4. Propriétaires locaux & réactifs",
      acc4_desc: "Pas de plateforme anonyme ni d'agence injoignable : nous habitons sur place et restons vos interlocuteurs directs tout au long de votre séjour.",
      // Vos propriétaires + Parents & Garants
      owner_badge: "Vos propriétaires",
      owner_title: "Une gestion directe, locale et familiale",
      owner_p1: "Propriétaires locaux de ces 3 appartements à Bron et Saint-Priest, nous gérons nous-mêmes chaque colocation (Aurélia assure notamment le suivi des échanges et des visites) avec une priorité simple : offrir un cadre lumineux, calme et bien entretenu où l'on se sent vraiment chez soi.",
      owner_p2: "Nous avons volontairement conservé de vrais salons conviviaux et limité chaque appartement à 3 colocataires pour préserver l'équilibre de vie. Aucun frais d'agence, des réponses rapides et un suivi humain du premier message jusqu'à votre départ.",
      owner_tag1: "0 € de frais d'agence",
      owner_tag2: "Réponse rapide & directe",
      owner_tag3: "Gestion familiale locale",
      parents_badge: "Parents & Garants",
      parents_title: "Un cadre clair et rassurant pour les familles",
      parents_intro: "Vous accompagnez votre fille dans sa recherche de logement à Lyon ? Tout est pensé pour votre tranquillité d'esprit :",
      par1: "<strong>Bail individuel sans clause de solidarité</strong> : votre engagement ne porte jamais sur le loyer des autres colocataires.",
      par2: "<strong>Souplesse réelle</strong> : aucune durée minimale imposée de 12 mois, préavis légal meublé de 1 mois seulement.",
      par3: "<strong>Budget maîtrisé et transparent</strong> : 460 €/mois incluant chauffage, eau et électricité (gaz compris à Bron), 0 € de frais d'agence et éligible APL.",
      par4: "<strong>Interlocuteurs directs</strong> : nous répondons volontiers aux questions des parents avant la visite ou la signature.",
      parents_cta: "Nous poser une question",
      // FAQ
      faq_eyebrow: "Questions fréquentes",
      faq_title: "Tout ce qu'il faut savoir avant de candidater",
      faq1_q: "Comment fonctionne le bail individuel ? Y a-t-il une durée minimum de 12 mois ?",
      faq1_a: "Chaque colocataire signe son propre bail meublé pour sa chambre et l'accès aux espaces communs. Il n'y a <strong>aucune clause de solidarité</strong> et <strong>aucune durée minimale imposée de 12 mois</strong> : vous pouvez partir quand vous le souhaitez en respectant le préavis légal meublé d'<strong>1 mois</strong>.",
      faq2_q: "Quelles garanties sont acceptées ? Les logements sont-ils éligibles aux APL ?",
      faq2_a: "Nous acceptons les <strong>garants physiques</strong> (parents ou proche) ainsi que les organismes certifiés <strong>GarantMe</strong> et <strong>SmartGarant</strong> (très pratiques pour les étudiantes internationales ou sans garant en France). <em>À noter de façon transparente : la garantie Visale n'est pas proposée.</em> Toutes nos chambres sont <strong>éligibles aux APL / CAF</strong> et louées avec <strong><span class=\"whitespace-nowrap\">0&nbsp;€</span> de frais d'agence</strong>.",
      faq3_q: "Que comprennent les 460 € charges comprises ? Et pour Internet ?",
      faq3_a: "Les 460&nbsp;€/mois incluent votre loyer ainsi que les charges essentielles : <strong>chauffage, eau et électricité</strong>. Pour garder un loyer accessible, l'abonnement fibre/box est géré et partagé librement entre les 3 colocataires (quelques euros par mois chacune).",
      faq4_q: "Puis-je rencontrer les colocataires déjà présentes avant de m'engager ?",
      faq4_a: "<strong>Oui, c'est même au cœur de notre fonctionnement !</strong> Avant toute signature, nous organisons une visite sur place ou un échange en visio avec les colocataires en place pour vous assurer que l'ambiance et le rythme de vie vous correspondent.",
      faq5_q: "Comment transmettre mon dossier ou simplement poser une question ?",
      faq5_a: 'Pour une simple question, cliquez sur <strong>« Poser une question rapide »</strong>. Pour candidater, utilisez le formulaire ci-dessous : nous vous conseillons le service public gratuit <a href="https://www.dossierfacile.logement.gouv.fr/" target="_blank" rel="noopener noreferrer" class="text-brand-600 font-bold underline">DossierFacile.logement.gouv.fr</a> (pièces vérifiées et filigranées) ou l\'envoi de vos justificatifs par email dès notre premier échange.',
      faq6_q: "Quels campus et profils (étudiantes, alternantes, stagiaires, Erasmus, jeunes actives) accueillez-vous ?",
      faq6_a: "Nos <strong>colocations filles / femmes</strong> accueillent des <strong>étudiantes</strong>, <strong>alternantes</strong>, <strong>stagiaires</strong>, <strong>étudiantes internationales (Erasmus)</strong> et <strong>jeunes actives</strong>, aussi bien pour une année universitaire que pour un semestre ou un stage (aucune durée minimale de 12 mois). Nos logements de <strong>Bron (limite Lyon 8ᵉ)</strong> et <strong>Saint-Priest</strong> desservent directement l'<strong>Université Lyon I Claude Bernard (Campus de la Doua, Tram T6)</strong>, <strong>Lyon II Porte des Alpes</strong>, <strong>Lyon III Manufacture des Tabacs</strong>, <strong>Grange Blanche (Fac de Médecine, IFSI, Hôpitaux Est)</strong> et le <strong>Parc Technologique de Saint-Priest</strong>.",
      // Form section
      form_badge: "Candidature & Dossier",
      form_title: "Déposez votre dossier ou demandez une visite",
      form_intro: "Une simple question ? Utilisez le bouton « Poser une question rapide ». Prête à candidater ou à visiter ? Remplissez ce formulaire avec une courte présentation : nous vous répondons personnellement.",
      df_title: "Transmission sécurisée via DossierFacile",
      df_sub: "Service public gratuit — recommandé",
      df_desc: "Pour protéger vos justificatifs, nous vous recommandons <strong>DossierFacile</strong> : l'État vérifie et filigrane vos pièces gratuitement, puis crée un lien sécurisé à coller ci-contre.",
      df_link: "Créer mon dossier gratuit sur dossierfacile.logement.gouv.fr",
      docs_title: "Pièces utiles pour l'étude du dossier",
      doc_1: "Pièce d'identité en cours de validité",
      doc_2: "Justificatif de situation (carte étudiante / certificat de scolarité, contrat de travail ou convention de stage)",
      doc_3: "3 derniers bulletins de salaire et dernier avis d'imposition (selon votre situation)",
      doc_4: "Garant : <strong>garant physique</strong> (pièce d'identité + justificatif de domicile de moins de 3 mois + 3 derniers bulletins de salaire + dernier avis d'imposition) ou attestation <strong>GarantMe</strong> / <strong>SmartGarant</strong>",
      success_title: "Votre demande a bien été transmise !",
      success_default: "Merci pour votre message. Nous étudions votre demande et revenons vers vous rapidement.",
      success_another: "Envoyer une autre demande",
      lbl_apartment: "Logement souhaité *",
      opt_apt34: "Bron Mermoz-Pinel — Appart 34 (1 ch. dispo)",
      opt_sp: "Saint-Priest — Tram T2 Hôtel de Ville (2 ch. dispo)",
      opt_apt20: "Bron Mermoz-Pinel — Appart 20 (Liste d'attente)",
      opt_any: "Indifférent (Bron ou Saint-Priest)",
      lbl_subject: "Objet de votre demande *",
      opt_obj_apply: "Étude de dossier & visite",
      opt_obj_info: "Demande de renseignements",
      opt_obj_wait: "Inscription sur liste d'attente",
      lbl_firstname: "Prénom *",
      lbl_lastname: "Nom *",
      lbl_email: "Adresse email *",
      lbl_phone: "Téléphone (pour vous recontacter) *",
      lbl_date: "Date d'emménagement souhaitée *",
      lbl_duration: "Durée estimée du séjour",
      opt_dur_uni: "Année universitaire (9 à 12 mois)",
      opt_dur_long: "Longue durée (1 an et plus)",
      opt_dur_short: "Stage / Mobilité (3 à 6 mois)",
      opt_dur_tbd: "À définir (sans durée min. de 12 mois)",
      lbl_status: "Votre situation *",
      opt_st_student: "Étudiante (Université / École)",
      opt_st_intern: "Alternante / Stagiaire",
      opt_st_cdi: "Jeune active (CDI)",
      opt_st_cdd: "Jeune active (CDD / Intérim)",
      opt_st_other: "Autre situation",
      lbl_guarantor: "Garant envisagé *",
      opt_g_phys: "Garant physique (parents / proche)",
      opt_g_other: "Autre / À discuter ensemble",
      lbl_source: "Comment avez-vous connu Coloc & Home ?",
      opt_src_choose: "Sélectionner une option...",
      opt_src_lbc: "Leboncoin",
      opt_src_lcdc: "La Carte des Colocs",
      opt_src_google: "Recherche Google",
      opt_src_word: "Bouche-à-oreille / Campus / Amie",
      opt_src_social: "Réseaux sociaux (Facebook, Instagram...)",
      opt_src_other: "Autre",
      lbl_dflink: 'Lien DossierFacile (ou dossier en ligne) <span class="text-slate-400 font-normal">— conseillé</span>',
      chk_docs_ready: "Je n'ai pas encore de lien DossierFacile, mais mes pièces justificatives sont prêtes à être transmises par email dès notre échange.",
      lbl_message: "Courte présentation de votre profil *",
      chk_rules: "Je confirme avoir noté qu'il s'agit de <strong>colocations 100 % femmes</strong> (logements non-fumeurs, sans animaux).",
      btn_submit: "Envoyer mon dossier pour étude",
      btn_sending: "Envoi en cours...",
      form_privacy: "Vos informations servent uniquement à l'étude de votre demande et ne sont jamais partagées à des tiers.",
      ph_firstname: "Camille",
      ph_lastname: "Martin",
      ph_email: "camille.martin@exemple.fr",
      ph_phone: "06 12 34 56 78",
      ph_message: "Bonjour, je m'appelle..., je suis étudiante / salariée à..., je recherche une colocation calme et conviviale à partir du...",
      // Footer
      footer_desc: "Colocations étudiantes et jeunes actives (colocations femmes & filles, 3 colocataires max) à Lyon Métropole : Bron (Métro D Mermoz-Pinel & Tram T6, limite Lyon 8ᵉ) et Saint-Priest (Tram T2 Hôtel de Ville). Location meublée de particulier à particulier, sans frais d'agence, 460\u00A0€ charges comprises.",
      footer_apts: "Nos appartements",
      footer_apt34: "Bron Mermoz-Pinel — Appart 34",
      footer_sp: "Saint-Priest — Tram T2",
      footer_apt20: "Bron Mermoz-Pinel — Appart 20",
      footer_links: "Liens utiles",
      footer_accompagnement: "Accompagnement personnalisé",
      footer_faq: "Questions fréquentes",
      footer_apply: "Déposer un dossier",
      footer_legal: "Mentions légales",
      footer_copy: "© 2026 Coloc & Home — Location directe propriétaire (Lyon Métropole).",
      // Quick Question Modal
      qq_title: "Poser une question rapide",
      qq_sub: "Une question sur un appartement, les transports, les garanties ou les dates ? Nous vous répondons rapidement par email.",
      qq_apt_lbl: "Appartement concerné (facultatif)",
      qq_name_lbl: "Votre prénom *",
      qq_email_lbl: "Votre email *",
      qq_msg_lbl: "Votre question *",
      qq_msg_ph: "Bonjour, j'aimerais savoir si...",
      qq_send: "Envoyer ma question",
      qq_success_title: "Question envoyée !",
      qq_success_desc: "Merci ! Nous avons bien reçu votre question et vous répondrons rapidement par email.",
      qq_close: "Fermer",
      // Dedicated apartment page labels
      back_home: "← Tous les logements",
      tab_photos: "Photos",
      tab_video: "Visite vidéo (sans son)",
      video_note: "Visite vidéo filmée dans l'appartement (sans son). Cliquez sur « Photos » pour revenir à la galerie.",
      sec_about: "Présentation du logement",
      sec_transports: "Transports & accès",
      sec_amenities: "Équipements & points forts",
      sec_dpe: "Diagnostic de Performance Énergétique (DPE)",
      sec_other_apts: "Découvrir nos autres colocations",
      card_rent_lbl: "Loyer par chambre",
      card_deposit_lbl: "Dépôt de garantie :",
      card_nofee_apl: "<strong>0 € de frais d'agence</strong> • Éligible APL / CAF",
      card_flex: "Bail individuel sans solidarité ni durée min. de 12 mois",
      card_rules_title: "Conditions & garanties",
      card_cta_title: "Intéressée par cet appartement ?",
      card_cta_desc: "Échangez directement avec nous, rencontrez les colocataires et déposez votre dossier sans frais d'agence.",
      card_cta_apply: "Déposer mon dossier pour ce bien",
      card_cta_wait: "M'inscrire en liste d'attente",
      card_cta_question: "Poser une question rapide",
      card_footer_note: "Gestion directe propriétaire",
      // Cards & Favorites
      ui_women_only: "100 % femmes",
      ui_photos_video: "photos + vidéo",
      ui_month_cc: "CC / mois",
      ui_indiv_lease: "Bail individuel",
      ui_apl_eligible: "Éligible APL",
      ui_btn_view_page: "Voir la fiche & vidéo",
      ui_btn_apply: "Candidater",
      ui_btn_waitlist: "Liste d'attente",
      ui_fav_add: "Ajouter aux favoris",
      ui_fav_remove: "Retirer des favoris",
      fav_title: "Mes Favoris",
      fav_sub: "Vos logements sauvegardés",
      fav_clear: "Vider mes favoris",
      ui_fav_empty_title: "Aucun favori enregistré.",
      ui_fav_empty_sub: "Cliquez sur le cœur d'un appartement pour le garder de côté.",
      ui_fav_view: "Ouvrir la fiche du logement",
      ui_toast_selected: "Logement pré-sélectionné :",
      ui_toast_fav_added: "Ajouté à vos favoris",
      ui_toast_fav_removed: "Retiré de vos favoris",
      ui_toast_fav_cleared: "Favoris vidés",
      ui_toast_sent: "Demande envoyée avec succès !",
      ui_err_generic: "Une erreur est survenue lors de l'envoi. Veuillez vérifier vos champs et réessayer.",
      ui_err_network: "Impossible d'envoyer le formulaire (problème de connexion). Veuillez réessayer.",
      ui_count: (apts, rooms) => `${apts} appartement${apts > 1 ? "s" : ""} • ${rooms} chambre${rooms > 1 ? "s" : ""} libre${rooms > 1 ? "s" : ""}`,
      ui_success_msg: (prenom, apt) => `Merci ${prenom || ""} ! Votre dossier pour « ${apt} » a bien été transmis. Nous reviendrons vers vous rapidement.`,
      // Map & Route Calculator
      map_eyebrow: "Localisation & Temps de trajet",
      map_title: "À 100 mètres du Métro D et du Tramway",
      map_sub: "Visualisez immédiatement la proximité des transports et calculez votre itinéraire réel vers votre campus ou lieu de travail.",
      map_open_gmaps: "Ouvrir dans Google Maps",
      map_calc_title: "Calculer votre itinéraire",
      map_origin_lbl: "Départ depuis la colocation",
      map_dest_lbl: "Votre destination (campus, hôpital, travail...)",
      map_dest_ph: "Ex : Campus Lyon 2 Bron, Part-Dieu, Bellecour...",
      map_mode_transit: "TCL",
      map_mode_walk: "À pied",
      map_mode_bike: "Vélo",
      map_mode_car: "Voiture",
      map_calc_btn: "Calculer le trajet sur Google Maps",
      map_shortcuts_lbl: "Trajets fréquents en 1 clic (Google Maps TCL)",
      map_privacy_note: "La carte est centrée sur l'arrêt à 100 m (l'adresse exacte est communiquée lors de la prise de visite).",
      map_err_dest: "Saisissez une destination ou cliquez sur un trajet rapide ci-dessous.",
      map_campus_title: "Campus, facultés & quartiers accessibles en direct",
      map_campus_1: '<strong class="text-slate-900 block mb-0.5">Université Lyon I — Claude Bernard (La Doua)</strong> Accès direct en <strong>Tram T6</strong> depuis nos colocations de Bron Mermoz-Pinel (correspondance T2 + T6 depuis Saint-Priest).',
      map_campus_2: '<strong class="text-slate-900 block mb-0.5">Université Lyon II (Porte des Alpes) &amp; Lyon III (Manufacture des Tabacs)</strong> Bus C15 Express &amp; <strong>Métro D direct</strong> depuis Bron (limite <strong>Lyon 8ᵉ</strong>), ou <strong>Tram T2</strong> en 15 min depuis Saint-Priest.',
      map_campus_3: '<strong class="text-slate-900 block mb-0.5">Grange Blanche (Médecine, IFSI), Hôpitaux Est &amp; Parc Technologique</strong> À 2 arrêts de <strong>Métro D</strong> depuis Bron ou 10 à 20 min en <strong>Tram T2</strong> depuis Saint-Priest.'
    },
    en: {
      top_badge: "3 rooms available now",
      top_text: "Women-only flatshares in Bron (Metro D) & Saint-Priest (Tram T2) — Direct from owners, €0 agency fees.",
      logo_sub: "Lyon • Metro D, Tram T2 & T6",
      nav_listings: "Flatshares",
      nav_map: "Transit",
      nav_accompagnement: "Support",
      nav_parents: "Guarantors",
      nav_faq: "FAQ",
      nav_favorites: "Favorites",
      nav_quick_q: "Quick question",
      nav_apply: "Apply",
      // Home Hero
      home_title: "Coloc & Home | Women-Only Student & Young Professional Flatshares in Lyon — Bron Metro D & Saint-Priest Tram T2",
      hero_pill: "Human-scale flatshares (3 max) • Direct from owners",
      hero_title: 'Your furnished room in <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600">Lyon</span>, with personal support.',
      hero_subtitle: "Furnished <strong>women-only flatshares for students &amp; young professionals (3 max)</strong> with a <strong>real living room</strong>, steps from <strong>Metro D Mermoz-Pinel &amp; Tram T6 (Bron / Lyon 8th)</strong> and <strong>Tram T2 (Saint-Priest)</strong>. Direct private landlord with <strong>no agency fees</strong> (€460 utilities included), meet your flatmates before committing, and <strong>individual non-joint lease with no 12-month minimum</strong>.",
      hero_cta_apply: "Submit my application",
      hero_cta_question: "Ask a quick question",
      filter_all: "All apartments (3)",
      filter_bron: "Bron — Metro D Mermoz-Pinel",
      filter_sp: "Saint-Priest — Tram T2",
      trust_max3: "3 flatmates max • Real living room",
      trust_lease: "Individual lease, no joint liability or 12-mo min.",
      trust_meet: "Meet flatmates before committing",
      trust_owner: "Direct from owners • €0 agency fees",
      // Listings section
      listings_eyebrow: "Our 3 apartments",
      listings_title: "Discover our shared flats right by the Metro & Tram",
      listings_sub: "Each apartment has its own dedicated page with full photos, muted video tour, energy rating (DPE), and details.",
      // Accompagnement 4 steps
      acc_eyebrow: "Human & tailored support",
      acc_title: "More than a room: a peaceful flatshare from the very first chat",
      acc_sub: "Because a great flatshare starts with great harmony, we guide you personally every step of the way.",
      acc1_title: "1. Personal initial chat",
      acc1_desc: "Before heavy paperwork, we chat simply about your studies or work, your daily rhythm, and the flatshare atmosphere you're looking for.",
      acc2_title: "2. Meet your future flatmates",
      acc2_desc: "We arrange an in-person viewing or video call with the flatmates already living there so everyone feels confident before committing.",
      acc3_title: "3. Hands-on admin guidance",
      acc3_desc: "Need help navigating French CAF/APL housing aid, your individual lease, or GarantMe / SmartGarant? We walk you through it step by step.",
      acc4_title: "4. Local, responsive owners",
      acc4_desc: "No faceless agency or call center: we live locally and remain your direct, reliable contacts throughout your stay.",
      // Your landlords + Parents & Garants
      owner_badge: "Your landlords",
      owner_title: "Direct, local & family-run management",
      owner_p1: "As the local owners of these 3 apartments in Bron and Saint-Priest, we manage every flatshare ourselves (with Aurélia notably handling viewings and day-to-day exchanges) with one clear goal: providing a bright, calm, well-kept home where you truly feel settled.",
      owner_p2: "We intentionally kept real shared living rooms and capped each apartment at 3 flatmates for a harmonious everyday life. Zero agency fees, prompt replies, and genuine human care from day one.",
      owner_tag1: "€0 agency fees",
      owner_tag2: "Fast, direct replies",
      owner_tag3: "Local family management",
      parents_badge: "Parents & Guarantors",
      parents_title: "A clear, reassuring framework for families",
      parents_intro: "Helping your daughter find safe housing in Lyon? Everything is set up for your peace of mind:",
      par1: "<strong>Individual lease with zero joint liability</strong>: your guarantee never covers another flatmate's rent.",
      par2: "<strong>Genuine flexibility</strong>: no mandatory 12-month lock-in, and just a 1-month legal furnished notice period.",
      par3: "<strong>Clear, predictable budget</strong>: €460/month including heating, water & electricity (plus gas in Bron), €0 agency fees, CAF/APL eligible.",
      par4: "<strong>Direct human contact</strong>: we gladly answer parents' questions before any viewing or contract signing.",
      parents_cta: "Ask us a question",
      // FAQ
      faq_eyebrow: "Frequently Asked Questions",
      faq_title: "Everything you need to know before applying",
      faq1_q: "How does the individual lease work? Is there a 12-month minimum stay?",
      faq1_a: "Each flatmate signs her own furnished lease for her private room and shared common areas. There is <strong>no joint liability</strong> and <strong>no mandatory 12-month minimum</strong>: you are free to leave anytime with the standard <strong>1-month furnished notice</strong>.",
      faq2_q: "Which guarantors are accepted? Are rooms eligible for CAF / APL housing aid?",
      faq2_a: "We accept <strong>personal guarantors</strong> (parents or relative) as well as certified services <strong>GarantMe</strong> and <strong>SmartGarant</strong> (ideal for international students or applicants without a French guarantor). <em>Note for clarity: Visale is not offered.</em> All rooms are <strong>CAF / APL eligible</strong> with <strong>€0 agency fees</strong>.",
      faq3_q: "What is included in the €460 rent? How does Internet work?",
      faq3_a: "The €460 monthly total includes rent plus essential utilities: <strong>heating, water, and electricity</strong>. To keep rent affordable, high-speed Internet is managed and split freely among the 3 flatmates (just a few euros each per month).",
      faq4_q: "Can I meet the current flatmates before committing?",
      faq4_a: "<strong>Yes—it's a core part of how we do things!</strong> Before signing anything, we arrange an in-person visit or video call with the current flatmates so you can make sure the vibe and lifestyle are a great match.",
      faq5_q: "How do I send my application or ask a quick question?",
      faq5_a: 'For a quick question, click <strong>“Ask a quick question”</strong>. To apply, fill out the form below: we recommend the free French government service <a href="https://www.dossierfacile.logement.gouv.fr/" target="_blank" rel="noopener noreferrer" class="text-brand-600 font-bold underline">DossierFacile.logement.gouv.fr</a> (verified, watermarked files), or you can email your documents after our first exchange.',
      faq6_q: "Which universities and profiles (students, interns, Erasmus, young professionals) are welcome?",
      faq6_a: "Our <strong>women-only shared flats</strong> welcome <strong>students</strong>, <strong>work-study trainees</strong>, <strong>interns</strong>, <strong>international / Erasmus students</strong>, and <strong>young professionals</strong>—whether for a full academic year, a semester, or a short-term internship (no 12-month minimum). Our <strong>Bron (bordering Lyon 8th)</strong> and <strong>Saint-Priest</strong> apartments connect directly to <strong>Lyon I Claude Bernard (La Doua, Tram T6)</strong>, <strong>Lyon II Porte des Alpes</strong>, <strong>Lyon III Manufacture des Tabacs</strong>, <strong>Grange Blanche (Medical School, Nursing / IFSI, East Hospitals)</strong>, and the <strong>Saint-Priest Technology Park</strong>.",
      // Form section
      form_badge: "Application & File Review",
      form_title: "Submit your application or request a viewing",
      form_intro: "Just have a question? Click “Ask a quick question”. Ready to apply or visit? Fill out this form with a short introduction and we will reply personally.",
      df_title: "Secure document sharing via DossierFacile",
      df_sub: "Free government service — recommended",
      df_desc: "To keep your documents protected, we recommend <strong>DossierFacile</strong>: the French State verifies and watermarks your file for free and generates a secure link to paste here.",
      df_link: "Create my free file on dossierfacile.logement.gouv.fr",
      docs_title: "Documents helpful for reviewing your file",
      doc_1: "Valid ID card or passport",
      doc_2: "Proof of status (student ID / enrollment letter, employment contract, or internship agreement)",
      doc_3: "Last 3 payslips and latest tax notice (depending on your situation)",
      doc_4: "Guarantor: <strong>personal guarantor</strong> (ID + proof of address under 3 months old + last 3 payslips + latest tax notice) or <strong>GarantMe</strong> / <strong>SmartGarant</strong> certificate",
      success_title: "Your application has been sent!",
      success_default: "Thank you for your message. We are reviewing your request and will get back to you shortly.",
      success_another: "Send another inquiry",
      lbl_apartment: "Preferred apartment *",
      opt_apt34: "Bron Mermoz-Pinel — Flat 34 (1 room available)",
      opt_sp: "Saint-Priest — Tram T2 Hôtel de Ville (2 rooms available)",
      opt_apt20: "Bron Mermoz-Pinel — Flat 20 (Waitlist)",
      opt_any: "Flexible (Bron or Saint-Priest)",
      lbl_subject: "Purpose of your request *",
      opt_obj_apply: "Application review & viewing",
      opt_obj_info: "General inquiry",
      opt_obj_wait: "Join the waitlist",
      lbl_firstname: "First name *",
      lbl_lastname: "Last name *",
      lbl_email: "Email address *",
      lbl_phone: "Phone number (so we can reach you) *",
      lbl_date: "Desired move-in date *",
      lbl_duration: "Estimated length of stay",
      opt_dur_uni: "Academic year (9–12 months)",
      opt_dur_long: "Long term (1 year or more)",
      opt_dur_short: "Internship / Exchange (3–6 months)",
      opt_dur_tbd: "Flexible (no 12-month minimum)",
      lbl_status: "Current status *",
      opt_st_student: "Student (University / School)",
      opt_st_intern: "Work-study / Intern",
      opt_st_cdi: "Young professional (Permanent)",
      opt_st_cdd: "Young professional (Fixed-term / Temp)",
      opt_st_other: "Other",
      lbl_guarantor: "Planned guarantor *",
      opt_g_phys: "Personal guarantor (parents / relative)",
      opt_g_other: "Other / To discuss together",
      lbl_source: "How did you hear about Coloc & Home?",
      opt_src_choose: "Select an option...",
      opt_src_lbc: "Leboncoin",
      opt_src_lcdc: "La Carte des Colocs",
      opt_src_google: "Google search",
      opt_src_word: "Word of mouth / Campus / Friend",
      opt_src_social: "Social media (Facebook, Instagram...)",
      opt_src_other: "Other",
      lbl_dflink: 'DossierFacile link (or online file) <span class="text-slate-400 font-normal">— recommended</span>',
      chk_docs_ready: "I don't have a DossierFacile link yet, but my supporting documents are ready to send by email after our first chat.",
      lbl_message: "Short introduction about yourself *",
      chk_rules: "I confirm I have noted these are <strong>women-only flatshares</strong> (non-smoking, no pets).",
      btn_submit: "Send my application for review",
      btn_sending: "Sending...",
      form_privacy: "Your information is used strictly to review your request and is never shared with third parties.",
      ph_firstname: "Emma",
      ph_lastname: "Smith",
      ph_email: "emma.smith@example.com",
      ph_phone: "+33 6 12 34 56 78",
      ph_message: "Hello, my name is..., I'm a student / young professional at..., and I'm looking for a calm, friendly shared flat starting from...",
      // Footer
      footer_desc: "Furnished women-only student & young professional flatshares (3 flatmates max) in Greater Lyon: Bron (Metro D Mermoz-Pinel & Tram T6, bordering Lyon 8th) and Saint-Priest (Tram T2 Hôtel de Ville). Direct private landlord, no agency fees, €460 utilities included.",
      footer_apts: "Our apartments",
      footer_apt34: "Bron Mermoz-Pinel — Flat 34",
      footer_sp: "Saint-Priest — Tram T2",
      footer_apt20: "Bron Mermoz-Pinel — Flat 20",
      footer_links: "Useful links",
      footer_accompagnement: "Personal support",
      footer_faq: "FAQ",
      footer_apply: "Apply now",
      footer_legal: "Legal notice",
      footer_copy: "© 2026 Coloc & Home — Direct private landlord (Greater Lyon).",
      // Quick Question Modal
      qq_title: "Ask a quick question",
      qq_sub: "Have a question about an apartment, public transit, guarantors, or dates? We will reply quickly by email.",
      qq_apt_lbl: "Apartment (optional)",
      qq_name_lbl: "Your first name *",
      qq_email_lbl: "Your email *",
      qq_msg_lbl: "Your question *",
      qq_msg_ph: "Hello, I wanted to ask whether...",
      qq_send: "Send my question",
      qq_success_title: "Question sent!",
      qq_success_desc: "Thank you! We received your question and will reply shortly by email.",
      qq_close: "Close",
      // Dedicated apartment page labels
      back_home: "← All apartments",
      tab_photos: "Photos",
      tab_video: "Video tour (muted)",
      video_note: "Video tour filmed inside the apartment (muted). Click “Photos” to return to the gallery.",
      sec_about: "About the apartment",
      sec_transports: "Transit & nearby access",
      sec_amenities: "Amenities & highlights",
      sec_dpe: "Energy Performance Rating (DPE)",
      sec_other_apts: "Explore our other shared flats",
      card_rent_lbl: "Rent per room",
      card_deposit_lbl: "Security deposit:",
      card_nofee_apl: "<strong>€0 agency fees</strong> • CAF / APL eligible",
      card_flex: "Individual lease — no joint liability, no 12-month minimum",
      card_rules_title: "Conditions & guarantors",
      card_cta_title: "Interested in this apartment?",
      card_cta_desc: "Chat directly with us, meet the flatmates, and submit your application with €0 agency fees.",
      card_cta_apply: "Apply for this apartment",
      card_cta_wait: "Join the waitlist",
      card_cta_question: "Ask a quick question",
      card_footer_note: "Managed directly by the owners",
      // Cards & Favorites
      ui_women_only: "Women-only",
      ui_photos_video: "photos + video",
      ui_month_cc: "incl. utilities / mo",
      ui_indiv_lease: "Individual lease",
      ui_apl_eligible: "CAF / APL eligible",
      ui_btn_view_page: "View flat & video",
      ui_btn_apply: "Apply",
      ui_btn_waitlist: "Waitlist",
      ui_fav_add: "Add to favorites",
      ui_fav_remove: "Remove from favorites",
      fav_title: "My Favorites",
      fav_sub: "Your saved apartments",
      fav_clear: "Clear favorites",
      ui_fav_empty_title: "No favorites saved yet.",
      ui_fav_empty_sub: "Click the heart icon on any apartment to bookmark it here.",
      ui_fav_view: "Open apartment page",
      ui_toast_selected: "Apartment pre-selected:",
      ui_toast_fav_added: "Added to favorites",
      ui_toast_fav_removed: "Removed from favorites",
      ui_toast_fav_cleared: "Favorites cleared",
      ui_toast_sent: "Message sent successfully!",
      ui_err_generic: "An error occurred while sending your request. Please check your entries and try again.",
      ui_err_network: "Could not submit the form (connection error). Please try again.",
      ui_count: (apts, rooms) => `${apts} apartment${apts > 1 ? "s" : ""} • ${rooms} available room${rooms > 1 ? "s" : ""}`,
      ui_success_msg: (prenom, apt) => `Thank you ${prenom || ""}! Your application for “${apt}” has been sent. We will get back to you shortly.`,
      // Map & Route Calculator
      map_eyebrow: "Location & Commute Calculator",
      map_title: "Just 100 meters from Metro D & Tramways",
      map_sub: "See the exact transit proximity at a glance and calculate your live commute to your university or workplace.",
      map_open_gmaps: "Open in Google Maps",
      map_calc_title: "Calculate your commute",
      map_origin_lbl: "Starting from the shared flat",
      map_dest_lbl: "Your destination (campus, hospital, office...)",
      map_dest_ph: "e.g., Lyon 2 Bron Campus, Part-Dieu, Bellecour...",
      map_mode_transit: "Transit",
      map_mode_walk: "Walk",
      map_mode_bike: "Bike",
      map_mode_car: "Drive",
      map_calc_btn: "Calculate route on Google Maps",
      map_shortcuts_lbl: "Popular commutes in 1 click (Google Maps Transit)",
      map_privacy_note: "Map is centered on the transit stop 100 m away (exact building number shared when scheduling a visit).",
      map_err_dest: "Please enter a destination or click a quick route below.",
      map_campus_title: "Universities, hospitals & districts with direct transit access",
      map_campus_1: '<strong class="text-slate-900 block mb-0.5">Lyon I University — Claude Bernard (La Doua)</strong> Direct access via <strong>Tram T6</strong> from Bron Mermoz-Pinel (Tram T2 + T6 connection from Saint-Priest).',
      map_campus_2: '<strong class="text-slate-900 block mb-0.5">Lyon II (Porte des Alpes) &amp; Lyon III (Manufacture des Tabacs)</strong> Bus C15 Express &amp; <strong>direct Metro D</strong> from Bron (bordering <strong>Lyon 8th</strong>), or <strong>Tram T2</strong> in 15 min from Saint-Priest.',
      map_campus_3: '<strong class="text-slate-900 block mb-0.5">Grange Blanche (Medical, IFSI Nursing), East Hospitals &amp; Tech Park</strong> 2 stops on <strong>Metro D</strong> from Bron, or 10–20 min on <strong>Tram T2</strong> from Saint-Priest.'
    }
  };

  let currentLang = "fr";
  let currentSector = "all";
  let currentMapKey = "bron";
  let currentTravelMode = "transit";
  let lastLoadedMapKey = null;
  let favoritesList = [];
  let galleryApt = null;
  let galleryIndex = 0;

  try {
    const savedFavs = localStorage.getItem("coloc_home_favorites_v2");
    if (savedFavs) favoritesList = JSON.parse(savedFavs);
    const savedLang = localStorage.getItem("coloc_home_lang");
    if (savedLang === "fr" || savedLang === "en") currentLang = savedLang;
  } catch (e) {}

  function t(key) {
    if (window.PAGE_I18N && window.PAGE_I18N[currentLang] && window.PAGE_I18N[currentLang][key] !== undefined) {
      return window.PAGE_I18N[currentLang][key];
    }
    return I18N[currentLang][key] ?? I18N.fr[key] ?? key;
  }

  function aptLoc(item) {
    return item.i18n[currentLang] || item.i18n.fr;
  }

  function adaptLocalFileLinks() {
    if (window.location.protocol !== "file:") return;
    document.querySelectorAll("a[href^='/']").forEach(a => {
      const orig = a.getAttribute("data-orig-href") || a.getAttribute("href");
      a.setAttribute("data-orig-href", orig);
      a.setAttribute("href", resolveRoute(orig));
    });
  }

  function injectSharedOverlays() {
    if (!document.getElementById("favorites-drawer")) {
      const drawer = document.createElement("div");
      drawer.id = "favorites-drawer";
      drawer.className = "hidden fixed inset-0 z-50 flex justify-end";
      drawer.innerHTML = `
        <div class="modal-backdrop-blur fixed inset-0" onclick="toggleFavoritesDrawer(false)"></div>
        <div class="relative bg-white w-full max-w-md h-full shadow-2xl z-10 flex flex-col border-l border-slate-200">
          <div class="p-6 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 class="font-extrabold text-lg text-slate-900 flex items-center gap-2">
                <i data-lucide="heart" class="w-5 h-5 text-rose-500 fill-rose-500"></i>
                <span data-i18n="fav_title">Mes Favoris</span> (<span id="fav-drawer-count">0</span>)
              </h3>
              <p class="text-xs text-slate-500" data-i18n="fav_sub">Vos logements sauvegardés</p>
            </div>
            <button type="button" onclick="toggleFavoritesDrawer(false)" class="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition" aria-label="Close">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          <div id="favorites-items-list" class="flex-grow overflow-y-auto p-5 space-y-3"></div>
          <div class="p-5 border-t border-slate-200 bg-slate-50">
            <button type="button" onclick="clearAllFavorites()" class="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition flex items-center justify-center gap-1.5">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              <span data-i18n="fav_clear">Vider mes favoris</span>
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(drawer);
    }

    if (!document.getElementById("quick-question-modal")) {
      const modal = document.createElement("div");
      modal.id = "quick-question-modal";
      modal.className = "hidden fixed inset-0 z-50 flex items-center justify-center p-4";
      modal.innerHTML = `
        <div class="modal-backdrop-blur fixed inset-0" onclick="closeQuickQuestionModal()"></div>
        <div class="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-7 z-10 max-h-[92vh] overflow-y-auto">
          <button type="button" onclick="closeQuickQuestionModal()" class="absolute top-4 right-4 p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition" aria-label="Close">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>

          <div id="qq-success" class="hidden text-center py-6 space-y-3">
            <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <i data-lucide="check-circle-2" class="w-8 h-8"></i>
            </div>
            <h3 class="text-xl font-extrabold text-slate-900" data-i18n="qq_success_title">Question envoyée !</h3>
            <p class="text-sm text-slate-600" data-i18n="qq_success_desc">Merci ! Nous avons bien reçu votre question et vous répondrons rapidement par email.</p>
            <button type="button" onclick="closeQuickQuestionModal()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold transition" data-i18n="qq_close">Fermer</button>
          </div>

          <div id="qq-form-wrap">
            <div class="flex items-center gap-3 mb-4 pr-8">
              <div class="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <i data-lucide="message-circle-question" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="text-lg font-extrabold text-slate-900" data-i18n="qq_title">Poser une question rapide</h3>
                <p class="text-xs text-slate-500" data-i18n="qq_sub">Une question sur un appartement, les transports, les garanties ou les dates ? Nous vous répondons rapidement par email.</p>
              </div>
            </div>

            <form id="quick-question-form" action="${FORMSPREE_URL}" method="POST" class="space-y-4">
              <input type="hidden" name="_subject" id="qq-subject" value="[Coloc & Home] Question rapide" />
              <input type="hidden" name="type_contact" value="Question rapide" />
              <input type="hidden" name="langue_formulaire" id="qq-lang" value="Français" />

              <div>
                <label for="qq-apt" class="block text-xs font-bold text-slate-700 mb-1" data-i18n="qq_apt_lbl">Appartement concerné (facultatif)</label>
                <select id="qq-apt" name="logement" class="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500">
                  <option value="Question générale" data-i18n="opt_any">Indifférent (Bron ou Saint-Priest)</option>
                  <option value="Bron Mermoz-Pinel — Appartement 34 (1 ch. dispo)" data-i18n="opt_apt34">Bron Mermoz-Pinel — Appart 34 (1 ch. dispo)</option>
                  <option value="Saint-Priest Hôtel de Ville — Place Molière (2 ch. dispo)" data-i18n="opt_sp">Saint-Priest — Tram T2 Hôtel de Ville (2 ch. dispo)</option>
                  <option value="Bron Mermoz-Pinel — Appartement 20 (Liste d'attente)" data-i18n="opt_apt20">Bron Mermoz-Pinel — Appart 20 (Liste d'attente)</option>
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label for="qq-name" class="block text-xs font-bold text-slate-700 mb-1" data-i18n="qq_name_lbl">Votre prénom *</label>
                  <input id="qq-name" type="text" name="prenom" required placeholder="Camille" data-i18n-placeholder="ph_firstname" class="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label for="qq-email" class="block text-xs font-bold text-slate-700 mb-1" data-i18n="qq_email_lbl">Votre email *</label>
                  <input id="qq-email" type="email" name="email" required placeholder="camille.martin@exemple.fr" data-i18n-placeholder="ph_email" class="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>

              <div>
                <label for="qq-msg" class="block text-xs font-bold text-slate-700 mb-1" data-i18n="qq_msg_lbl">Votre question *</label>
                <textarea id="qq-msg" name="question" rows="3" required placeholder="Bonjour, j'aimerais savoir si..." data-i18n-placeholder="qq_msg_ph" class="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"></textarea>
              </div>

              <div id="qq-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold"></div>

              <button id="qq-submit-btn" type="submit" class="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2">
                <i data-lucide="send" class="w-4 h-4"></i>
                <span id="qq-submit-label" data-i18n="qq_send">Envoyer ma question</span>
              </button>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById("quick-question-form").addEventListener("submit", handleQuickQuestionSubmit);
    }

    if (!document.getElementById("toast-container")) {
      const tc = document.createElement("div");
      tc.id = "toast-container";
      tc.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none";
      document.body.appendChild(tc);
    }
  }

  function openQuickQuestionModal(aptId) {
    const modal = document.getElementById("quick-question-modal");
    if (!modal) return;
    document.getElementById("qq-success").classList.add("hidden");
    document.getElementById("qq-form-wrap").classList.remove("hidden");
    document.getElementById("qq-error").classList.add("hidden");

    const aptSelect = document.getElementById("qq-apt");
    if (aptId && aptSelect) {
      const item = APARTMENTS.find(a => a.id === aptId);
      if (item) aptSelect.value = item.formOptionValue;
    }

    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    lucide.createIcons();
  }

  function closeQuickQuestionModal() {
    const modal = document.getElementById("quick-question-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  async function handleQuickQuestionSubmit(e) {
    const form = e.target;
    const aptVal = document.getElementById("qq-apt").value;
    document.getElementById("qq-subject").value = `[Coloc & Home] Question rapide — ${aptVal}`;
    document.getElementById("qq-lang").value = currentLang === "en" ? "English" : "Français";

    if (window.location.protocol === "file:") return;

    e.preventDefault();
    const btn = document.getElementById("qq-submit-btn");
    const lbl = document.getElementById("qq-submit-label");
    const err = document.getElementById("qq-error");

    err.classList.add("hidden");
    btn.disabled = true;
    btn.classList.add("opacity-75");
    lbl.textContent = t("btn_sending");

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        form.reset();
        document.getElementById("qq-form-wrap").classList.add("hidden");
        document.getElementById("qq-success").classList.remove("hidden");
        lucide.createIcons();
        showToast(t("ui_toast_sent"), "success");
      } else {
        err.textContent = t("ui_err_generic");
        err.classList.remove("hidden");
      }
    } catch (ex) {
      err.textContent = t("ui_err_network");
      err.classList.remove("hidden");
    } finally {
      btn.disabled = false;
      btn.classList.remove("opacity-75");
      lbl.textContent = t("qq_send");
    }
  }

  function setLanguage(lang, save = true) {
    if (lang !== "fr" && lang !== "en") return;
    currentLang = lang;
    if (save) {
      try { localStorage.setItem("coloc_home_lang", lang); } catch (e) {}
    }

    document.documentElement.lang = lang;
    const pageTitleKey = document.body.dataset.titleKey || "home_title";
    const resolvedTitle = t(pageTitleKey);
    if (resolvedTitle && resolvedTitle !== pageTitleKey) {
      document.title = resolvedTitle;
    }

    const hiddenLang = document.getElementById("form-hidden-lang");
    if (hiddenLang) hiddenLang.value = lang === "en" ? "English" : "Français";
    const qqLang = document.getElementById("qq-lang");
    if (qqLang) qqLang.value = lang === "en" ? "English" : "Français";

    document.querySelectorAll(".lang-btn").forEach(btn => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-checked", isActive ? "true" : "false");
      btn.className = isActive
        ? "lang-btn px-2.5 py-1.5 rounded-lg bg-white text-brand-700 shadow-sm transition cursor-pointer"
        : "lang-btn px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-900 transition cursor-pointer";
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    const favBtn = document.getElementById("btn-open-favorites");
    if (favBtn) favBtn.setAttribute("title", t("fav_title"));

    renderHomeListings();
    renderApartmentPageDynamic();
    renderMapWidget(false);
    updateFavoritesUI();
    adaptLocalFileLinks();
    lucide.createIcons();
  }

  function renderHomeListings() {
    const container = document.getElementById("listings-grid");
    if (!container) return;

    const filtered = APARTMENTS.filter(item => currentSector === "all" || item.sector === currentSector);
    const badge = document.getElementById("results-count-badge");
    if (badge) {
      const totalRooms = filtered.reduce((acc, a) => acc + a.availableRooms, 0);
      badge.textContent = I18N[currentLang].ui_count(filtered.length, totalRooms);
    }

    container.innerHTML = filtered.map((item, idx) => {
      const isFav = favoritesList.includes(item.id);
      const loc = aptLoc(item);
      const pageHref = resolveRoute(item.slug);

      return `
        <article class="bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-brand-500/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group ${!item.available ? 'opacity-95' : ''}">
          <a href="${pageHref}" class="relative h-64 overflow-hidden block bg-slate-200">
            <img src="${resolveMedia(item.photos[0].src)}"
                 alt="${loc.title}"
                 ${idx > 0 ? 'loading="lazy"' : ''}
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

            <div class="absolute top-3.5 left-3.5 flex flex-col gap-1.5 items-start">
              <span class="${item.badgeColor} text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                ${loc.badge}
              </span>
              <span class="badge-blur text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                ${t("ui_women_only")} • ${loc.roomsCount}
              </span>
            </div>

            <button type="button" onclick="toggleFavorite(${item.id}, event)"
                    class="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 backdrop-blur hover:bg-white text-slate-600 hover:text-rose-500 shadow-md flex items-center justify-center transition active:scale-90"
                    title="${isFav ? t('ui_fav_remove') : t('ui_fav_add')}">
              <i data-lucide="heart" class="w-5 h-5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}"></i>
            </button>

            <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
              <span class="badge-blur text-white text-[11px] font-bold px-2.5 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5">
                <i data-lucide="video" class="w-3.5 h-3.5 text-emerald-400"></i>
                ${item.photos.length} ${t("ui_photos_video")}
              </span>
              <div class="bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl shadow-lg text-slate-900 font-extrabold text-sm">
                ${item.price} € <span class="text-[10px] text-slate-500 font-semibold">${t("ui_month_cc")}</span>
              </div>
            </div>
          </a>

          <div class="p-5 flex-grow flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center gap-1.5 text-[11px] font-bold text-brand-600 uppercase tracking-wider mb-1">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 shrink-0"></i>
                <span>${item.city} • ${item.neighborhood}</span>
              </div>

              <h3 class="font-extrabold text-lg text-slate-900 group-hover:text-brand-600 transition-colors">
                <a href="${pageHref}">${loc.title}</a>
              </h3>

              <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">${loc.transportShort}</p>

              <div class="flex flex-wrap items-center gap-2 mt-3.5 text-[11px] font-semibold text-slate-600">
                <span class="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                  <i data-lucide="maximize-2" class="w-3 h-3 text-slate-400"></i>
                  ${item.totalSize}
                </span>
                <span class="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                  <i data-lucide="shield-check" class="w-3 h-3 text-emerald-600"></i>
                  ${t("ui_indiv_lease")}
                </span>
                <span class="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                  ${t("ui_apl_eligible")}
                </span>
                <span class="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-2 py-1 rounded-lg font-bold">
                  DPE ${item.dpe.letter}
                </span>
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              <span>${loc.chargesIncluded}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a href="${pageHref}" class="py-2.5 px-3.5 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition flex items-center justify-center gap-1.5">
                <i data-lucide="images" class="w-4 h-4"></i>
                ${t("ui_btn_view_page")}
              </a>
              <button type="button" onclick="selectApartmentForForm(${item.id})" class="py-2.5 px-3.5 rounded-xl text-xs font-bold text-white ${item.available ? 'bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/20' : 'bg-slate-800 hover:bg-slate-900'} transition flex items-center justify-center gap-1.5">
                <span>${item.available ? t("ui_btn_apply") : t("ui_btn_waitlist")}</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderApartmentPageDynamic() {
    const aptIdAttr = document.body.dataset.apartmentId;
    if (!aptIdAttr) return;
    const item = APARTMENTS.find(a => a.id === parseInt(aptIdAttr, 10));
    if (!item) return;

    galleryApt = item;
    const loc = aptLoc(item);

    // Update text blocks on dedicated apartment page when switching language
    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    setText("apt-badge", loc.badge);
    setText("apt-badge-side", loc.badge);
    setText("apt-title", loc.title);
    setText("apt-meta", `${item.totalSize} • ${loc.roomsCount} • ${t("ui_women_only")}`);
    setText("apt-description", loc.description);
    setText("apt-price-detail", `${loc.priceDetail} (${loc.chargesIncluded})`);
    setText("apt-charges-note", loc.chargesNote);
    setText("apt-deposit", loc.deposit);
    setText("apt-dpe-value", item.dpe.value[currentLang] || item.dpe.value.fr);
    setText("apt-cta-apply-label", item.available ? t("card_cta_apply") : t("card_cta_wait"));

    const transportsEl = document.getElementById("apt-transports");
    if (transportsEl) {
      transportsEl.innerHTML = loc.transports.map(tr => `
        <li class="flex items-start gap-2.5 text-sm text-slate-700">
          <i data-lucide="map-pin" class="w-4 h-4 text-brand-600 shrink-0 mt-0.5"></i>
          <span>${tr}</span>
        </li>
      `).join("");
    }

    const amenitiesEl = document.getElementById("apt-amenities");
    if (amenitiesEl) {
      amenitiesEl.innerHTML = loc.amenities.map(a => `
        <div class="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/80 shadow-sm">
          <i data-lucide="check" class="w-4 h-4 text-emerald-600 stroke-[3] shrink-0"></i>
          <span>${a}</span>
        </div>
      `).join("");
    }

    const rulesEl = document.getElementById("apt-rules");
    if (rulesEl) {
      rulesEl.innerHTML = loc.rules.map(r => `
        <li class="flex items-start gap-2 text-xs text-slate-600">
          <i data-lucide="info" class="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"></i>
          <span>${r}</span>
        </li>
      `).join("");
    }

    const favPageBtn = document.getElementById("apt-fav-btn");
    if (favPageBtn) {
      const isFav = favoritesList.includes(item.id);
      favPageBtn.setAttribute("title", isFav ? t("ui_fav_remove") : t("ui_fav_add"));
      favPageBtn.innerHTML = `
        <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}"></i>
        <span>${isFav ? t("ui_fav_remove") : t("ui_fav_add")}</span>
      `;
    }

    // Update active photo caption
    setGalleryPhoto(galleryIndex);

    // Other apartments cards
    const othersEl = document.getElementById("apt-other-list");
    if (othersEl) {
      const others = APARTMENTS.filter(a => a.id !== item.id);
      othersEl.innerHTML = others.map(o => {
        const oLoc = aptLoc(o);
        return `
          <a href="${resolveRoute(o.slug)}" class="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-500/50 hover:shadow-lg transition flex flex-col sm:flex-row group">
            <img src="${resolveMedia(o.photos[0].src)}" alt="${oLoc.title}" loading="lazy" class="w-full sm:w-44 h-44 sm:h-auto object-cover shrink-0 group-hover:scale-105 transition-transform duration-500" />
            <div class="p-5 flex flex-col justify-between gap-2">
              <div>
                <span class="${o.badgeColor} text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">${oLoc.badge}</span>
                <h3 class="font-extrabold text-base text-slate-900 group-hover:text-brand-600 transition mt-2">${oLoc.title}</h3>
                <p class="text-xs text-slate-500 mt-1">${oLoc.transportShort}</p>
              </div>
              <div class="text-xs font-bold text-slate-800 flex items-center justify-between pt-2 border-t border-slate-100">
                <span>${o.price} € ${t("ui_month_cc")} • ${o.totalSize}</span>
                <span class="text-brand-600 inline-flex items-center gap-1">${t("ui_btn_view_page")} <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
              </div>
            </div>
          </a>
        `;
      }).join("");
    }
  }

  function setGalleryPhoto(idx) {
    if (!galleryApt) return;
    const total = galleryApt.photos.length;
    galleryIndex = ((idx % total) + total) % total;
    const p = galleryApt.photos[galleryIndex];
    const cap = p.caption[currentLang] || p.caption.fr;

    const img = document.getElementById("gallery-main-img");
    const capEl = document.getElementById("gallery-caption");
    const cntEl = document.getElementById("gallery-counter");
    if (img) {
      img.src = resolveMedia(p.src);
      img.alt = cap;
    }
    if (capEl) capEl.textContent = cap;
    if (cntEl) cntEl.textContent = `${galleryIndex + 1} / ${total}`;

    document.querySelectorAll(".gallery-thumb").forEach(btn => {
      const i = parseInt(btn.getAttribute("data-thumb-idx"), 10);
      if (i === galleryIndex) {
        btn.classList.add("border-brand-600");
        btn.classList.remove("border-transparent", "opacity-75");
      } else {
        btn.classList.remove("border-brand-600");
        btn.classList.add("border-transparent", "opacity-75");
      }
    });
  }

  function stepGalleryPhoto(delta) {
    setGalleryPhoto(galleryIndex + delta);
  }

  function switchGalleryTab(tab) {
    const photosView = document.getElementById("gallery-photos-view");
    const videoView = document.getElementById("gallery-video-view");
    const btnPhotos = document.getElementById("gallery-tab-photos");
    const btnVideo = document.getElementById("gallery-tab-video");
    const counter = document.getElementById("gallery-counter");
    const player = document.getElementById("gallery-video-player");

    if (!photosView || !videoView) return;
    if (tab === "video") {
      photosView.classList.add("hidden");
      videoView.classList.remove("hidden");
      if (counter) counter.classList.add("invisible");
      btnVideo.className = "px-4 py-2 rounded-lg bg-white text-slate-900 shadow-sm flex items-center gap-1.5 transition";
      btnPhotos.className = "px-4 py-2 rounded-lg text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition";
    } else {
      if (player) player.pause();
      videoView.classList.add("hidden");
      photosView.classList.remove("hidden");
      if (counter) counter.classList.remove("invisible");
      btnPhotos.className = "px-4 py-2 rounded-lg bg-white text-slate-900 shadow-sm flex items-center gap-1.5 transition";
      btnVideo.className = "px-4 py-2 rounded-lg text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition";
    }
  }

  function selectApartmentForForm(id) {
    const item = APARTMENTS.find(a => a.id === id);
    const selectLogement = document.getElementById("field-logement");

    // If we are on a subpage without the main application form, navigate to home with pre-selected apartment
    if (!selectLogement) {
      window.location.href = resolveRoute(`/?logement=${id}#candidater`);
      return;
    }

    toggleFavoritesDrawer(false);
    const selectObjet = document.getElementById("field-objet");
    const hiddenSubject = document.getElementById("form-hidden-subject");

    if (item) {
      const loc = aptLoc(item);
      selectLogement.value = item.formOptionValue;
      if (hiddenSubject) hiddenSubject.value = `[Coloc & Home] Dossier — ${loc.shortTitle}`;
      if (selectObjet) {
        selectObjet.value = item.available
          ? "Étude de dossier & demande de visite"
          : "Inscription sur liste d'attente";
      }
      showToast(`${t("ui_toast_selected")} ${loc.shortTitle}`, "success");
    }

    const successState = document.getElementById("form-success-state");
    const formEl = document.getElementById("unified-dossier-form");
    if (successState) successState.classList.add("hidden");
    if (formEl) formEl.classList.remove("hidden");

    const section = document.getElementById("candidater");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });

    const card = document.getElementById("dossier-card");
    if (card) {
      card.classList.remove("highlight-pulse");
      void card.offsetWidth;
      card.classList.add("highlight-pulse");
    }
  }

  function toggleFavorite(id, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const idx = favoritesList.indexOf(id);
    if (idx === -1) {
      favoritesList.push(id);
      showToast(t("ui_toast_fav_added"), "success");
    } else {
      favoritesList.splice(idx, 1);
      showToast(t("ui_toast_fav_removed"), "neutral");
    }
    try { localStorage.setItem("coloc_home_favorites_v2", JSON.stringify(favoritesList)); } catch (e) {}
    updateFavoritesUI();
    renderHomeListings();
    renderApartmentPageDynamic();
    lucide.createIcons();
  }

  function updateFavoritesUI() {
    const badge = document.getElementById("favorites-badge");
    const drawerCount = document.getElementById("fav-drawer-count");
    const listEl = document.getElementById("favorites-items-list");
    const count = favoritesList.length;

    if (badge) {
      if (count > 0) {
        badge.classList.remove("hidden");
        badge.textContent = count;
      } else {
        badge.classList.add("hidden");
      }
    }
    if (drawerCount) drawerCount.textContent = count;
    if (!listEl) return;

    if (count === 0) {
      listEl.innerHTML = `
        <div class="text-center py-12 text-slate-400">
          <i data-lucide="heart-off" class="w-10 h-10 mx-auto mb-2 text-slate-300"></i>
          <p class="text-xs font-bold">${t("ui_fav_empty_title")}</p>
          <p class="text-[11px] text-slate-400 mt-1">${t("ui_fav_empty_sub")}</p>
        </div>
      `;
    } else {
      const items = APARTMENTS.filter(a => favoritesList.includes(a.id));
      listEl.innerHTML = items.map(item => {
        const loc = aptLoc(item);
        return `
          <div class="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-2xl">
            <img src="${resolveMedia(item.photos[0].src)}" class="w-16 h-16 rounded-xl object-cover shrink-0" alt="${loc.title}" />
            <div class="flex-grow min-w-0">
              <h4 class="text-xs font-bold text-slate-900 truncate">${loc.shortTitle}</h4>
              <p class="text-[11px] text-slate-500">${item.city} • ${item.price} € ${t("ui_month_cc")}</p>
              <a href="${resolveRoute(item.slug)}" class="text-[11px] font-bold text-brand-600 hover:underline mt-1 block">
                ${t("ui_fav_view")}
              </a>
            </div>
            <button type="button" onclick="toggleFavorite(${item.id}, event)" class="p-1.5 text-slate-400 hover:text-rose-500 transition" title="${t('ui_fav_remove')}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        `;
      }).join("");
    }
    lucide.createIcons();
  }

  function toggleFavoritesDrawer(open) {
    const drawer = document.getElementById("favorites-drawer");
    if (!drawer) return;
    if (open) {
      drawer.classList.remove("hidden");
      updateFavoritesUI();
    } else {
      drawer.classList.add("hidden");
    }
  }

  function clearAllFavorites() {
    favoritesList = [];
    try { localStorage.removeItem("coloc_home_favorites_v2"); } catch (e) {}
    updateFavoritesUI();
    renderHomeListings();
    renderApartmentPageDynamic();
    showToast(t("ui_toast_fav_cleared"), "neutral");
  }

  async function handleUnifiedFormSubmit(e) {
    const form = e.target;
    const selectEl = document.getElementById("field-logement");
    const selectedLogement = selectEl.value;
    const selectedLabel = selectEl.options[selectEl.selectedIndex].text;
    document.getElementById("form-hidden-subject").value = `[Coloc & Home] Candidature — ${selectedLogement}`;

    if (window.location.protocol === "file:") return;

    e.preventDefault();
    const submitBtn = document.getElementById("form-submit-btn");
    const submitLabel = document.getElementById("form-submit-label");
    const errorBanner = document.getElementById("form-error-banner");

    errorBanner.classList.add("hidden");
    submitBtn.disabled = true;
    submitBtn.classList.add("opacity-75", "cursor-not-allowed");
    submitLabel.textContent = t("btn_sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        const prenom = document.getElementById("field-prenom").value.trim();
        document.getElementById("form-success-details").textContent =
          I18N[currentLang].ui_success_msg(prenom, selectedLabel);
        form.reset();
        setDefaultMoveInDate();
        form.classList.add("hidden");
        document.getElementById("form-success-state").classList.remove("hidden");
        lucide.createIcons();
        showToast(t("ui_toast_sent"), "success");
      } else {
        const data = await response.json().catch(() => null);
        const msg = (data && data.errors)
          ? data.errors.map(err => err.message).join(", ")
          : t("ui_err_generic");
        errorBanner.textContent = msg;
        errorBanner.classList.remove("hidden");
      }
    } catch (err) {
      errorBanner.textContent = t("ui_err_network");
      errorBanner.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("opacity-75", "cursor-not-allowed");
      submitLabel.textContent = t("btn_submit");
    }
  }

  function resetUnifiedForm() {
    document.getElementById("form-success-state").classList.add("hidden");
    document.getElementById("unified-dossier-form").classList.remove("hidden");
  }

  function setDefaultMoveInDate() {
    const dateInput = document.getElementById("field-date");
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().split("T")[0];
    }
  }

  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-xs font-bold text-white transition-all duration-300 translate-y-2 ${
      type === "success" ? "bg-slate-900 border border-emerald-500/40" : "bg-slate-800"
    }`;
    const iconName = type === "success" ? "check-circle" : "info";
    const iconColor = type === "success" ? "text-emerald-400" : "text-brand-400";
    toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4 ${iconColor}"></i><span>${message}</span>`;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => toast.classList.remove("translate-y-2"), 10);
    setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  function selectMapLocation(key) {
    if (!MAP_LOCATIONS[key]) return;
    currentMapKey = key;
    renderMapWidget(true);
    lucide.createIcons();
  }

  function selectTravelMode(mode) {
    currentTravelMode = mode;
    document.querySelectorAll(".map-mode-btn").forEach(btn => {
      const isActive = btn.getAttribute("data-mode") === mode;
      btn.className = isActive
        ? "map-mode-btn flex-1 py-2 px-2.5 rounded-xl text-xs font-bold bg-brand-600 text-white shadow-sm flex items-center justify-center gap-1.5 transition"
        : "map-mode-btn flex-1 py-2 px-2.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center gap-1.5 transition";
    });
  }

  function openGoogleMapsRoute(destOverride, modeOverride) {
    const loc = MAP_LOCATIONS[currentMapKey] || MAP_LOCATIONS.bron;
    const input = document.getElementById("map-dest-input");
    const dest = (destOverride !== undefined ? destOverride : (input ? input.value.trim() : ""));
    if (!dest) {
      if (input) input.focus();
      showToast(t("map_err_dest"), "neutral");
      return;
    }
    const mode = modeOverride || currentTravelMode || "transit";
    const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(loc.originQuery)}&destination=${encodeURIComponent(dest)}&travelmode=${encodeURIComponent(mode)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function renderMapWidget(forceIframeUpdate = false) {
    const mapRoot = document.getElementById("map-widget-root");
    if (!mapRoot) return;

    const defaultKey = mapRoot.getAttribute("data-map-default");
    if (defaultKey && MAP_LOCATIONS[defaultKey] && lastLoadedMapKey === null) {
      currentMapKey = defaultKey;
    }

    const loc = MAP_LOCATIONS[currentMapKey] || MAP_LOCATIONS.bron;
    const txt = loc.i18n[currentLang] || loc.i18n.fr;

    // Update location switch tabs (on homepage)
    document.querySelectorAll(".map-loc-tab").forEach(btn => {
      const key = btn.getAttribute("data-map-loc");
      const isActive = key === currentMapKey;
      const tabTxt = (MAP_LOCATIONS[key].i18n[currentLang] || MAP_LOCATIONS[key].i18n.fr).tabLabel;
      const labelSpan = btn.querySelector(".map-tab-label");
      if (labelSpan) labelSpan.textContent = tabTxt;
      btn.className = isActive
        ? "map-loc-tab px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-600 text-white shadow-sm flex items-center gap-2 transition"
        : "map-loc-tab px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-2 transition";
    });

    const iframe = document.getElementById("gmaps-iframe");
    if (iframe && (forceIframeUpdate || lastLoadedMapKey !== currentMapKey)) {
      iframe.src = loc.embedUrl;
      lastLoadedMapKey = currentMapKey;
    }

    const badgeEl = document.getElementById("map-proximity-badge");
    if (badgeEl) badgeEl.textContent = txt.badge;

    const originEl = document.getElementById("map-origin-display");
    if (originEl) originEl.textContent = txt.originDisplay;

    const subEl = document.getElementById("map-loc-subtitle");
    if (subEl) subEl.textContent = txt.subtitle;

    const openLink = document.getElementById("map-open-external");
    if (openLink) openLink.href = loc.openUrl;

    const shortcutsEl = document.getElementById("map-shortcuts-list");
    if (shortcutsEl) {
      shortcutsEl.innerHTML = txt.shortcuts.map(s => `
        <button type="button" onclick="openGoogleMapsRoute('${s.dest.replace(/'/g, "\\'")}', 'transit')"
                class="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-200/90 hover:border-brand-300 transition flex items-center justify-between gap-2 group">
          <span class="text-xs font-bold text-slate-800 group-hover:text-brand-700 truncate">${s.label}</span>
          <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-lg shrink-0">
            ${s.tag}
            <i data-lucide="external-link" class="w-3 h-3"></i>
          </span>
        </button>
      `).join("");
    }
  }

  function setupListeners() {
    document.querySelectorAll(".filter-sector-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-sector-btn").forEach(b => {
          b.classList.remove("active", "bg-brand-600", "text-white", "shadow-sm");
          b.classList.add("text-slate-600");
        });
        btn.classList.add("active", "bg-brand-600", "text-white", "shadow-sm");
        btn.classList.remove("text-slate-600");
        currentSector = btn.getAttribute("data-sector");
        renderHomeListings();
        if (currentSector === "bron" || currentSector === "saint-priest") {
          selectMapLocation(currentSector);
        } else {
          selectMapLocation("bron");
        }
        lucide.createIcons();
      });
    });

    const routeForm = document.getElementById("map-route-form");
    if (routeForm) {
      routeForm.addEventListener("submit", e => {
        e.preventDefault();
        openGoogleMapsRoute();
      });
    }

    const mobBtn = document.getElementById("mobile-menu-btn");
    const mobMenu = document.getElementById("mobile-menu");
    if (mobBtn && mobMenu) {
      mobBtn.addEventListener("click", () => mobMenu.classList.toggle("hidden"));
      document.querySelectorAll(".mobile-nav-link").forEach(link => {
        link.addEventListener("click", () => mobMenu.classList.add("hidden"));
      });
    }

    const favBtn = document.getElementById("btn-open-favorites");
    if (favBtn) favBtn.addEventListener("click", () => toggleFavoritesDrawer(true));

    document.querySelectorAll(".faq-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector(".faq-icon");
        const isOpen = !content.classList.contains("hidden");
        document.querySelectorAll(".faq-content").forEach(c => c.classList.add("hidden"));
        document.querySelectorAll(".faq-icon").forEach(i => i.classList.remove("rotate-180"));
        if (!isOpen) {
          content.classList.remove("hidden");
          icon.classList.add("rotate-180");
        }
      });
    });

    const mainForm = document.getElementById("unified-dossier-form");
    if (mainForm) mainForm.addEventListener("submit", handleUnifiedFormSubmit);

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeQuickQuestionModal();
        toggleFavoritesDrawer(false);
      } else if (galleryApt) {
        const pv = document.getElementById("gallery-photos-view");
        if (pv && !pv.classList.contains("hidden")) {
          if (e.key === "ArrowLeft") stepGalleryPhoto(-1);
          if (e.key === "ArrowRight") stepGalleryPhoto(1);
        }
      }
    });
  }

  function applyQueryPreselection() {
    const selectLogement = document.getElementById("field-logement");
    if (!selectLogement) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const aptParam = params.get("logement");
      if (aptParam) {
        const id = parseInt(aptParam, 10);
        const item = APARTMENTS.find(a => a.id === id);
        if (item) {
          selectLogement.value = item.formOptionValue;
          const selectObjet = document.getElementById("field-objet");
          if (selectObjet) {
            selectObjet.value = item.available
              ? "Étude de dossier & demande de visite"
              : "Inscription sur liste d'attente";
          }
        }
      }
    } catch (e) {}
  }

  // Expose public handlers for inline HTML attributes
  window.COLOC_APARTMENTS = APARTMENTS;
  window.setLanguage = setLanguage;
  window.toggleFavorite = toggleFavorite;
  window.toggleFavoritesDrawer = toggleFavoritesDrawer;
  window.clearAllFavorites = clearAllFavorites;
  window.selectApartmentForForm = selectApartmentForForm;
  window.resetUnifiedForm = resetUnifiedForm;
  window.openQuickQuestionModal = openQuickQuestionModal;
  window.closeQuickQuestionModal = closeQuickQuestionModal;
  window.setGalleryPhoto = setGalleryPhoto;
  window.stepGalleryPhoto = stepGalleryPhoto;
  window.switchGalleryTab = switchGalleryTab;
  window.selectMapLocation = selectMapLocation;
  window.selectTravelMode = selectTravelMode;
  window.openGoogleMapsRoute = openGoogleMapsRoute;

  window.addEventListener("DOMContentLoaded", () => {
    injectSharedOverlays();
    setDefaultMoveInDate();
    applyQueryPreselection();
    setupListeners();
    setLanguage(currentLang, false);
    lucide.createIcons();
  });
})();
