// ============================================
// BIBLIOTHEQUE DE L'HISTOIRE DU CONGO - AFRIGENIE
// MATIÈRE ÉCRITE EN DUR. PAS DE FETCH. PAS D'API. PAS DE GÉNÉRATION.
// Programme National RDC vérifié par Tonton Génie (QI 180).
// ============================================

import { Lecon } from './bibliothequeTotale';

export const HISTOIRE_CONGO = {
  "histoire du congo": {
    matiere: "Histoire du Congo",
    titre: "L'Histoire du Congo",
    sujet: "Histoire du Congo",
    categorie: "congo",
    definition: "L'Histoire du Congo : Royaume Kongo, Colonisation belge, Indépendance le 30 juin 1960, Lumumba, Mobutu, et aujourd'hui.",
    periodes: [
      { titre: "Royaume Kongo (1400-1914)", explication: "Un grand royaume africain, avec Mbanza Kongo comme capitale. Il faisait du commerce avec le Portugal." },
      { titre: "Colonisation (1885-1960)", explication: "Le Congo devient colonie belge. Les Congolais travaillent dans les mines et les plantations." },
      { titre: "Indépendance (30 juin 1960)", explication: "Le Congo devient libre. Patrice Lumumba devient Premier Ministre, Joseph Kasa-Vubu Président." }
    ],
    questions: [
      { q: "Quelle est la date de l'indépendance du Congo ?", choix: ["30 juin 1960", "30 juin 1970", "30 juin 1950"], bonne: 0, explication: "30 juin 1960." },
      { q: "Quelle était la capitale du Royaume Kongo ?", choix: ["Mbanza Kongo", "Goma", "Kinshasa"], bonne: 0, explication: "Mbanza Kongo." }
    ]
  }
};

