// ============================================
// BIBLIOTHEQUE DES 20 HÉROS OFFICIELS AFRIGÉNIE (v13)
// MATIÈRE ÉCRITE EN DUR. PAS DE FETCH. PAS D'API. PAS DE GÉNÉRATION.
// Tonton Génie : 20 vrais héros Légendo, dates, capitales politiques & faits exacts.
// ============================================

import { Lecon } from './bibliothequeTotale';

export const BIBLIOTHEQUE_HEROS: Record<string, Lecon> = {
  "patrice lumumba": {
    matiere: "Histoire - Légendo N°1",
    titre: "N°1 — Patrice Lumumba (RDC, 1960)",
    sujet: "Patrice Lumumba",
    categorie: "heros",
    pays: "RDC (Capitale : Kinshasa)",
    definition: "Patrice Emery Lumumba (carte N°1, lettre P) est le père de l'indépendance de la République Démocratique du Congo (30 juin 1960) et le premier Premier ministre du pays. Catégorie Légendo : Révolutionnaire (4 points).",
    histoire: "Né en 1925 au Sankuru, Patrice Lumumba a dirigé le Mouvement National Congolais (MNC) pour l'unité et la liberté du Congo. Le 30 juin 1960 à Kinshasa, il devient Premier ministre du Congo indépendant et prononce un discours historique sur la dignité du peuple congolais.",
    fait1: "Carte N°1 (P) — Révolutionnaire (4 points), date clé : 1960 (exactement 1960).",
    fait2: "Pays : RDC — Capitale politique retenue : Kinshasa.",
    fait3: "Premier Premier ministre du Congo indépendant le 30 juin 1960.",
    moral: "Le courage, la vérité et l'amour de la patrie sont plus forts que la peur.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°1",
        explication: "Patrice Lumumba est classé Révolutionnaire (4 pts). À la Mission 2, la date 1960 est exactement 1960 (réponse : ni avant ni après).",
        exemples: [
          "Pays : RDC | Capitale : Kinshasa",
          "Date sur la carte : 1960 | Vivant : Non",
          "Père de l'indépendance du Congo (30 juin 1960)."
        ],
        questions: [
          {
            q: "Quelle fonction Patrice Lumumba occupait-il le 30 juin 1960 ?",
            choix: ["Premier ministre de la RDC indépendante", "Gouverneur colonial", "Roi du Ghana"],
            bonne: 0,
            explication: "Patrice Lumumba fut le premier Premier ministre de la RDC indépendante le 30 juin 1960."
          },
          {
            q: "Dans Légendo Mission 2, la date de Patrice Lumumba (1960) est-elle avant ou après 1960 ?",
            choix: ["Ni avant ni après (exactement 1960)", "Avant 1960", "Après 1960"],
            bonne: 0,
            explication: "La date est exactement 1960 : la bonne réponse officielle est « ni avant ni après »."
          },
          {
            q: "Quelle est la capitale politique du pays de Patrice Lumumba (RDC) ?",
            choix: ["Kinshasa", "Lubumbashi", "Goma"],
            bonne: 0,
            explication: "La capitale politique de la RDC est Kinshasa."
          }
        ]
      }
    ]
  },

  "kimpa vita": {
    matiere: "Histoire - Légendo N°2",
    titre: "N°2 — Kimpa Vita (RDC / Royaume du Kongo, 1704)",
    sujet: "Kimpa Vita",
    categorie: "heros",
    pays: "RDC — Royaume du Kongo (Capitale retenue : Kinshasa)",
    definition: "Kimpa Vita (carte N°2, lettre K) est une prophétesse et héroïne de la résistance africaine qui lança le mouvement antonianiste en 1704 pour réunifier le Royaume du Kongo. Catégorie Légendo : Révolutionnaire (4 points).",
    histoire: "En 1704, alors que le Royaume du Kongo était divisé par les guerres et la traite négrière, Kimpa Vita rassembla le peuple pour rebâtir la capitale Mbanza Kongo dans la paix. La carte porte les drapeaux de l'Angola et de la RDC par l'histoire du Royaume du Kongo ; le jeu retient la RDC (Kinshasa) à la Mission 1.",
    fait1: "Carte N°2 (K) — Révolutionnaire (4 points), date clé : 1704 (avant 1900).",
    fait2: "Pays retenu à la Mission 1 : RDC (capitale Kinshasa) ; deux drapeaux (Angola + RDC) pour le Royaume du Kongo.",
    fait3: "Fondatrice du mouvement antonianiste en 1704 pour l'unité et la paix.",
    moral: "Le courage et l'unité peuvent relever tout un peuple.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°2",
        explication: "Kimpa Vita est classée Révolutionnaire (4 pts). Sa date (1704) est avant 1900 et avant 1960.",
        exemples: [
          "Pays retenu : RDC (Kinshasa) — histoire du Royaume du Kongo",
          "Date sur la carte : 1704 | Vivante : Non",
          "Mouvement antonianiste (1704)."
        ],
        questions: [
          {
            q: "Quel mouvement Kimpa Vita a-t-elle lancé en 1704 pour réunifier le Royaume du Kongo ?",
            choix: ["Le mouvement antonianiste", "Un club de football", "Une banque commerciale"],
            bonne: 0,
            explication: "Kimpa Vita a mené le mouvement antonianiste dès 1704 pour la paix et l'unité du Kongo."
          },
          {
            q: "Quel pays et quelle capitale sont retenus pour Kimpa Vita à la Mission 1 de Légendo ?",
            choix: ["RDC — Kinshasa", "Sénégal — Dakar", "Mali — Bamako"],
            bonne: 0,
            explication: "Légendo retient la RDC (Kinshasa), tout en conservant les drapeaux Angola + RDC sur la carte."
          }
        ]
      }
    ]
  },

  "simon kimbangu": {
    matiere: "Histoire - Légendo N°3",
    titre: "N°3 — Simon Kimbangu (RDC, 1921)",
    sujet: "Simon Kimbangu",
    categorie: "heros",
    pays: "RDC (Capitale : Kinshasa)",
    definition: "Simon Kimbangu (carte N°3, lettre S) est le fondateur du mouvement kimbanguiste en 1921 au Congo. Figure de résistance spirituelle non-violente et d'éveil africain. Catégorie Légendo : Révolutionnaire (4 points).",
    histoire: "Né à Nkamba en 1887, Simon Kimbangu commence son ministère en avril 1921, prêchant la dignité et la libération spirituelle de l'homme noir. Arrêté par l'administration coloniale en 1921, il reste emprisonné 30 ans sans renier sa foi.",
    fait1: "Carte N°3 (S) — Révolutionnaire (4 points), date clé : 1921 (après 1900, avant 1960).",
    fait2: "Pays : RDC — Capitale : Kinshasa.",
    fait3: "Fondateur du mouvement kimbanguiste à Nkamba en 1921.",
    moral: "La foi pacifique et la dignité restent libres même derrière des barreaux.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°3",
        explication: "Simon Kimbangu est classé Révolutionnaire (4 pts). Son action débute en 1921 à Nkamba en RDC.",
        exemples: [
          "Pays : RDC | Capitale : Kinshasa",
          "Date sur la carte : 1921 | Vivant : Non",
          "30 ans de détention coloniale (1921-1951)."
        ],
        questions: [
          {
            q: "En quelle année Simon Kimbangu a-t-il fondé le mouvement kimbanguiste ?",
            choix: ["1921", "1960", "1704"],
            bonne: 0,
            explication: "Simon Kimbangu a lancé le mouvement kimbanguiste en 1921 à Nkamba."
          },
          {
            q: "Quelle est la catégorie officielle de Simon Kimbangu dans Légendo ?",
            choix: ["Révolutionnaire (4 points)", "Sportif (2 points)", "Entrepreneur (3 points)"],
            bonne: 0,
            explication: "Simon Kimbangu est classé Révolutionnaire (4 points)."
          }
        ]
      }
    ]
  },

  "thomas sankara": {
    matiere: "Histoire - Légendo N°4",
    titre: "N°4 — Thomas Sankara (Burkina Faso, 1983)",
    sujet: "Thomas Sankara",
    categorie: "heros",
    pays: "Burkina Faso (Capitale : Ouagadougou)",
    definition: "Thomas Sankara (carte N°4, lettre T) est le Président révolutionnaire et panafricaniste du Burkina Faso dès 1983. Catégorie retenue : Président (5 points) + autre titre Révolutionnaire (+1 point de vaillance).",
    histoire: "Devenu Président en 1983, Thomas Sankara renomme la Haute-Volta en Burkina Faso (« la Patrie des Hommes Intègres »). Il lance la vaccination des enfants, la plantation de millions d'arbres contre la désertification, le consommer local et la défense des droits des femmes.",
    fait1: "Carte N°4 (T) — Président (5 pts) + Révolutionnaire (+1 pt de vaillance possible), date : 1983.",
    fait2: "Pays : Burkina Faso — Capitale : Ouagadougou.",
    fait3: "A rebaptisé le pays Burkina Faso et défendu l'intégrité et l'autosuffisance.",
    moral: "Oser inventer l'avenir par l'intégrité et le travail local.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°4",
        explication: "Thomas Sankara cumule Président (5 pts, catégorie retenue) et Révolutionnaire : citer les deux rapporte +1 point de vaillance (Flash = 6, une seule fois par héros).",
        exemples: [
          "Pays : Burkina Faso | Capitale : Ouagadougou",
          "Date sur la carte : 1983 | Vivant : Non",
          "Double titre : Président ET Révolutionnaire."
        ],
        questions: [
          {
            q: "Quelle est la capitale du Burkina Faso de Thomas Sankara ?",
            choix: ["Ouagadougou", "Accra", "Bamako"],
            bonne: 0,
            explication: "Ouagadougou est la capitale du Burkina Faso."
          },
          {
            q: "Quels deux titres cumule Thomas Sankara dans Légendo ?",
            choix: ["Président (5 pts) et Révolutionnaire", "Sportif et Artiste", "Entrepreneur et Sportif"],
            bonne: 0,
            explication: "Sankara est à la fois Président (5 points) et Révolutionnaire (+1 point de vaillance)."
          }
        ]
      }
    ]
  },

  "denis mukwege": {
    matiere: "Histoire - Légendo N°5",
    titre: "N°5 — Denis Mukwege (RDC, 2018)",
    sujet: "Denis Mukwege",
    categorie: "heros",
    pays: "RDC (Capitale : Kinshasa)",
    definition: "Le docteur Denis Mukwege (carte N°5, lettre D) est un médecin humanitaire congolais, fondateur de l'hôpital de Panzi à Bukavu, lauréat du Prix Nobel de la paix 2018. Catégorie Légendo : Prix Nobel (5 points).",
    histoire: "Chirurgien infatigable au Sud-Kivu (RDC), Denis Mukwege a soigné des dizaines de milliers de femmes victimes de violences et défendu la justice et les droits humains dans le monde entier, recevant le Prix Nobel de la paix en 2018.",
    fait1: "Carte N°5 (D) — Prix Nobel (5 points), date clé : 2018 (après 1960).",
    fait2: "Pays : RDC — Capitale : Kinshasa. Vivant : Oui.",
    fait3: "Médecin humanitaire à l'hôpital de Panzi, Prix Nobel de la paix 2018.",
    moral: "Soigner, protéger la vie et défendre la dignité humaine bâtissent la paix.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°5",
        explication: "Denis Mukwege est classé Prix Nobel (5 points). Il est vivant et originaire de la RDC.",
        exemples: [
          "Pays : RDC | Capitale : Kinshasa",
          "Date sur la carte : 2018 | Vivant : Oui",
          "Prix Nobel de la paix 2018."
        ],
        questions: [
          {
            q: "En quelle année le Dr Denis Mukwege a-t-il reçu le Prix Nobel de la paix ?",
            choix: ["2018", "1993", "2004"],
            bonne: 0,
            explication: "Denis Mukwege a reçu le Prix Nobel de la paix en 2018."
          },
          {
            q: "Dans quel domaine agit principalement Denis Mukwege ?",
            choix: ["La médecine humanitaire et la paix", "Le football international", "L'architecture"],
            bonne: 0,
            explication: "Il est médecin chirurgien et défenseur des droits humains et de la paix."
          }
        ]
      }
    ]
  },

  "nelson mandela": {
    matiere: "Histoire - Légendo N°6",
    titre: "N°6 — Nelson Mandela (Afrique du Sud, 1993)",
    sujet: "Nelson Mandela",
    categorie: "heros",
    pays: "Afrique du Sud (Capitale retenue : Pretoria)",
    definition: "Nelson Mandela (carte N°6, lettre N) a combattu l'apartheid pendant 27 ans en prison, reçu le Prix Nobel de la paix 1993 et est devenu Président de l'Afrique du Sud en 1994. Catégorie : Prix Nobel (5 pts) + Président, Révolutionnaire.",
    histoire: "Surnommé Madiba, Nelson Mandela a unifié l'Afrique du Sud démocratique sans esprit de vengeance. Pour l'Afrique du Sud, le jeu Légendo retient la capitale politique Pretoria (Le Cap et Bloemfontein sont d'autres capitales du pays).",
    fait1: "Carte N°6 (N) — Prix Nobel (5 pts) + Président & Révolutionnaire (+1 pt de vaillance), date : 1993.",
    fait2: "Pays : Afrique du Sud — Capitale retenue : Pretoria. Vivant : Non.",
    fait3: "27 ans de prison contre l'apartheid ; Prix Nobel de la paix 1993 ; Président en 1994.",
    moral: "L'éducation est l'arme la plus puissante pour changer le monde.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°6",
        explication: "Nelson Mandela cumule Prix Nobel (5 pts), Président et Révolutionnaire. Le score maximal de Flash reste 5 (+1 point de vaillance si au moins deux titres sont cités).",
        exemples: [
          "Pays : Afrique du Sud | Capitale retenue : Pretoria",
          "Date sur la carte : 1993 | Vivant : Non",
          "27 ans de prison."
        ],
        questions: [
          {
            q: "Combien d'années Nelson Mandela a-t-il passées en prison ?",
            choix: ["27 ans", "5 ans", "10 ans"],
            bonne: 0,
            explication: "Nelson Mandela a passé 27 ans en prison contre l'apartheid."
          },
          {
            q: "Quelle capitale retient Légendo pour l'Afrique du Sud ?",
            choix: ["Pretoria", "Dakar", "Nairobi"],
            bonne: 0,
            explication: "Le jeu retient Pretoria (capitale administrative/politique)."
          }
        ]
      }
    ]
  },

  "leymah gbowee": {
    matiere: "Histoire - Légendo N°7",
    titre: "N°7 — Leymah Gbowee (Liberia, 2011)",
    sujet: "Leymah Gbowee",
    categorie: "heros",
    pays: "Liberia (Capitale : Monrovia)",
    definition: "Leymah Gbowee (carte N°7, lettre L) est une militante libérienne pour la paix et l'autonomisation des femmes, lauréate du Prix Nobel de la paix 2011. Catégorie Légendo : Prix Nobel (5 points).",
    histoire: "En mobilisant pacifiquement des milliers de femmes chrétiennes et musulmanes au Liberia, Leymah Gbowee a contribué à mettre fin à la guerre civile en 2003 et à ouvrir la voie à des élections démocratiques libres.",
    fait1: "Carte N°7 (L) — Prix Nobel (5 points), date clé : 2011 (après 1960).",
    fait2: "Pays : Liberia — Capitale : Monrovia. Vivante : Oui.",
    fait3: "Mouvement pacifique des femmes pour la paix et Prix Nobel de la paix 2011.",
    moral: "Lorsque les femmes s'unissent pour la paix, elles changent l'histoire d'une nation.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°7",
        explication: "Leymah Gbowee vaut 5 points (Prix Nobel) et représente le Liberia (capitale Monrovia).",
        exemples: [
          "Pays : Liberia | Capitale : Monrovia",
          "Date sur la carte : 2011 | Vivante : Oui",
          "Prix Nobel de la paix 2011."
        ],
        questions: [
          {
            q: "Quelle est la capitale du Liberia, pays de Leymah Gbowee ?",
            choix: ["Monrovia", "Accra", "Abuja"],
            bonne: 0,
            explication: "Monrovia est la capitale du Liberia."
          },
          {
            q: "Pourquoi Leymah Gbowee a-t-elle reçu le Prix Nobel de la paix en 2011 ?",
            choix: ["Pour son combat non-violent pour la paix et les droits des femmes", "Pour un record sportif", "Pour une découverte spatiale"],
            bonne: 0,
            explication: "Elle a mobilisé les femmes du Liberia pour mettre fin à la guerre et bâtir la paix."
          }
        ]
      }
    ]
  },

  "aliko dangote": {
    matiere: "Histoire - Légendo N°8",
    titre: "N°8 — Aliko Dangote (Nigeria, 1981)",
    sujet: "Aliko Dangote",
    categorie: "heros",
    pays: "Nigeria (Capitale : Abuja)",
    definition: "Aliko Dangote (carte N°8, lettre A) est un grand entrepreneur industriel nigérian actif dès 1981, bâtisseur d'industries africaines dans le ciment, l'alimentation et l'énergie. Catégorie Légendo : Entrepreneur (3 points).",
    histoire: "Originaire de Kano au Nigeria, Aliko Dangote fonde son entreprise de commerce en 1977-1981 et transforme ensuite le groupe Dangote en géant industriel africain créant des dizaines de milliers d'emplois sur le continent.",
    fait1: "Carte N°8 (A) — Entrepreneur (3 points), date sur la carte : 1981 (après 1960).",
    fait2: "Pays : Nigeria — Capitale politique : Abuja. Vivant : Oui.",
    fait3: "Pionnier de l'industrialisation africaine dès 1981.",
    moral: "Construire et produire sur place crée des emplois et de la richesse pour l'Afrique.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°8",
        explication: "Aliko Dangote est classé Entrepreneur (3 points). La capitale politique du Nigeria est Abuja.",
        exemples: [
          "Pays : Nigeria | Capitale : Abuja",
          "Date sur la carte : 1981 | Vivant : Oui",
          "Industrie et entrepreneuriat africain."
        ],
        questions: [
          {
            q: "Quelle est la capitale politique du Nigeria, pays d'Aliko Dangote ?",
            choix: ["Abuja", "Lagos", "Dakar"],
            bonne: 0,
            explication: "Abuja est la capitale politique du Nigeria (Lagos est la métropole économique)."
          },
          {
            q: "Quelle est la catégorie d'Aliko Dangote dans Légendo ?",
            choix: ["Entrepreneur (3 points)", "Sportif (2 points)", "Artiste (3 points)"],
            bonne: 0,
            explication: "Aliko Dangote est Entrepreneur (3 points)."
          }
        ]
      }
    ]
  },

  "ahmed sekou toure": {
    matiere: "Histoire - Légendo N°9",
    titre: "N°9 — Ahmed Sékou Touré (Guinée, 1958)",
    sujet: "Ahmed Sékou Touré",
    categorie: "heros",
    pays: "Guinée (Capitale : Conakry)",
    definition: "Ahmed Sékou Touré (carte N°9, lettre A) est le leader de l'indépendance de la Guinée en 1958 et premier Président du pays. Catégorie retenue : Président (5 points) + autre titre Révolutionnaire.",
    histoire: "Le 28 septembre 1958, Ahmed Sékou Touré et le peuple guinéen choisissent l'indépendance immédiate (« Nous préférons la pauvreté dans la liberté à la richesse dans l'esclavage »), faisant de la Guinée la première colonie française d'Afrique subsaharienne indépendante le 2 octobre 1958.",
    fait1: "Carte N°9 (A) — Président (5 pts) + Révolutionnaire (+1 pt de vaillance), date : 1958.",
    fait2: "Pays : Guinée — Capitale : Conakry. Vivant : Non.",
    fait3: "Leader de l'indépendance de la Guinée en 1958.",
    moral: "La liberté et la souveraineté d'un peuple n'ont pas de prix.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°9",
        explication: "Ahmed Sékou Touré cumule Président (5 pts) et Révolutionnaire. Date 1958 : après 1900, avant 1960.",
        exemples: [
          "Pays : Guinée | Capitale : Conakry",
          "Date sur la carte : 1958 | Vivant : Non",
          "Indépendance de la Guinée en 1958."
        ],
        questions: [
          {
            q: "Quel pays Ahmed Sékou Touré a-t-il conduit à l'indépendance en 1958 ?",
            choix: ["La Guinée", "Le Mali", "Le Sénégal"],
            bonne: 0,
            explication: "Ahmed Sékou Touré a conduit la Guinée (capitale Conakry) à l'indépendance en 1958."
          },
          {
            q: "Quelle est la capitale de la Guinée ?",
            choix: ["Conakry", "Bamako", "Accra"],
            bonne: 0,
            explication: "Conakry est la capitale de la Guinée."
          }
        ]
      }
    ]
  },

  "kwame nkrumah": {
    matiere: "Histoire - Légendo N°10",
    titre: "N°10 — Kwame Nkrumah (Ghana, 1957)",
    sujet: "Kwame Nkrumah",
    categorie: "heros",
    pays: "Ghana (Capitale : Accra)",
    definition: "Kwame Nkrumah (carte N°10, lettre N) est le leader panafricaniste et père de l'indépendance du Ghana en 1957. Catégorie retenue : Président (5 points) + autre titre Révolutionnaire.",
    histoire: "Le 6 mars 1957, Kwame Nkrumah conduit le Ghana à l'indépendance et en devient le premier Président. Grand ami de Patrice Lumumba et cofondateur de l'Organisation de l'Unité Africaine (OUA) en 1963, il défendait l'unité politique de toute l'Afrique.",
    fait1: "Carte N°10 (N) — Président (5 pts) + Révolutionnaire (+1 pt de vaillance), date : 1957.",
    fait2: "Pays : Ghana — Capitale : Accra. Vivant : Non.",
    fait3: "Indépendance du Ghana en 1957 et combat pour l'unité africaine.",
    moral: "L'union fait la force de tout le continent africain.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°10",
        explication: "Kwame Nkrumah est classé Président (5 pts) + Révolutionnaire. Date 1957 : après 1900, avant 1960.",
        exemples: [
          "Pays : Ghana | Capitale : Accra",
          "Date sur la carte : 1957 | Vivant : Non",
          "6 mars 1957 : indépendance du Ghana."
        ],
        questions: [
          {
            q: "En quelle année Kwame Nkrumah a-t-il conduit le Ghana à l'indépendance ?",
            choix: ["1957", "1960", "1983"],
            bonne: 0,
            explication: "Le Ghana est devenu indépendant le 6 mars 1957 sous la conduite de Kwame Nkrumah."
          },
          {
            q: "Quelle est la capitale du Ghana ?",
            choix: ["Accra", "Abuja", "Dakar"],
            bonne: 0,
            explication: "Accra est la capitale du Ghana."
          }
        ]
      }
    ]
  },

  "samuel eto'o": {
    matiere: "Histoire - Légendo N°11",
    titre: "N°11 — Samuel Eto'o (Cameroun, 2000)",
    sujet: "Samuel Eto'o",
    categorie: "heros",
    pays: "Cameroun (Capitale : Yaoundé)",
    definition: "Samuel Eto'o (carte N°11, lettre S) est l'un des plus grands footballeurs africains de l'histoire, champion d'Afrique 2000 et champion olympique avec les Lions Indomptables du Cameroun. Catégorie Légendo : Sportif (2 points).",
    histoire: "Né au Cameroun en 1981, Samuel Eto'o remporte la Coupe d'Afrique des Nations (CAN) en 2000 et 2002, les Jeux Olympiques de 2000 et plusieurs Ligues des Champions européennes. Il devient ensuite président de la fédération camerounaise de football.",
    fait1: "Carte N°11 (S) — Sportif (2 points), date sur la carte : 2000 (après 1960).",
    fait2: "Pays : Cameroun — Capitale politique : Yaoundé. Vivant : Oui.",
    fait3: "Champion d'Afrique 2000 et quadruple Ballon d'Or africain.",
    moral: "Le talent allié au travail acharné fait briller la jeunesse africaine dans le monde.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°11",
        explication: "Samuel Eto'o vaut 2 points (Sportif). La capitale politique du Cameroun est Yaoundé.",
        exemples: [
          "Pays : Cameroun | Capitale : Yaoundé",
          "Date sur la carte : 2000 | Vivant : Oui",
          "Champion d'Afrique 2000."
        ],
        questions: [
          {
            q: "Quelle est la capitale politique du Cameroun, pays de Samuel Eto'o ?",
            choix: ["Yaoundé", "Douala", "Kinshasa"],
            bonne: 0,
            explication: "Yaoundé est la capitale politique du Cameroun (Douala est la capitale économique)."
          },
          {
            q: "Quelle compétition majeure Samuel Eto'o a-t-il gagnée avec le Cameroun en 2000 ?",
            choix: ["La Coupe d'Afrique des Nations (et l'or olympique)", "Le Prix Nobel", "Le Tour de France"],
            bonne: 0,
            explication: "En 2000, Samuel Eto'o remporte la CAN et la médaille d'or olympique."
          }
        ]
      }
    ]
  },

  "didier drogba": {
    matiere: "Histoire - Légendo N°12",
    titre: "N°12 — Didier Drogba (Côte d'Ivoire, 2012)",
    sujet: "Didier Drogba",
    categorie: "heros",
    pays: "Côte d'Ivoire (Capitale politique : Yamoussoukro)",
    definition: "Didier Drogba (carte N°12, lettre D) est un grand footballeur ivoirien, vainqueur de la Ligue des Champions 2012 et messager de paix en Côte d'Ivoire. Catégorie Légendo : Sportif (2 points).",
    histoire: "Capitaine des Éléphants de Côte d'Ivoire, Didier Drogba marque l'histoire en remportant la Ligue des Champions en 2012 tout en appelant activement à la réconciliation nationale et en soutenant des hôpitaux via sa fondation. La capitale politique retenue par Légendo est Yamoussoukro (Abidjan étant la capitale économique).",
    fait1: "Carte N°12 (D) — Sportif (2 points), date sur la carte : 2012 (après 1960).",
    fait2: "Pays : Côte d'Ivoire — Capitale politique retenue : Yamoussoukro. Vivant : Oui.",
    fait3: "Ligue des Champions 2012 et engagement social pour la paix.",
    moral: "Le sport peut rassembler un pays tout entier autour de la paix.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°12",
        explication: "Didier Drogba vaut 2 points (Sportif). Attention à la Mission 1 : la capitale politique de Côte d'Ivoire est Yamoussoukro.",
        exemples: [
          "Pays : Côte d'Ivoire | Capitale : Yamoussoukro",
          "Date sur la carte : 2012 | Vivant : Oui",
          "Vainqueur de la Ligue des Champions 2012."
        ],
        questions: [
          {
            q: "Quelle capitale politique retient Légendo pour la Côte d'Ivoire de Didier Drogba ?",
            choix: ["Yamoussoukro", "Abidjan", "Accra"],
            bonne: 0,
            explication: "Yamoussoukro est la capitale politique officielle de la Côte d'Ivoire (Abidjan est la capitale économique)."
          },
          {
            q: "Quel grand trophée Didier Drogba a-t-il remporté en 2012 ?",
            choix: ["La Ligue des Champions", "Le Prix Nobel", "Le Prix Goncourt"],
            bonne: 0,
            explication: "Didier Drogba a remporté la Ligue des Champions en 2012."
          }
        ]
      }
    ]
  },

  "felix tshisekedi": {
    matiere: "Histoire - Légendo N°13",
    titre: "N°13 — Félix Tshisekedi (RDC, 2020)",
    sujet: "Félix Tshisekedi",
    categorie: "heros",
    pays: "RDC (Capitale : Kinshasa)",
    definition: "Félix Tshisekedi (carte N°13, lettre F) est le Président de la République Démocratique du Congo et acteur politique africain. La carte mentionne l'année 2020 (fin de la coalition avec le FCC de Joseph Kabila) ainsi que les richesses naturelles de la RDC. Catégorie Légendo : Président (5 points).",
    histoire: "Investi Président de la RDC en janvier 2019, Félix Tshisekedi met fin en 2020 à la coalition gouvernementale avec le FCC de Joseph Kabila. La carte N°13 met aussi en lumière les grandes richesses naturelles du Congo : or, diamant, coltan, cobalt, cuivre, lithium, étain, manganèse, zinc et bois.",
    fait1: "Carte N°13 (F) — Président (5 points), date sur la carte : 2020 (après 1960).",
    fait2: "Pays : RDC — Capitale : Kinshasa. Vivant : Oui.",
    fait3: "Carte 13 liste aussi les richesses de la RDC : or, diamant, coltan, cobalt, cuivre, lithium, étain, manganèse, zinc, bois.",
    moral: "Connaître ses institutions et ses ressources permet de bâtir un avenir responsable.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°13",
        explication: "Félix Tshisekedi vaut 5 points (Président). Pour les dirigeants contemporains vivants, Tonton énonce les faits sans jugement partisan.",
        exemples: [
          "Pays : RDC | Capitale : Kinshasa",
          "Date sur la carte : 2020 (fin coalition FCC) | Vivant : Oui",
          "Richesses RDC : or, diamant, coltan, cobalt, cuivre, lithium, étain, manganèse, zinc, bois."
        ],
        questions: [
          {
            q: "Quel fait politique de 2020 figure sur la carte N°13 de Félix Tshisekedi ?",
            choix: ["La fin de la coalition avec le FCC de Joseph Kabila", "La fondation du Royaume Kongo", "La victoire à la CAN"],
            bonne: 0,
            explication: "En 2020, Félix Tshisekedi met fin à la coalition avec le FCC de Joseph Kabila."
          },
          {
            q: "Citez des richesses naturelles de la RDC mentionnées sur la carte N°13 :",
            choix: ["Or, diamant, coltan, cobalt, cuivre, lithium, étain, manganèse, zinc, bois", "Uniquement du blé et du raisin", "Seulement du marbre"],
            bonne: 0,
            explication: "La carte 13 cite : or, diamant, coltan, cobalt, cuivre, lithium, étain, manganèse, zinc et bois."
          }
        ]
      }
    ]
  },

  "miriam makeba": {
    matiere: "Histoire - Légendo N°14",
    titre: "N°14 — Miriam Makeba (Afrique du Sud, 1967)",
    sujet: "Miriam Makeba",
    categorie: "heros",
    pays: "Afrique du Sud (Capitale retenue : Pretoria)",
    definition: "Miriam Makeba (carte N°14, lettre M), surnommée « Mama Africa », est une chanteuse sud-africaine mondialement connue pour son tube Pata Pata (1967) et sa voix contre l'apartheid. Catégorie Légendo : Artiste (3 points).",
    histoire: "Née à Johannesburg en 1932, Miriam Makeba fait connaître la musique africaine dans le monde entier avec Pata Pata en 1967 tout en dénonçant le régime de l'apartheid, même pendant 31 ans d'exil, notamment en Guinée.",
    fait1: "Carte N°14 (M) — Artiste (3 points), date sur la carte : 1967 (après 1960).",
    fait2: "Pays : Afrique du Sud — Capitale retenue : Pretoria. Vivante : Non.",
    fait3: "Succès mondial « Pata Pata » en 1967 et engagement culturel pour la liberté.",
    moral: "L'art et la musique peuvent porter la voix de la justice à travers la planète.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°14",
        explication: "Miriam Makeba vaut 3 points (Artiste). Sa date clé sur la carte est 1967 (Pata Pata).",
        exemples: [
          "Pays : Afrique du Sud | Capitale retenue : Pretoria",
          "Date sur la carte : 1967 | Vivante : Non",
          "Chanson célèbre : Pata Pata (1967)."
        ],
        questions: [
          {
            q: "Quelle célèbre chanson de Miriam Makeba date de 1967 ?",
            choix: ["Pata Pata", "L'hymne olympique", "La Marseillaise"],
            bonne: 0,
            explication: "Pata Pata est sortie internationalement en 1967."
          },
          {
            q: "Quelle est la catégorie de Miriam Makeba dans Légendo ?",
            choix: ["Artiste (3 points)", "Sportif (2 points)", "Président (5 points)"],
            bonne: 0,
            explication: "Miriam Makeba est classée Artiste (3 points)."
          }
        ]
      }
    ]
  },

  "wangari maathai": {
    matiere: "Histoire - Légendo N°15",
    titre: "N°15 — Wangari Maathai (Kenya, 2004)",
    sujet: "Wangari Maathai",
    categorie: "heros",
    pays: "Kenya (Capitale : Nairobi)",
    definition: "Wangari Maathai (carte N°15, lettre W) est une militante écologiste et biologiste kenyane, première femme africaine à recevoir le Prix Nobel de la paix en 2004. Catégorie Légendo : Prix Nobel (5 points).",
    histoire: "En fondant le Mouvement de la Ceinture Verte (Green Belt Movement) au Kenya en 1977, Wangari Maathai a mobilisé des milliers de femmes pour planter plus de 30 millions d'arbres, reliant protection de l'environnement, démocratie et paix.",
    fait1: "Carte N°15 (W) — Prix Nobel (5 points), date sur la carte : 2004 (après 1960).",
    fait2: "Pays : Kenya — Capitale : Nairobi. Vivante : Non.",
    fait3: "Prix Nobel de la paix 2004 ; a planté des millions d'arbres au Kenya.",
    moral: "Planter un arbre, c'est semer la paix et protéger l'avenir de la Terre.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°15",
        explication: "Wangari Maathai vaut 5 points (Prix Nobel) et représente le Kenya (capitale Nairobi).",
        exemples: [
          "Pays : Kenya | Capitale : Nairobi",
          "Date sur la carte : 2004 | Vivante : Non",
          "Green Belt Movement & Prix Nobel de la paix 2004."
        ],
        questions: [
          {
            q: "Pourquoi Wangari Maathai a-t-elle reçu le Prix Nobel de la paix en 2004 ?",
            choix: ["Pour son combat écologique (millions d'arbres plantés) et pour la paix", "Pour avoir gagné un match de tennis", "Pour avoir construit un barrage"],
            bonne: 0,
            explication: "Elle a fondé le Mouvement de la Ceinture Verte qui a planté des millions d'arbres au Kenya."
          },
          {
            q: "Quelle est la capitale du Kenya ?",
            choix: ["Nairobi", "Dodoma", "Pretoria"],
            bonne: 0,
            explication: "Nairobi est la capitale du Kenya."
          }
        ]
      }
    ]
  },

  "ousmane sembene": {
    matiere: "Histoire - Légendo N°16",
    titre: "N°16 — Ousmane Sembène (Sénégal, 1966)",
    sujet: "Ousmane Sembène",
    categorie: "heros",
    pays: "Sénégal (Capitale : Dakar)",
    definition: "Ousmane Sembène (carte N°16, lettre O) est un écrivain et réalisateur sénégalais, pionnier du cinéma africain avec le film « La Noire de… » en 1966. Catégorie Légendo : Artiste (3 points).",
    histoire: "Ancien docker et écrivain engagé, Ousmane Sembène devient cinéaste pour raconter les histoires de l'Afrique aux Africains dans leurs langues et leur culture. « La Noire de… » (1966) est reconnu comme le premier grand long-métrage d'Afrique subsaharienne.",
    fait1: "Carte N°16 (O) — Artiste (3 points), date sur la carte : 1966 (après 1960).",
    fait2: "Pays : Sénégal — Capitale : Dakar. Vivant : Non.",
    fait3: "Pionnier du cinéma africain (« La Noire de… », 1966).",
    moral: "Raconter nos propres histoires avec art préserve notre mémoire et notre fierté.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°16",
        explication: "Ousmane Sembène vaut 3 points (Artiste) et représente le Sénégal (capitale Dakar).",
        exemples: [
          "Pays : Sénégal | Capitale : Dakar",
          "Date sur la carte : 1966 | Vivant : Non",
          "Film pionnier : La Noire de… (1966)."
        ],
        questions: [
          {
            q: "Dans quel art Ousmane Sembène fut-il un grand pionnier en Afrique avec « La Noire de… » (1966) ?",
            choix: ["Le cinéma et la littérature africaine", "La natation", "L'astronomie"],
            bonne: 0,
            explication: "Ousmane Sembène est surnommé le père du cinéma africain et fut un grand écrivain sénégalais."
          },
          {
            q: "Quelle est la capitale du Sénégal ?",
            choix: ["Dakar", "Conakry", "Bamako"],
            bonne: 0,
            explication: "Dakar est la capitale du Sénégal."
          }
        ]
      }
    ]
  },

  "yaa asantewaa": {
    matiere: "Histoire - Légendo N°17",
    titre: "N°17 — Yaa Asantewaa (Ghana, 1900)",
    sujet: "Yaa Asantewaa",
    categorie: "heros",
    pays: "Ghana (Capitale : Accra)",
    definition: "Yaa Asantewaa (carte N°17, lettre Y) est la reine mère ashanti d'Ejisu qui mena héroïquement la résistance contre la colonisation britannique lors de la Guerre du Trône d'Or en 1900. Catégorie Légendo : Révolutionnaire (4 points).",
    histoire: "En 1900, lorsque le gouverneur britannique exigea le Trône d'Or sacré des Ashantis (actuel Ghana), la reine mère Yaa Asantewaa galvanisa les chefs et prit elle-même la tête de l'armée pour défendre l'honneur et la liberté de son peuple.",
    fait1: "Carte N°17 (Y) — Révolutionnaire (4 points), date clé : 1900 (exactement 1900).",
    fait2: "Pays : Ghana — Capitale : Accra. Vivante : Non.",
    fait3: "Guerre du Trône d'Or en 1900 contre la colonisation britannique.",
    moral: "Le courage d'une femme peut réveiller toute une armée pour défendre la dignité.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°17",
        explication: "Yaa Asantewaa vaut 4 points (Révolutionnaire). À la Mission 2, la date 1900 est exactement 1900 (« ni avant ni après »).",
        exemples: [
          "Pays : Ghana | Capitale : Accra",
          "Date sur la carte : 1900 (ni avant ni après 1900) | Vivante : Non",
          "Guerre du Trône d'Or (1900)."
        ],
        questions: [
          {
            q: "Quel événement héroïque Yaa Asantewaa a-t-elle dirigé au Ghana en 1900 ?",
            choix: ["La Guerre du Trône d'Or contre la colonisation britannique", "La Coupe d'Afrique des Nations", "Un concert de jazz"],
            bonne: 0,
            explication: "Yaa Asantewaa a mené la Guerre du Trône d'Or en 1900 pour protéger le symbole sacré des Ashantis."
          },
          {
            q: "À la Mission 2 de Légendo, la date de Yaa Asantewaa (1900) est-elle avant ou après 1900 ?",
            choix: ["Ni avant ni après (exactement 1900)", "Avant 1900", "Après 1960"],
            bonne: 0,
            explication: "Comme 1900 est exact, la réponse officielle est « ni avant ni après »."
          }
        ]
      }
    ]
  },

  "salif keita": {
    matiere: "Histoire - Légendo N°18",
    titre: "N°18 — Salif Keita (Mali, 1987)",
    sujet: "Salif Keita",
    categorie: "heros",
    pays: "Mali (Capitale : Bamako)",
    definition: "Salif Keita (carte N°18, lettre S) est un chanteur malien surnommé la « Voix d'or de l'Afrique », auteur de l'album culte « Soro » en 1987. Catégorie Légendo : Artiste (3 points).",
    histoire: "Descendant du fondateur de l'Empire du Mali Soundiata Keita et né avec l'albinisme, Salif Keita a surmonté les préjugés pour devenir ambassadeur mondial de la musique malienne et africaine, notamment avec son album Soro sorti en 1987.",
    fait1: "Carte N°18 (S) — Artiste (3 points), date sur la carte : 1987 (après 1960).",
    fait2: "Pays : Mali — Capitale : Bamako. Vivant : Oui.",
    fait3: "Album célèbre « Soro » (1987) et défense des personnes atteintes d'albinisme.",
    moral: "Transformer sa différence en force permet d'inspirer le monde entier.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°18",
        explication: "Salif Keita vaut 3 points (Artiste) et représente le Mali (capitale Bamako).",
        exemples: [
          "Pays : Mali | Capitale : Bamako",
          "Date sur la carte : 1987 | Vivant : Oui",
          "Album Soro (1987)."
        ],
        questions: [
          {
            q: "Quel album célèbre de Salif Keita est sorti en 1987 ?",
            choix: ["Soro", "Pata Pata", "La Noire de…"],
            bonne: 0,
            explication: "Salif Keita a marqué l'histoire de la musique avec son album Soro en 1987."
          },
          {
            q: "Quelle est la capitale du Mali ?",
            choix: ["Bamako", "Dakar", "Conakry"],
            bonne: 0,
            explication: "Bamako est la capitale du Mali."
          }
        ]
      }
    ]
  },

  "john magufuli": {
    matiere: "Histoire - Légendo N°19",
    titre: "N°19 — John Magufuli (Tanzanie, 2015)",
    sujet: "John Magufuli",
    categorie: "heros",
    pays: "Tanzanie (Capitale politique : Dodoma)",
    definition: "John Pombe Magufuli (carte N°19, lettre J) est l'ancien Président de la Tanzanie élu en 2015, connu pour son action de lutte contre la corruption et le développement des infrastructures publiques. Catégorie Légendo : Président (5 points).",
    histoire: "Élu Président de la Tanzanie en 2015, John Magufuli s'est fait remarquer par sa rigueur budgétaire et sa lutte contre la corruption jusqu'à son décès en 2021. Pour la Tanzanie, le jeu Légendo retient la capitale politique Dodoma (Dar es Salaam étant la plus grande ville).",
    fait1: "Carte N°19 (J) — Président (5 points), date sur la carte : 2015 (après 1960).",
    fait2: "Pays : Tanzanie — Capitale politique retenue : Dodoma. Vivant : Non.",
    fait3: "Président dès 2015, connu pour sa lutte contre la corruption.",
    moral: "La gestion honnête des biens publics aide un pays à se développer.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°19",
        explication: "John Magufuli vaut 5 points (Président). La capitale politique de la Tanzanie est Dodoma.",
        exemples: [
          "Pays : Tanzanie | Capitale politique : Dodoma",
          "Date sur la carte : 2015 | Vivant : Non",
          "Lutte contre la corruption."
        ],
        questions: [
          {
            q: "Quelle capitale politique retient Légendo pour la Tanzanie de John Magufuli ?",
            choix: ["Dodoma", "Nairobi", "Pretoria"],
            bonne: 0,
            explication: "Dodoma est la capitale politique officielle de la Tanzanie (Dar es Salaam est la plus grande ville)."
          },
          {
            q: "En quelle année John Magufuli est-il devenu Président de la Tanzanie ?",
            choix: ["2015", "1957", "1987"],
            bonne: 0,
            explication: "John Magufuli est devenu Président de la Tanzanie en 2015."
          }
        ]
      }
    ]
  },

  "albert luthuli": {
    matiere: "Histoire - Légendo N°20",
    titre: "N°20 — Albert Luthuli (Afrique du Sud, 1960)",
    sujet: "Albert Luthuli",
    categorie: "heros",
    pays: "Afrique du Sud (Capitale retenue : Pretoria)",
    definition: "Albert Luthuli (carte N°20, lettre A) est le leader sud-africain non-violent contre l'apartheid et le tout premier Africain à recevoir le Prix Nobel de la paix (attribué pour l'année 1960). Catégorie Légendo : Prix Nobel (5 points).",
    histoire: "Président du Congrès National Africain (ANC) dès 1952, le chef Albert Luthuli a mené une résistance pacifique exemplaire contre la ségrégation raciale en Afrique du Sud, devenant le premier lauréat africain du Prix Nobel de la paix (1960).",
    fait1: "Carte N°20 (A) — Prix Nobel (5 points), date sur la carte : 1960 (exactement 1960).",
    fait2: "Pays : Afrique du Sud — Capitale retenue : Pretoria. Vivant : Non.",
    fait3: "Premier Africain Prix Nobel de la paix (1960) pour son combat non-violent contre l'apartheid.",
    moral: "La non-violence et la justice triomphent durablement de l'oppression.",
    regles: [
      {
        titre: "Fiche officielle Légendo N°20",
        explication: "Albert Luthuli vaut 5 points (Prix Nobel). Sa date (1960) est exactement 1960 (« ni avant ni après »).",
        exemples: [
          "Pays : Afrique du Sud | Capitale retenue : Pretoria",
          "Date sur la carte : 1960 (ni avant ni après 1960) | Vivant : Non",
          "Premier Africain Prix Nobel de la paix (1960)."
        ],
        questions: [
          {
            q: "Quelle distinction historique Albert Luthuli a-t-il été le premier Africain à recevoir (pour l'année 1960) ?",
            choix: ["Le Prix Nobel de la paix", "La Palme d'or", "Le Ballon d'Or"],
            bonne: 0,
            explication: "Albert Luthuli fut le premier Africain lauréat du Prix Nobel de la paix (millésime 1960)."
          },
          {
            q: "À la Mission 2 de Légendo, la date de la carte d'Albert Luthuli (1960) est-elle avant ou après 1960 ?",
            choix: ["Ni avant ni après (exactement 1960)", "Avant 1900", "Après 2000"],
            bonne: 0,
            explication: "Pour une date exactement égale à 1960, la réponse officielle est « ni avant ni après »."
          }
        ]
      }
    ]
  }
};

