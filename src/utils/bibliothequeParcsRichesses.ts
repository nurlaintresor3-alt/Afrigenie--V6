// ============================================
// BIBLIOTHEQUE DES PARCS ET RICHESSES DU CONGO - AFRIGENIE
// MATIÈRE ÉCRITE EN DUR. PAS DE FETCH. PAS D'API. PAS DE GÉNÉRATION.
// Tonton Génie (QI 180) : Faits écologiques, miniers et géographiques réels.
// ============================================

import { Lecon } from './bibliothequeTotale';

export const PARCS_RICHESSES = {
  "parc des virunga": {
    nom: "Parc National des Virunga",
    lieu: "Nord-Kivu, Goma",
    anneeUNESCO: 1979,
    histoireVraie: "Le Parc des Virunga est le plus vieux parc d'Afrique, créé en 1925. Il est Patrimoine Mondial UNESCO depuis 1979. On y trouve les gorilles de montagne, le volcan Nyiragongo, et le Lac Édouard. Source : UNESCO, ICCN.",
    questions: [
      { q: "Depuis quand le Parc des Virunga est Patrimoine Mondial UNESCO ?", choix: ["1979", "2000", "1925"], bonne: 0, explication: "Depuis 1979, selon l'UNESCO." },
      { q: "Quel volcan se trouve dans le Parc des Virunga ?", choix: ["Nyiragongo", "Kilimandjaro", "Mont Blanc"], bonne: 0, explication: "Le Nyiragongo, à côté de Goma." }
    ]
  },
  "parc de la garamba": {
    nom: "Parc National de la Garamba",
    histoireVraie: "Le Parc de la Garamba, au nord-est du Congo, protège les éléphants et les girafes. Il est aussi Patrimoine Mondial UNESCO.",
    questions: [{ q: "Quel animal protège le Parc de la Garamba ?", choix: ["Éléphants et girafes", "Pingouins", "Kangourous"], bonne: 0, explication: "Éléphants et girafes." }]
  },
  "richesses du congo": {
    nom: "Richesses du Congo",
    liste: ["Coltan", "Cobalt", "Cuivre", "Or", "Diamant", "Étage", "Bois"],
    explication: "Le Congo possède le coltan pour les téléphones, le cobalt pour les batteries, le cuivre de Kolwezi, l'or, le diamant, et la forêt du Bassin du Congo, 2ème poumon de la planète après l'Amazonie. Source : Banque Mondiale, UNESCO.",
    questions: [
      { q: "Quel minerai du Congo sert à fabriquer les téléphones ?", choix: ["Coltan", "Sable", "Sel"], bonne: 0, explication: "Le coltan." },
      { q: "Quel minerai du Congo sert pour les batteries ?", choix: ["Cobalt", "Charbon", "Fer"], bonne: 0, explication: "Le cobalt." },
      { q: "Quelle est la 2ème plus grande forêt du monde ?", choix: ["Forêt du Bassin du Congo", "Forêt de Paris", "Forêt du Sahara"], bonne: 0, explication: "La forêt du Bassin du Congo." }
    ]
  }
};