export const BIBLIOTHEQUE_CONGO: Record<string, Lecon> = {
  ...HISTOIRE_CONGO,
  "independance du congo": {
    matiere: "Histoire du Congo - Époque Contemporaine",
    titre: "L'Indépendance du Congo (30 juin 1960)",
    sujet: "Indépendance du Congo",
    categorie: "congo",
    definition: "L'indépendance de la République Démocratique du Congo a été proclamée le 30 juin 1960 à Kinshasa (alors Léopoldville), mettant fin à 75 ans de domination coloniale belge.",
    histoire: "Après les émeutes populaires du 4 janvier 1959 à Léopoldville et la Table Ronde de Bruxelles en janvier-février 1960, le peuple congolais arrache sa souveraineté. Joseph Kasa-Vubu devient le premier Président de la République et Patrice Emery Lumumba le premier Premier ministre. L'hymne national « Debout Congolais » retentit avec fierté.",
    fait1: "Proclamée solennellement le jeudi 30 juin 1960 au Palais de la Nation.",
    fait2: "Joseph Kasa-Vubu : premier Président de la République.",
    fait3: "Patrice Emery Lumumba : premier Premier ministre et chef du gouvernement.",
    moral: "La liberté est un trésor précieux qui demande l'union et la vigilance de tous les enfants du Congo.",
    regles: [
      {
        titre: "Règle 1 : Les étapes vers l'Indépendance",
        explication: "Le 4 janvier 1959 marque le soulèvement décisif à Kinshasa (fête des Martyrs de l'Indépendance). La Table Ronde politique de Bruxelles fixe la date irrévocable du 30 juin 1960.",
        exemples: [
          "4 janvier : Journée commémorative des Martyrs de l'Indépendance.",
          "Table Ronde de Bruxelles (janvier 1960) réunissant les leaders congolais.",
          "Élections législatives de mai 1960 remportées par le MNC de Lumumba."
        ],
        questions: [
          {
            q: "Quelle est la date exacte de l'indépendance de la RDC ?",
            choix: [
              "Le 30 juin 1960",
              "Le 4 janvier 1959",
              "Le 1er janvier 2000"
            ],
            bonne: 0,
            explication: "L'indépendance du Congo a été proclamée le 30 juin 1960."
          },
          {
            q: "Qui fut le premier Président de la République Démocratique du Congo en 1960 ?",
            choix: [
              "Joseph Kasa-Vubu",
              "Léopold II",
              "Henry Morton Stanley"
            ],
            bonne: 0,
            explication: "Joseph Kasa-Vubu fut le premier Président de la République Démocratique du Congo."
          },
          {
            q: "Quel édifice de Kinshasa a accueilli la proclamation officielle le 30 juin 1960 ?",
            choix: [
              "Le Palais de la Nation",
              "L'aéroport de Ndjili",
              "Le stade des Martyrs"
            ],
            bonne: 0,
            explication: "C'est au Palais de la Nation à Kinshasa que la cérémonie solennelle a eu lieu."
          }
        ]
      }
    ]
  },

  "royaume kongo": {
    matiere: "Histoire du Congo - Grands Royaumes Précoloniaux",
    titre: "Le Grand Royaume Kongo (vers 1390 - 1914)",
    sujet: "Royaume Kongo",
    categorie: "congo",
    definition: "Le Royaume Kongo (Kongo dia Ntotila) est l'un des empires les plus puissants et organisés de l'Afrique centrale, fondé vers 1390 par Ntinu Lukeni lua Nimi autour de sa capitale Mbanza Kongo.",
    histoire: "Le royaume s'étendait sur le sud-ouest de l'actuelle RDC, le nord de l'Angola et le Congo-Brazzaville. Le roi portait le titre vénéré de Mani Kongo. Le royaume possédait une administration centralisée par provinces, une armée disciplinée, une monnaie nationale officielle en coquillages sacrés appelés nzimbu, et une métallurgie du fer très avancée.",
    fait1: "Capitale historique : Mbanza Kongo, classée au patrimoine mondial de l'UNESCO.",
    fait2: "Le souverain suprême portait le titre de Mani Kongo.",
    fait3: "Monnaie officielle du royaume : le nzimbu (coquillage marin précieux).",
    moral: "L'Afrique possédait des civilisations brillantes et de grands États bien avant l'arrivée des Européens.",
    regles: [
      {
        titre: "Règle 1 : L'organisation du Royaume Kongo",
        explication: "Le Royaume Kongo était divisé en six grandes provinces (Mpangu, Mbata, Nsundi, Soyo, Mbamba, Mpemba) administrées par des gouverneurs sous l'autorité du Mani Kongo.",
        exemples: [
          "Mani Kongo : souverain élu et confirmé par le conseil des anciens.",
          "Nzimbu : monnaie standardisée issue des pêcheries de l'île de Luanda.",
          "Métallurgie : les forgerons kongo étaient vénérés comme maîtres des arts sacrés."
        ],
        questions: [
          {
            q: "Quel était le titre du souverain régnant sur le Royaume Kongo ?",
            choix: [
              "Le Mani Kongo",
              "Le Pharaon",
              "Le Tsar"
            ],
            bonne: 0,
            explication: "Le chef souverain suprême du Royaume Kongo s'appelait le Mani Kongo."
          },
          {
            q: "Quelle était la capitale légendaire du Royaume Kongo ?",
            choix: [
              "Mbanza Kongo",
              "Goma",
              "Kisangani"
            ],
            bonne: 0,
            explication: "Mbanza Kongo était la cité royale et capitale de l'empire."
          },
          {
            q: "Quelle monnaie traditionnelle utilisait-on pour le commerce dans le Royaume Kongo ?",
            choix: [
              "Le nzimbu (coquillage précieux)",
              "Le franc belge",
              "Les billets de banque en papier"
            ],
            bonne: 0,
            explication: "Le nzimbu était la monnaie de coquillages officielle du Royaume Kongo."
          }
        ]
      }
    ]
  },

  "empire luba": {
    matiere: "Histoire du Congo - Grands Royaumes Précoloniaux",
    titre: "Le Grand Empire Luba (vers 1585 - 1889)",
    sujet: "Empire Luba",
    categorie: "congo",
    definition: "L'Empire Luba est un puissant royaume fondé dans le sud-est de la RDC (région du Katanga et Kasaï) par le héros fondateur Kalala Ilunga, réputé pour sa royauté sacrée et son art mnémonique du Lukasa.",
    histoire: "Né de l'union entre Ilunga Mbidi et la princesse locale, Kalala Ilunga a renversé le despote Kongolo Mwamba pour fonder une dynastie royale durable. L'empire a développé la société secrète des Bambudye, gardienne des mémoires généalogiques à travers la tablette de perles et de bois sculpté appelée Lukasa.",
    fait1: "Fondé par Kalala Ilunga, symbole du renouveau et de la justice.",
    fait2: "Créateurs du Lukasa : tablette mémorielle codée de perles de verre et de cuivre.",
    fait3: "Maîtres de la métallurgie du fer et du cuivre d'Afrique centrale.",
    moral: "Un peuple qui honore sa mémoire et ses ancêtres construit un avenir inébranlable.",
    regles: [
      {
        titre: "Règle 1 : La mémoire et la royauté sacrée Luba",
        explication: "Le roi (Mulopwe) tirait sa légitimité de l'ordre sacré des ancêtres et veillait à la prospérité agricole et artisanale de toutes les chefferies.",
        exemples: [
          "Le Lukasa : livre de mémoire sculpté où chaque perle raconte une victoire ou une loi.",
          "Les Bambudye : historiens et sages officiels dépositaires de la tradition.",
          "Croisettes de cuivre : objets de prestige et monnaie d'échange à longue distance."
        ],
        questions: [
          {
            q: "Qui est le héros fondateur légendaire de l'Empire Luba ?",
            choix: [
              "Kalala Ilunga",
              "Le navigateur Diogo Cão",
              "Henry Morton Stanley"
            ],
            bonne: 0,
            explication: "Kalala Ilunga est le héros fondateur révéré de l'Empire Luba."
          },
          {
            q: "Qu'est-ce que le Lukasa dans la civilisation Luba ?",
            choix: [
              "Une tablette de mémoire sculptée avec des perles et des symboles historiques",
              "Une lance de guerre empoisonnée",
              "Une pirogue pour traverser le fleuve"
            ],
            bonne: 0,
            explication: "Le Lukasa est un chef-d'œuvre mnémonique unique au monde utilisé par les sages Luba."
          }
        ]
      }
    ]
  },

  "empire kuba": {
    matiere: "Histoire du Congo - Grands Royaumes Précoloniaux",
    titre: "L'Empire Kuba & le Roi Shamba Bolongongo",
    sujet: "Empire Kuba",
    categorie: "congo",
    definition: "L'Empire Kuba, situé au cœur du Kasaï en RDC, est célèbre dans le monde entier pour son art raffiné, ses textiles de raphia velours et son 93e souverain pacifiste Shamba Bolongongo.",
    histoire: "Vers 1600, le roi Shamba Bolongongo interdit l'arc et les flèches de guerre, favorisant la paix et la créativité. Il introduisit le jeu de société stratégique Lela (Mancala) pour aiguiser l'esprit des citoyens, encouragea l'agriculture du maïs et du manioc, et fit sculpter les premiers portraits royaux assis en bois précieux appelés Ndop.",
    fait1: "Roi Shamba Bolongongo : souverain philosophe et pacifiste légendaire.",
    fait2: "Créateurs des célèbres velours du Kasaï brodés en fibres de raphia.",
    fait3: "Sculptures royales Ndop conservées dans les plus grands musées mondiaux.",
    moral: "La paix, l'intelligence des jeux de stratégie et l'art élèvent une civilisation au sommet.",
    regles: [
      {
        titre: "Règle 1 : L'esprit de paix et l'art Kuba",
        explication: "Shamba Bolongongo a banni les armes meurtrières et a institué des concours artistiques et des jeux d'esprit pour résoudre les différends.",
        exemples: [
          "Introduction du jeu de stratégie Lela pour remplacer les conflits armés.",
          "Velours du Kasaï aux motifs géométriques complexes qui ont inspiré les artistes modernes.",
          "Les statuettes Ndop représentant chaque roi avec son emblème personnel."
        ],
        questions: [
          {
            q: "Quel roi Kuba pacifiste a interdit les armes meurtrières et promu les jeux de réflexion ?",
            choix: [
              "Shamba Bolongongo",
              "Léopold II",
              "César"
            ],
            bonne: 0,
            explication: "Shamba Bolongongo est le grand roi sage et novateur de la civilisation Kuba."
          },
          {
            q: "Quel art textile réputé dans le monde entier provient de la région Kuba au Kasaï ?",
            choix: [
              "Le velours du Kasaï en raphia brodé",
              "La soie de Chine",
              "La laine d'Islande"
            ],
            bonne: 0,
            explication: "Les velours du Kasaï constituent un trésor artistique mondialement admiré."
          }
        ]
      }
    ]
  },

  "fleuve congo": {
    matiere: "Histoire & Géographie du Congo",
    titre: "Le Fleuve Congo (Lualaba - Inga - Océan Atlantique)",
    sujet: "Fleuve Congo",
    categorie: "congo",
    definition: "Le fleuve Congo est le deuxième fleuve le plus puissant au monde par son débit (41 000 m³/s) après l'Amazone, et le fleuve le plus profond de la Terre, dépassant 220 mètres de profondeur.",
    histoire: "Long de 4 700 kilomètres, il prend sa source dans les hauts plateaux du Katanga (sous le nom de Lualaba) et forme un arc gigantesque à travers la forêt équatoriale avant de se jeter dans l'océan Atlantique à Banana / Moanda. Ses eaux traversent Kisangani, Mbandaka, Kinshasa et Brazzaville. Aux chutes d'Inga, son potentiel hydroélectrique colossal peut éclairer toute l'Afrique.",
    fait1: "4 700 km de long : deuxième plus long fleuve d'Afrique après le Nil.",
    fait2: "Fleuve le plus profond de la planète Terre avec plus de 220 mètres de fosse.",
    fait3: "Deuxième débit mondial après l'Amazone avec 41 000 mètres cubes par seconde.",
    moral: "Le fleuve Congo est la colonne vertébrale, la source de vie et l'énergie de notre peuple.",
    regles: [
      {
        titre: "Règle 1 : La géographie du fleuve géant",
        explication: "Le fleuve traverse l'équateur à deux reprises, ce qui assure un débit régulier toute l'année : quand c'est la saison sèche au nord, c'est la saison des pluies au sud, et vice-versa.",
        exemples: [
          "Source au Katanga près de Musofi à 1 435 m d'altitude.",
          "Kinshasa et Brazzaville : les deux capitales les plus rapprochées au monde, séparées par le Pool Malebo.",
          "Les barrages d'Inga I et Inga II dans le Kongo Central."
        ],
        questions: [
          {
            q: "Quel record mondial absolu détient le fleuve Congo ?",
            choix: [
              "C'est le fleuve le plus profond du monde (plus de 220 m)",
              "C'est le fleuve le plus court de la planète",
              "C'est le fleuve le plus gelé"
            ],
            bonne: 0,
            explication: "Le fleuve Congo atteint plus de 220 mètres de profondeur, un record planétaire absolu."
          },
          {
            q: "Combien de kilomètres mesure le fleuve Congo de sa source à l'océan Atlantique ?",
            choix: [
              "4 700 kilomètres",
              "500 kilomètres",
              "20 000 kilomètres"
            ],
            bonne: 0,
            explication: "Le fleuve Congo mesure environ 4 700 kilomètres."
          },
          {
            q: "Quelles deux capitales d'Afrique se font face sur les rives du fleuve Congo ?",
            choix: [
              "Kinshasa et Brazzaville",
              "Le Caire et Tunis",
              "Dakar et Abidjan"
            ],
            bonne: 0,
            explication: "Kinshasa (RDC) et Brazzaville (République du Congo) se font face sur les deux rives."
          }
        ]
      }
    ]
  },

  "villes du congo": {
    matiere: "Histoire & Géographie du Congo",
    titre: "Les Grandes Villes Historiques de la RDC",
    sujet: "Villes du Congo",
    categorie: "congo",
    definition: "La RDC compte 26 provinces abritant des métropoles chargées d'histoire : Kinshasa la capitale, Lubumbashi la cité cuprifère, Kisangani la cité martyre au bord du fleuve, et Goma au pied des volcans.",
    histoire: "Kinshasa, fondée sous le nom de Léopoldville en 1881 au bord du Pool Malebo, est aujourd'hui l'une des plus grandes agglomérations francophones du monde. Boma fut la première capitale de l'État Indépendant du Congo jusqu'en 1929. Lubumbashi est le cœur minier du pays et Kisangani est le carrefour de navigation fluviale.",
    fait1: "Boma : première capitale historique du Congo jusqu'au transfert à Kinshasa en 1929.",
    fait2: "Kinshasa : capitale actuelle de plus de 15 millions d'habitants au bord du fleuve.",
    fait3: "Goma : perle touristique au bord du lac Kivu et au pied du volcan Nyiragongo.",
    moral: "Chaque province de la RDC apporte sa richesse, sa culture et sa fierté à la patrie unie.",
    regles: [
      {
        titre: "Règle 1 : Capitales et métropoles provinciales",
        explication: "Le territoire congolais est une terre immense de 2 345 409 km² (4 fois la France), reliant l'océan Atlantique aux Grands Lacs d'Afrique.",
        exemples: [
          "Superficie totale de la RDC : 2 345 409 km².",
          "Matadi : grand port maritime ouvrant la RDC sur le commerce mondial.",
          "Kisangani : ville aux berges magnifiques et célèbre pont historique."
        ],
        questions: [
          {
            q: "Quelle ville côtière fut la première capitale historique du Congo avant 1929 ?",
            choix: [
              "Boma",
              "Goma",
              "Kindu"
            ],
            bonne: 0,
            explication: "Boma, située dans le Kongo Central, a été la première capitale historique du pays."
          },
          {
            q: "Quelle est la superficie totale de la République Démocratique du Congo ?",
            choix: [
              "2 345 409 km² (le 2ème plus grand pays d'Afrique)",
              "50 000 km²",
              "100 000 km²"
            ],
            bonne: 0,
            explication: "Avec 2 345 409 km², la RDC est le deuxième pays le plus vaste du continent africain."
          }
        ]
      }
    ]
  }
};

export function trouverHistoireCongo(sujet: string): Lecon | null {
  if (!sujet) return null;
  const cle = sujet.toLowerCase().trim();
  for (const titre in BIBLIOTHEQUE_CONGO) {
    if (cle.includes(titre) || titre.includes(cle)) {
      return BIBLIOTHEQUE_CONGO[titre];
    }
  }
  return null;
}