export function trouverHeros(sujet: string): Lecon | null {
  if (!sujet) return null;
  const cle = sujet
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  for (const titre in BIBLIOTHEQUE_HEROS) {
    const titreN = titre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (cle.includes(titreN) || titreN.includes(cle)) {
      return BIBLIOTHEQUE_HEROS[titre];
    }
  }

  if (cle.includes("lumumba") || cle.includes("patrice")) return BIBLIOTHEQUE_HEROS["patrice lumumba"];
  if (cle.includes("kimpa") || cle.includes("vita")) return BIBLIOTHEQUE_HEROS["kimpa vita"];
  if (cle.includes("kimbangu")) return BIBLIOTHEQUE_HEROS["simon kimbangu"];
  if (cle.includes("sankara")) return BIBLIOTHEQUE_HEROS["thomas sankara"];
  if (cle.includes("mukwege")) return BIBLIOTHEQUE_HEROS["denis mukwege"];
  if (cle.includes("mandela") || cle.includes("madiba")) return BIBLIOTHEQUE_HEROS["nelson mandela"];
  if (cle.includes("gbowee") || cle.includes("leymah")) return BIBLIOTHEQUE_HEROS["leymah gbowee"];
  if (cle.includes("dangote") || cle.includes("aliko")) return BIBLIOTHEQUE_HEROS["aliko dangote"];
  if (cle.includes("sekou") || cle.includes("toure")) return BIBLIOTHEQUE_HEROS["ahmed sekou toure"];
  if (cle.includes("nkrumah") || cle.includes("kwame")) return BIBLIOTHEQUE_HEROS["kwame nkrumah"];
  if (cle.includes("eto") || cle.includes("samuel")) return BIBLIOTHEQUE_HEROS["samuel eto'o"];
  if (cle.includes("drogba") || cle.includes("didier")) return BIBLIOTHEQUE_HEROS["didier drogba"];
  if (cle.includes("tshisekedi") || cle.includes("felix")) return BIBLIOTHEQUE_HEROS["felix tshisekedi"];
  if (cle.includes("makeba") || cle.includes("miriam")) return BIBLIOTHEQUE_HEROS["miriam makeba"];
  if (cle.includes("maathai") || cle.includes("wangari")) return BIBLIOTHEQUE_HEROS["wangari maathai"];
  if (cle.includes("sembene") || cle.includes("ousmane")) return BIBLIOTHEQUE_HEROS["ousmane sembene"];
  if (cle.includes("asantewaa") || cle.includes("yaa")) return BIBLIOTHEQUE_HEROS["yaa asantewaa"];
  if (cle.includes("keita") || cle.includes("salif")) return BIBLIOTHEQUE_HEROS["salif keita"];
  if (cle.includes("magufuli")) return BIBLIOTHEQUE_HEROS["john magufuli"];
  if (cle.includes("luthuli") || cle.includes("albert")) return BIBLIOTHEQUE_HEROS["albert luthuli"];

  return null;
}