export const BIBLIOTHEQUE_PARCS_RICHESSES: Record<string, Lecon> = {
  ...PARCS_RICHESSES,
  "parc des virunga": {
    matiere: "Géographie & Écologie - Parcs Nationaux de RDC",
    titre: "Parc National des Virunga (Créé en 1925)",
    sujet: "Parc des Virunga",
    categorie: "parc",
    definition: "Le Parc National des Virunga, situé au Nord-Kivu, est le plus ancien parc national d'Afrique, créé en 1925. Classé au patrimoine mondial de l'UNESCO, il abrite les rares gorilles de montagne et le volcan actif Nyiragongo.",
    histoire: "Créé initialement sous le nom de Parc Albert en 1925 pour protéger les derniers gorilles de montagne, le parc des Virunga s'étend sur 7 800 km² de paysages spectaculaires : savanes, marais, forêts denses de montagne, le lac Édouard, les glaciers du mont Rwenzori (les 'Montagnes de la Lune') et les volcans Nyiragongo et Nyamuragira. Les écogardes du parc défendent chaque jour ce sanctuaire au péril de leur vie.",
    fait1: "Le plus ancien parc national d'Afrique, fondé en 1925.",
    fait2: "Sanctuaire des gorilles de montagne (Gorilla beringei beringei).",
    fait3: "Abrite le volcan Nyiragongo et son lac de lave incandescent permanent.",
    moral: "Les trésors naturels des Virunga sont le patrimoine de toute l'humanité que nous devons protéger avec honneur.",
    regles: [
      {
        titre: "Règle 1 : La biodiversité unique des Virunga",
        explication: "Le parc des Virunga abrite plus d'espèces d'oiseaux, de mammifères et de reptiles que n'importe quelle autre aire protégée du continent africain.",
        exemples: [
          "Gorilles de montagne vivant sur les pentes volcaniques.",
          "Volcan Nyiragongo culminant à 3 470 mètres près de Goma.",
          "Glaciers éternels du Rwenzori culminant au Pic Marguerite (5 109 m)."
        ],
        questions: [
          {
            q: "Quel titre historique prestigieux détient le Parc National des Virunga ?",
            choix: [
              "C'est le plus ancien parc national d'Afrique (créé en 1925)",
              "C'est le plus petit jardin du monde",
              "C'est un parc inauguré en 2020"
            ],
            bonne: 0,
            explication: "Fondé en 1925, le parc des Virunga est le doyen de tous les parcs nationaux du continent africain."
          },
          {
            q: "Quel animal emblématique mondialement protégé vit dans les hauteurs des Virunga ?",
            choix: [
              "Le gorille de montagne",
              "Le pingouin des neiges",
              "Le kangourou sauteur"
            ],
            bonne: 0,
            explication: "Les gorilles de montagne ont trouvé dans les Virunga leur refuge vital le plus précieux."
          },
          {
            q: "Quel volcan actif célèbre se dresse dans le parc des Virunga près de Goma ?",
            choix: [
              "Le mont Nyiragongo",
              "Le mont Blanc",
              "Le mont Everest"
            ],
            bonne: 0,
            explication: "Le volcan Nyiragongo et son lac de lave surplombent la ville de Goma dans les Virunga."
          }
        ]
      }
    ]
  },

  "parc de kahuzi biega": {
    matiere: "Géographie & Écologie - Parcs Nationaux de RDC",
    titre: "Parc National de Kahuzi-Biega (Sud-Kivu)",
    sujet: "Parc de Kahuzi-Biega",
    categorie: "parc",
    definition: "Le Parc National de Kahuzi-Biega, situé près de Bukavu au Sud-Kivu, est le dernier grand sanctuaire mondial des gorilles de Grauer (gorilles des plaines de l'Est), dominé par les monts Kahuzi (3 308 m) et Biega (2 790 m).",
    histoire: "Créé en 1970 par le biologiste belge Adrien Deschryver, le parc tire son nom de deux volcans éteints : le mont Kahuzi et le mont Biega. Il s'étend sur 6 000 km² de forêts équatoriales primaires et de forêts de bambous de haute altitude. C'est le sanctuaire exclusif du gorille de Grauer, le plus grand des primates de la planète.",
    fait1: "Dernier sanctuaire des gorilles de Grauer (les plus imposants au monde).",
    fait2: "Créé en 1970 au bord du lac Kivu près de la ville de Bukavu.",
    fait3: "Classé au patrimoine mondial de l'UNESCO pour sa forêt d'altitude préservée.",
    moral: "Protéger les gorilles de Grauer garantit l'équilibre de toute la forêt équatoriale.",
    regles: [
      {
        titre: "Règle 1 : Le gorille de Grauer, géant des forêts",
        explication: "Le gorille des plaines de l'Est (Grauer) ne vit nulle part ailleurs sur Terre que dans l'est de la République Démocratique du Congo.",
        exemples: [
          "Mont Kahuzi : point culminant du parc à 3 308 mètres d'altitude.",
          "Les familles de gorilles habituées guidées par des gardes expérimentés.",
          "Richesse en plantes médicinales traditionnelles et orchidées rares."
        ],
        questions: [
          {
            q: "Quelle sous-espèce de gorilles vit exclusivement dans le parc de Kahuzi-Biega ?",
            choix: [
              "Le gorille de Grauer (gorille des plaines de l'Est)",
              "Le gorille des sables du Sahara",
              "Le chimpanzé volant"
            ],
            bonne: 0,
            explication: "Le gorille de Grauer est endémique de la RDC et protégé à Kahuzi-Biega."
          },
          {
            q: "Près de quelle grande ville du Sud-Kivu se situe le parc de Kahuzi-Biega ?",
            choix: [
              "Bukavu",
              "Matadi",
              "Kikwit"
            ],
            bonne: 0,
            explication: "Le parc de Kahuzi-Biega est situé à quelques kilomètres de Bukavu au bord du lac Kivu."
          }
        ]
      }
    ]
  },

  "parc de la garamba": {
    matiere: "Géographie & Écologie - Parcs Nationaux de RDC",
    titre: "Parc National de la Garamba (Haut-Uélé)",
    sujet: "Parc de la Garamba",
    categorie: "parc",
    definition: "Le Parc National de la Garamba, situé dans la province du Haut-Uélé au nord-est de la RDC, a été fondé en 1938. Célèbre pour ses vastes savanes abritant de grands troupeaux d'éléphants et la girafe du Kordofan.",
    histoire: "Créé en 1938, la Garamba est un mélange grandiose de savanes herbeuses, de forêts-galeries et de collines rocheuses. Le parc abrite la dernière population de girafes du Congo (la girafe du Kordofan, reconnaissable à ses taches caractéristiques) et des milliers d'éléphants d'Afrique surveillés par des rangers d'élite.",
    fait1: "Créé en 1938 dans la province du Haut-Uélé.",
    fait2: "Dernier refuge de la girafe du Kordofan en République Démocratique du Congo.",
    fait3: "Pionnier historique de la domestication pacifique des éléphants en Afrique.",
    moral: "L'harmonie entre les rangers et la grande faune de savane préserve l'avenir écologique de l'Afrique.",
    regles: [
      {
        titre: "Règle 1 : La faune unique de la savane congolaise",
        explication: "La Garamba protège les grands mammifères de savane : éléphants, buffles, hippopotames et la rare girafe du Kordofan.",
        exemples: [
          "Girafe du Kordofan : l'animal le plus haut de RDC se nourrissant d'acacias.",
          "Patrouilles anti-braconnage soutenues par la surveillance aérienne.",
          "Reconnaissance UNESCO pour la valeur universelle exceptionnelle de sa biodiversité."
        ],
        questions: [
          {
            q: "Quel animal au long cou trouve son dernier refuge en RDC dans le parc de la Garamba ?",
            choix: [
              "La girafe du Kordofan",
              "Le chameau des oasis",
              "Le renard polaire"
            ],
            bonne: 0,
            explication: "La girafe du Kordofan est l'animal symbole du parc de la Garamba dans le Haut-Uélé."
          },
          {
            q: "Dans quelle province de la RDC se trouve le Parc National de la Garamba ?",
            choix: [
              "Dans le Haut-Uélé",
              "Au Kongo Central",
              "Au Kwilu"
            ],
            bonne: 0,
            explication: "Le parc de la Garamba se déploie dans le Haut-Uélé, au nord-est de la RDC."
          }
        ]
      }
    ]
  },

  "parc de la salonga": {
    matiere: "Géographie & Écologie - Parcs Nationaux de RDC",
    titre: "Parc National de la Salonga (Cœur du Bassin du Congo)",
    sujet: "Parc de la Salonga",
    categorie: "parc",
    definition: "Le Parc National de la Salonga est la plus grande réserve de forêt tropicale humide d'Afrique (36 000 km², plus vaste que la Belgique entière), et le sanctuaire incontesté du Bonobo (Pan paniscus).",
    histoire: "Créé en 1970, le parc de la Salonga est une forêt vierge géante inaccessible autrement que par pirogue sur les rivières Yenge et Salonga. C'est le paradis inviolé du Bonobo, primate endémique de la RDC connu pour son intelligence sociale pacifiste, ainsi que du paon du Congo et de l'éléphant de forêt.",
    fait1: "Plus grande réserve forestière tropicale de tout le continent africain (36 000 km²).",
    fait2: "Sanctuaire exclusif du Bonobo (primate le plus proche de l'homme, pacifique et solidaire).",
    fait3: "Véritable poumon vert captant des millions de tonnes de dioxyde de carbone chaque année.",
    moral: "Le respect des forêts primaires assure le climat et la vie de notre planète entière.",
    regles: [
      {
        titre: "Règle 1 : Le Bonobo, trésor exclusif du Congo",
        explication: "Le Bonobo ne vit à l'état sauvage que sur la rive gauche du fleuve Congo en RDC, et nulle part ailleurs dans le monde.",
        exemples: [
          "Superficie de 36 000 km² sans routes pour protéger la forêt vierge.",
          "Le paon du Congo (Afropavo congensis) oiseau forestier magnifique et discret.",
          "Les tourbières de Salonga qui emprisonnent le carbone pour réguler le climat mondial."
        ],
        questions: [
          {
            q: "Quel grand singe pacifique vit exclusivement en RDC et est protégé dans la Salonga ?",
            choix: [
              "Le Bonobo",
              "Le koala",
              "Le babouin d'Asie"
            ],
            bonne: 0,
            explication: "Le Bonobo est un trésor vivant que la RDC est le seul pays au monde à posséder."
          },
          {
            q: "Quelle est la particularité de la taille du Parc National de la Salonga ?",
            choix: [
              "C'est la plus grande réserve forestière tropicale d'Afrique (36 000 km²)",
              "C'est un minuscule enclos urbain",
              "Il ne mesure que 10 mètres de long"
            ],
            bonne: 0,
            explication: "Avec ses 36 000 km², la Salonga est la plus vaste réserve de forêt humide du continent."
          }
        ]
      }
    ]
  },

  "reserve de faune a okapis": {
    matiere: "Géographie & Écologie - Faune Congolaise",
    titre: "Réserve de Faune à Okapis (RFO) d'Epulu en Ituri",
    sujet: "Okapi & RFO Epulu",
    categorie: "animal",
    definition: "La Réserve de Faune à Okapis (RFO) s'étend sur 13 700 km² dans la forêt tropicale d'Ituri au nord-est de la RDC. Elle protège l'Okapi (Okapia johnstoni), animal national officiel et cousin timide de la girafe.",
    histoire: "Découvert scientifiquement en 1901 par Sir Harry Johnston, l'Okapi était déjà connu et respecté depuis des millénaires par les peuples autochtones Mbuti de la forêt d'Ituri. Cet animal majestueux possède une robe marron veloutée, des rayures zébrées sur l'arrière-train pour se camoufler, et une langue bleue préhensile de 40 cm pour cueillir les bourgeons délicats.",
    fait1: "L'Okapi ne vit à l'état sauvage QUE dans la forêt tropicale de la RDC.",
    fait2: "Cousin le plus proche de la girafe malgré sa silhouette plus compacte.",
    fait3: "Langue bleue très longue (environ 40 cm) lui permettant de nettoyer ses propres paupières.",
    moral: "La beauté rare de l'Okapi symbolise l'originalité et la pureté de la biodiversité congolaise.",
    regles: [
      {
        titre: "Règle 1 : Les caractéristiques magiques de l'Okapi",
        explication: "L'Okapi est un mammifère herbivore silencieux et discret qui se repère à l'ouïe grâce à de grandes oreilles en cornet.",
        exemples: [
          "Pelage soyeux imperméable qui résiste aux fortes pluies équatoriales.",
          "Rayures zébrées sur les cuisses servant de repère visuel entre la mère et son petit.",
          "Station d'Epulu en Ituri, centre mondial de recherche et de conservation."
        ],
        questions: [
          {
            q: "Dans quelle forêt de la RDC vit l'Okapi à l'état sauvage ?",
            choix: [
              "Dans la forêt tropicale d'Ituri",
              "Dans le désert du Kalahari",
              "Dans les forêts de pins d'Europe"
            ],
            bonne: 0,
            explication: "L'Okapi vit exclusivement dans la forêt de l'Ituri en République Démocratique du Congo."
          },
          {
            q: "De quel grand mammifère l'Okapi est-il le plus proche cousin biologique ?",
            choix: [
              "De la girafe",
              "Du zèbre",
              "De l'éléphant"
            ],
            bonne: 0,
            explication: "Bien qu'il ait des rayures comme un zèbre, l'Okapi est le seul cousin vivant de la girafe."
          },
          {
            q: "Quelle est la couleur de la longue langue préhensile de l'Okapi ?",
            choix: [
              "Bleue foncée / noirâtre",
              "Blanche comme la neige",
              "Verte fluo"
            ],
            bonne: 0,
            explication: "L'Okapi a une longue langue bleutée souple de près de 40 centimètres."
          }
        ]
      }
    ]
  },

  "coltan et tantale": {
    matiere: "Géologie & Richesses Minières de la RDC",
    titre: "Le Coltan (Colombite-Tantalite) : Le Métal Numérique",
    sujet: "Coltan",
    categorie: "richesse",
    definition: "Le coltan (mélange de colombite et tantalite) est un minerai stratégique dont la RDC possède environ 60% à 80% des réserves mondiales dans les provinces du Nord-Kivu, Sud-Kivu et Maniema. Il permet d'extraire le tantale indispensable aux puces électroniques.",
    histoire: "Le tantale extrait du coltan a la propriété unique de stocker d'immenses charges électriques dans des volumes minuscules et de résister à des températures extrêmes sans fondre. Sans le coltan du Congo, il serait impossible de fabriquer les smartphones miniatures, les ordinateurs portables, les processeurs modernes, les fusées et les satellites de télécommunication.",
    fait1: "La RDC détient la grande majorité des réserves mondiales de coltan.",
    fait2: "Le tantale résiste à des températures allant jusqu'à 3 000 °C.",
    fait3: "Composant indispensable de chaque smartphone, console de jeu et ordinateur du XXIe siècle.",
    moral: "Les richesses de notre sous-sol doivent enrichir en priorité les enfants et les écoles du Congo.",
    regles: [
      {
        titre: "Règle 1 : À quoi sert le coltan congolais ?",
        explication: "Le coltan permet de fabriquer les condensateurs au tantale indispensables à l'électronique de poche et aux hautes technologies aérospatiales.",
        exemples: [
          "Condensateurs de téléphones portables et tablettes tactiles.",
          "Puces électroniques des voitures intelligentes et appareils médicaux.",
          "Mines de Rubaya au Nord-Kivu et gisements du Maniema."
        ],
        questions: [
          {
            q: "Quel métal précieux extrait du coltan est essentiel aux téléphones portables ?",
            choix: [
              "Le tantale",
              "Le plastique",
              "Le carton"
            ],
            bonne: 0,
            explication: "Le tantale extrait du coltan permet de fabriquer les condensateurs des smartphones."
          },
          {
            q: "Dans quelle région de la RDC trouve-t-on les principaux gisements de coltan ?",
            choix: [
              "Dans l'Est de la RDC (Kivu et Maniema)",
              "Sur la banquise",
              "Au milieu du désert"
            ],
            bonne: 0,
            explication: "Le coltan provient principalement des riches provinces du Kivu et du Maniema."
          }
        ]
      }
    ]
  },

  "cobalt et transition energetique": {
    matiere: "Géologie & Richesses Minières de la RDC",
    titre: "Le Cobalt : Le Cœur des Batteries Électriques Mondiales",
    sujet: "Cobalt",
    categorie: "richesse",
    definition: "La République Démocratique du Congo produit plus de 70% du cobalt mondial, principalement dans la province du Lualaba (Kolwezi) et du Haut-Katanga. Ce métal bleu-gris est l'élément clé des batteries lithium-ion de la transition énergétique.",
    histoire: "Le cobalt empêche les batteries des téléphones et des voitures électriques de surchauffer et leur permet de se recharger rapidement tout en stockant un maximum d'énergie. Alors que le monde entier remplace les moteurs à essence par des véhicules électriques écologiques, la RDC est devenue le centre névralgique incontournable de l'énergie propre mondiale.",
    fait1: "La RDC produit plus de 70% du cobalt de la planète Terre.",
    fait2: "Kolwezi dans le Lualaba est considérée comme la capitale mondiale du cobalt.",
    fait3: "Matériau indispensable des batteries de voitures électriques et du stockage solaire.",
    moral: "La RDC détient les clés de la transition énergétique et de l'avenir écologique de la Terre.",
    regles: [
      {
        titre: "Règle 1 : Le rôle stratégique du cobalt congolais",
        explication: "Le cobalt stabilise la cathode des batteries lithium-ion modernes, garantissant sécurité et puissance pour des millions de véhicules électriques.",
        exemples: [
          "Kolwezi : capitale mondiale du cobalt et cité minière ultra-moderne.",
          "Ceinture de cuivre et cobalt s'étendant du Lualaba au Haut-Katanga.",
          "Batteries des bus électriques, drones et parcs de stockage photovoltaïque."
        ],
        questions: [
          {
            q: "Quelle part de la production mondiale de cobalt la RDC fournit-elle ?",
            choix: [
              "Plus de 70% de la production mondiale",
              "Moins de 1%",
              "Aucune production"
            ],
            bonne: 0,
            explication: "La RDC assure à elle seule plus des 70% de l'approvisionnement planétaire en cobalt."
          },
          {
            q: "Quelle ville de la RDC est réputée comme la capitale mondiale du cobalt ?",
            choix: [
              "Kolwezi (Lualaba)",
              "Moanda",
              "Gemena"
            ],
            bonne: 0,
            explication: "Kolwezi, au Lualaba, est le premier pôle minier de cobalt au monde."
          }
        ]
      }
    ]
  },

  "cuivre du katanga": {
    matiere: "Géologie & Richesses Minières de la RDC",
    titre: "Le Cuivre (Kolwezi - Lubumbashi - Likasi)",
    sujet: "Cuivre",
    categorie: "richesse",
    definition: "La RDC est le 1er producteur de cuivre d'Afrique et le 2ème producteur mondial, grâce à la célèbre ceinture cuprifère (Copperbelt) du Haut-Katanga et du Lualaba.",
    histoire: "Exploité traditionnellement depuis des siècles sous forme de croisettes de cuivre qui servaient de monnaie et de parure royale, le cuivre congolais est l'un des plus purs et des plus abondants du globe. Excellent conducteur d'électricité et de chaleur, il est indispensable aux câbles électriques, moteurs et réseaux de télécommunications.",
    fait1: "La RDC est le premier producteur de cuivre de toute l'Afrique.",
    fait2: "Le cuivre est le meilleur conducteur électrique industriel au monde.",
    fait3: "Historiquement, les Congolais fondaient des croisettes de cuivre dès le IXe siècle.",
    moral: "L'artisanat ancestral et la maîtrise technologique moderne font la fierté des métallurgistes congolais.",
    regles: [
      {
        titre: "Règle 1 : La Copperbelt du Katanga",
        explication: "La ceinture de cuivre relie Lubumbashi, Likasi et Kolwezi dans un bassin minier d'une richesse exceptionnelle.",
        exemples: [
          "Câbles et fils conducteurs transportant l'électricité dans toutes les maisons.",
          "Croisettes de cuivre traditionnelles utilisées pour les dots royales.",
          "Teneurs en cuivre exceptionnellement élevées par rapport aux mines des autres continents."
        ],
        questions: [
          {
            q: "Quel rang la RDC occupe-t-elle dans la production de cuivre en Afrique ?",
            choix: [
              "1er producteur d'Afrique",
              "Dernier producteur",
              "10ème producteur"
            ],
            bonne: 0,
            explication: "La RDC est le champion incontesté de la production de cuivre sur le continent africain."
          },
          {
            q: "Pour quelle propriété physique majeure le cuivre est-il mondialement recherché ?",
            choix: [
              "C'est un excellent conducteur d'électricité",
              "Il est transparent comme du verre",
              "Il flotte sur l'eau"
            ],
            bonne: 0,
            explication: "Le cuivre est indispensable pour conduire le courant électrique sans perte d'énergie."
          }
        ]
      }
    ]
  },

  "diamant de mbuji mayi": {
    matiere: "Géologie & Richesses Minières de la RDC",
    titre: "Le Diamant du Kasaï (Mbuji-Mayi - Tshikapa)",
    sujet: "Diamant",
    categorie: "richesse",
    definition: "Le bassin diamantifère du Kasaï (autour de Mbuji-Mayi et Tshikapa) est l'un des plus riches de la Terre, célèbre pour ses diamants industriels (boart) et ses gemmes de joaillerie étincelantes.",
    histoire: "Le diamant est le matériau naturel le plus dur connu dans tout l'univers : rien ne peut rayer un diamant, sauf un autre diamant. Découvert au Kasaï au début du XXe siècle, il a valu à la ville de Mbuji-Mayi le surnom poétique de 'Cité du diamant' et 'Cité de l'Espoir'. Il est utilisé pour scier les roches les plus dures, forer les puits de pétrole et façonner les bijoux précieux.",
    fait1: "Mbuji-Mayi : la capitale historique du diamant congolais.",
    fait2: "Le diamant est le minéral naturel le plus dur au monde (indice 10 sur l'échelle de Mohs).",
    fait3: "Formé il y a des millions d'années sous des chaleurs et pressions extrêmes dans le manteau terrestre.",
    moral: "L'intelligence et le travail persévérant façonnent le caractère d'un enfant comme le diamant le plus pur.",
    regles: [
      {
        titre: "Règle 1 : La nature physique du diamant",
        explication: "Le diamant est constitué de pur carbone cristallisé à des centaines de kilomètres sous terre avant d'être remonté par des cheminées volcaniques de kimberlite.",
        exemples: [
          "Diamant industriel : têtes de forage, scies de précision et lasers médicaux.",
          "Diamant de joaillerie : éclat incomparable qui réfracte la lumière en mille couleurs.",
          "La rivière Sankuru et la rivière Mbuji-Mayi aux sables alluvionnaires précieux."
        ],
        questions: [
          {
            q: "Quelle ville de la RDC est mondialement surnommée la Cité du Diamant ?",
            choix: [
              "Mbuji-Mayi (Kasaï Oriental)",
              "Bunia",
              "Kindu"
            ],
            bonne: 0,
            explication: "Mbuji-Mayi est la capitale historique du diamant au cœur du grand Kasaï."
          },
          {
            q: "Quel minéral naturel est le plus dur sur Terre selon l'échelle de Mohs ?",
            choix: [
              "Le diamant (dureté 10)",
              "Le calcaire",
              "L'argile molle"
            ],
            bonne: 0,
            explication: "Le diamant est le minéral le plus dur au monde : rien ne peut le rayer."
          }
        ]
      }
    ]
  },

  "barrage dinga": {
    matiere: "Énergie & Grandes Infrastructures de la RDC",
    titre: "Le Complexe Hydroélectrique d'Inga (Kongo Central)",
    sujet: "Barrage d'Inga",
    categorie: "richesse",
    definition: "Le site des chutes d'Inga sur le fleuve Congo possède le potentiel hydroélectrique le plus puissant au monde : jusqu'à 44 000 mégawatts (Grand Inga), de quoi éclairer le continent africain tout entier.",
    histoire: "À Inga, le fleuve Congo dévale 100 mètres de dénivelé sur une courte distance avec un débit torrentiel de plusieurs dizaines de milliers de mètres cubes d'eau par seconde. Les barrages d'Inga I (inauguré en 1972) et Inga II (inauguré en 1982) alimentent Kinshasa et la Copperbelt du Katanga via la plus longue ligne à haute tension continue du monde.",
    fait1: "Site hydroélectrique au plus grand potentiel énergétique de toute la Terre (44 000 MW).",
    fait2: "Alimente Kinshasa et la ligne Inga-Shaba reliant le Kongo Central au Katanga sur 1 700 km.",
    fait3: "Énergie 100% renouvelable et propre exploitant la force naturelle du fleuve Congo.",
    moral: "L'énergie de nos fleuves est la clé pour industrialiser nos écoles, nos hôpitaux et nos villes.",
    regles: [
      {
        titre: "Règle 1 : La puissance colossale d'Inga",
        explication: "Le débit puissant et inépuisable du fleuve Congo permet de produire de l'électricité sans aucune pollution atmosphérique.",
        exemples: [
          "Inga I (351 MW) et Inga II (1 424 MW).",
          "Le projet Grand Inga d'une capacité supérieure au barrage des Trois-Gorges.",
          "La ligne électrique haute tension continue Inga-Kolwezi de plus de 1 700 kilomètres."
        ],
        questions: [
          {
            q: "Sur quel fleuve légendaire se situe le barrage hydroélectrique d'Inga ?",
            choix: [
              "Sur le fleuve Congo",
              "Sur le fleuve Amazone",
              "Sur la Seine"
            ],
            bonne: 0,
            explication: "Les barrages d'Inga exploitent la puissance gigantesque du fleuve Congo."
          },
          {
            q: "Quel avantage écologique majeur procure l'énergie produite à Inga ?",
            choix: [
              "C'est une énergie propre, renouvelable et non polluante",
              "Elle produit des déchets radioactifs",
              "Elle assèche le fleuve"
            ],
            bonne: 0,
            explication: "L'hydroélectricité d'Inga est une énergie propre et renouvelable qui respecte le climat."
          }
        ]
      }
    ]
  }
};

export function trouverParcRichesse(sujet: string): Lecon | null {
  if (!sujet) return null;
  const cle = sujet.toLowerCase().trim();
  for (const titre in BIBLIOTHEQUE_PARCS_RICHESSES) {
    if (cle.includes(titre) || titre.includes(cle)) {
      return BIBLIOTHEQUE_PARCS_RICHESSES[titre];
    }
  }
  return null;
}
