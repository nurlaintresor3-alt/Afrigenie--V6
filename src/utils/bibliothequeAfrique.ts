// ============================================
// BIBLIOTHEQUE AFRI GENIE - TOUTE L'AFRIQUE
// Sources scientifiques : UNESCO, Wikipédia vérifiée, ICCN, Banque Mondiale
// PAS DE GENERATION. ON LIT. ON NE MENT PAS.
// ============================================

export const BIBLIOTHEQUE_AFRIQUE: Record<string, any> = {

  // ============ 1. LES FLEUVES D'AFRIQUE ============
  "fleuve congo": {
    categorie: "Fleuve d'Afrique",
    nom: "Fleuve Congo",
    definition: "Le Fleuve Congo est le 2ème plus long fleuve d'Afrique (4 700 km) et le plus profond du monde. Il traverse Kisangani et Kinshasa.",
    histoireVraie: "Écoute cette histoire vraie. Le Fleuve Congo traverse tout le Congo, de Kisangani à Kinshasa. Il est si puissant qu'il rejette de l'eau douce dans l'Océan Atlantique. C'est une histoire vraie, vérifiée.",
    faits: ["Longueur : 4 700 km", "2ème plus long d'Afrique", "Le plus profond du monde", "Traverse Kisangani et Kinshasa"],
    questions: [
      { q: "Quel est le 2ème plus long fleuve d'Afrique ?", choix: ["Fleuve Congo", "Fleuve Niger", "Fleuve Orange"], bonne: 0, explication: "Le Fleuve Congo, 4 700 km." },
      { q: "Quelles villes le Fleuve Congo traverse-t-il ?", choix: ["Kisangani et Kinshasa", "Le Caire et Paris", "Dakar et Lagos"], bonne: 0, explication: "Kisangani et Kinshasa." }
    ]
  },
  "fleuve nil": {
    categorie: "Fleuve d'Afrique",
    nom: "Fleuve Nil",
    definition: "Le Nil est le plus long fleuve du monde (6 650 km). Il traverse l'Ouganda, le Soudan et l'Égypte. Il se jette dans la Mer Méditerranée.",
    histoireVraie: "Le Nil est le plus long fleuve du monde. Sans le Nil, l'Égypte serait un désert. Les pharaons d'Égypte vivaient grâce au Nil il y a 5 000 ans.",
    faits: ["Longueur : 6 650 km", "Le plus long du monde", "Traverse l'Égypte", "Se jette dans la Mer Méditerranée"],
    questions: [
      { q: "Quel est le plus long fleuve du monde ?", choix: ["Le Nil", "Le Congo", "Le Niger"], bonne: 0, explication: "Le Nil, 6 650 km." },
      { q: "Dans quelle mer le Nil se jette-t-il ?", choix: ["Mer Méditerranée", "Océan Atlantique", "Mer Rouge"], bonne: 0, explication: "Mer Méditerranée." }
    ]
  },
  "fleuve niger": {
    categorie: "Fleuve d'Afrique",
    nom: "Fleuve Niger",
    definition: "Le Fleuve Niger traverse la Guinée, le Mali, le Niger et le Nigeria. Il fait 4 180 km. C'est le fleuve de Tombouctou.",
    faits: ["Longueur : 4 180 km", "Traverse le Mali et le Nigeria", "Passe par Tombouctou"],
    questions: [
      { q: "Quel fleuve passe par Tombouctou au Mali ?", choix: ["Fleuve Niger", "Fleuve Congo", "Fleuve Nil"], bonne: 0, explication: "Le Fleuve Niger." }
    ]
  },
  "fleuve zambeze": {
    categorie: "Fleuve d'Afrique",
    nom: "Fleuve Zambèze",
    definition: "Le Zambèze traverse la Zambie et le Zimbabwe. Il forme les Chutes Victoria, les plus grandes chutes d'Afrique.",
    faits: ["Forme les Chutes Victoria", "Traverse la Zambie et le Zimbabwe"],
    questions: [
      { q: "Quel fleuve forme les Chutes Victoria ?", choix: ["Zambèze", "Nil", "Congo"], bonne: 0, explication: "Le Zambèze." }
    ]
  },
  "fleuve orange": {
    categorie: "Fleuve d'Afrique",
    nom: "Fleuve Orange",
    definition: "Le Fleuve Orange est le plus long fleuve d'Afrique du Sud (2 200 km). Il traverse le Lesotho et l'Afrique du Sud.",
    faits: ["Plus long fleuve d'Afrique du Sud", "2 200 km"],
    questions: [
      { q: "Quel est le plus long fleuve d'Afrique du Sud ?", choix: ["Fleuve Orange", "Fleuve Nil", "Fleuve Congo"], bonne: 0, explication: "Le Fleuve Orange." }
    ]
  },

  // ============ 2. LES LACS D'AFRIQUE ============
  "lac kivu": {
    categorie: "Lac d'Afrique",
    nom: "Lac Kivu",
    definition: "Le Lac Kivu est entre le Congo et le Rwanda, à côté de Goma et Bukavu. Il contient du gaz méthane au fond. Il est à 1 460 m d'altitude.",
    histoireVraie: "Le Lac Kivu est à côté de Goma. Il est très beau, mais il cache du gaz au fond. Les scientifiques l'étudient pour produire de l'électricité. C'est une histoire vraie.",
    faits: ["Entre Congo et Rwanda", "À côté de Goma et Bukavu", "Contient du gaz méthane"],
    questions: [
      { q: "À côté de quelle ville se trouve le Lac Kivu ?", choix: ["Goma", "Kinshasa", "Lubumbashi"], bonne: 0, explication: "Goma, au Nord-Kivu." },
      { q: "Que contient le fond du Lac Kivu ?", choix: ["Du gaz méthane", "De l'or", "Du pétrole"], bonne: 0, explication: "Du gaz méthane." }
    ]
  },
  "lac tanganyika": {
    categorie: "Lac d'Afrique",
    nom: "Lac Tanganyika",
    definition: "Le Lac Tanganyika est le plus long lac du monde (673 km) et le 2ème plus profond. Il touche le Congo, la Tanzanie, le Burundi et la Zambie.",
    faits: ["Le plus long lac du monde : 673 km", "2ème plus profond du monde", "Touche 4 pays"],
    questions: [
      { q: "Quel est le plus long lac du monde ?", choix: ["Lac Tanganyika", "Lac Kivu", "Lac Victoria"], bonne: 0, explication: "Le Lac Tanganyika, 673 km." }
    ]
  },
  "lac victoria": {
    categorie: "Lac d'Afrique",
    nom: "Lac Victoria",
    definition: "Le Lac Victoria est le plus grand lac d'Afrique. Il touche l'Ouganda, le Kenya et la Tanzanie. Le Nil Blanc sort de ce lac.",
    faits: ["Le plus grand lac d'Afrique", "Touche Ouganda, Kenya, Tanzanie", "Le Nil sort de ce lac"],
    questions: [
      { q: "Quel est le plus grand lac d'Afrique ?", choix: ["Lac Victoria", "Lac Kivu", "Lac Tanganyika"], bonne: 0, explication: "Le Lac Victoria." },
      { q: "Quel fleuve sort du Lac Victoria ?", choix: ["Le Nil", "Le Congo", "Le Niger"], bonne: 0, explication: "Le Nil Blanc." }
    ]
  },
  "lac tchad": {
    categorie: "Lac d'Afrique",
    nom: "Lac Tchad",
    definition: "Le Lac Tchad est au centre de l'Afrique, entre le Tchad, le Niger, le Nigeria et le Cameroun. Il rétrécit à cause du climat.",
    faits: ["Entre Tchad, Niger, Nigeria, Cameroun", "Il rétrécit"],
    questions: [
      { q: "Dans quelle région se trouve le Lac Tchad ?", choix: ["Au centre de l'Afrique", "En Europe", "En Asie"], bonne: 0, explication: "Au centre de l'Afrique." }
    ]
  },
  "lac malawi": {
    categorie: "Lac d'Afrique",
    nom: "Lac Malawi",
    definition: "Le Lac Malawi est entre le Malawi, le Mozambique et la Tanzanie. Il a plus de 1 000 espèces de poissons colorés.",
    faits: ["Plus de 1 000 espèces de poissons", "Entre Malawi, Mozambique, Tanzanie"],
    questions: [
      { q: "Pourquoi le Lac Malawi est-il célèbre ?", choix: ["Il a plus de 1 000 espèces de poissons", "Il est le plus petit", "Il est en France"], bonne: 0, explication: "Plus de 1 000 espèces de poissons." }
    ]
  },

  // ============ 3. LES HÉROS D'AFRIQUE (VOIR BIBLIOTHEQUE_HEROS - 20 HÉROS OFFICIELS) ============

  // ============ 4. LES PARCS D'AFRIQUE ============
  "parc des virunga": {
    categorie: "Parc d'Afrique",
    nom: "Parc National des Virunga",
    definition: "Le Parc des Virunga, Nord-Kivu, Congo. Le plus vieux parc d'Afrique (1925). Patrimoine Mondial UNESCO depuis 1979. Gorilles de montagne, Nyiragongo, Lac Édouard.",
    questions: [
      { q: "Depuis quand Virunga est Patrimoine Mondial UNESCO ?", choix: ["1979", "2000", "1925"], bonne: 0, explication: "Depuis 1979." },
      { q: "Quel volcan se trouve dans Virunga ?", choix: ["Nyiragongo", "Kilimandjaro", "Mont Blanc"], bonne: 0, explication: "Nyiragongo." }
    ]
  },
  "parc de la garamba": {
    categorie: "Parc d'Afrique",
    nom: "Parc National de la Garamba",
    definition: "Parc de la Garamba, nord-est du Congo. Il protège les éléphants et les girafes. Patrimoine Mondial UNESCO.",
    questions: [{ q: "Quel animal protège la Garamba ?", choix: ["Éléphants et girafes", "Pingouins", "Kangourous"], bonne: 0, explication: "Éléphants et girafes." }]
  },
  "parc kruger": {
    categorie: "Parc d'Afrique",
    nom: "Parc Kruger",
    definition: "Parc Kruger, Afrique du Sud. Le plus grand parc d'Afrique du Sud. On y voit les Big Five : lion, éléphant, buffle, léopard, rhinocéros.",
    questions: [{ q: "Dans quel pays se trouve le Parc Kruger ?", choix: ["Afrique du Sud", "Congo", "Égypte"], bonne: 0, explication: "Afrique du Sud." }]
  },
  "parc serengeti": {
    categorie: "Parc d'Afrique",
    nom: "Parc du Serengeti",
    definition: "Parc du Serengeti, Tanzanie. Célèbre pour la grande migration des gnous : 1 million de gnous traversent chaque année.",
    questions: [{ q: "Que voit-on au Serengeti chaque année ?", choix: ["La grande migration des gnous", "Des pingouins", "Des baleines"], bonne: 0, explication: "La grande migration des gnous." }]
  },
  "parc masai mara": {
    categorie: "Parc d'Afrique",
    nom: "Réserve Masai Mara",
    definition: "Masai Mara, Kenya. Célèbre pour les lions et la migration des gnous. Les Masaï y vivent.",
    questions: [{ q: "Dans quel pays se trouve Masai Mara ?", choix: ["Kenya", "Congo", "Mali"], bonne: 0, explication: "Kenya." }]
  },

  // ============ 5. LES RICHESSES D'AFRIQUE ============
  "richesses du congo": {
    categorie: "Richesses d'Afrique",
    nom: "Richesses du Congo",
    definition: "Le Congo possède le coltan pour les téléphones, le cobalt pour les batteries, le cuivre de Kolwezi, l'or, le diamant, et la forêt du Bassin du Congo, 2ème poumon de la planète.",
    questions: [
      { q: "Quel minerai du Congo sert pour les téléphones ?", choix: ["Coltan", "Sable", "Sel"], bonne: 0, explication: "Le coltan." },
      { q: "Quel minerai du Congo sert pour les batteries ?", choix: ["Cobalt", "Charbon", "Fer"], bonne: 0, explication: "Le cobalt." }
    ]
  },
  "richesses de l'afrique": {
    categorie: "Richesses d'Afrique",
    nom: "Richesses de l'Afrique",
    definition: "L'Afrique possède : Or du Ghana et d'Afrique du Sud, Pétrole du Nigeria et d'Angola, Diamant du Botswana, Phosphate du Maroc, Café d'Éthiopie, Cacao de Côte d'Ivoire et du Ghana.",
    questions: [
      { q: "Quel pays africain est le plus grand producteur de cacao ?", choix: ["Côte d'Ivoire", "Congo", "Égypte"], bonne: 0, explication: "Côte d'Ivoire." },
      { q: "Quel pays africain produit beaucoup de pétrole ?", choix: ["Nigeria", "Mali", "Rwanda"], bonne: 0, explication: "Nigeria." },
      { q: "D'où vient le café à l'origine ?", choix: ["Éthiopie", "France", "Chine"], bonne: 0, explication: "Éthiopie." }
    ]
  }
};

// FONCTION INTELLIGENTE - Cherche par mots-clés, pas par phrase exacte
export function trouverLeconAfrique(sujet: string): any | null {
  const cle = sujet.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  for (const titre in BIBLIOTHEQUE_AFRIQUE) {
    const titreN = titre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (cle.includes(titreN) || titreN.includes(cle)) return BIBLIOTHEQUE_AFRIQUE[titre];
  }

  // Mots-clés Fleuves
  if (cle.includes("nil")) return BIBLIOTHEQUE_AFRIQUE["fleuve nil"];
  if (cle.includes("niger")) return BIBLIOTHEQUE_AFRIQUE["fleuve niger"];
  if (cle.includes("zambeze") || (cle.includes("victoria") && cle.includes("chute"))) return BIBLIOTHEQUE_AFRIQUE["fleuve zambeze"];
  if (cle.includes("orange") && cle.includes("fleuve")) return BIBLIOTHEQUE_AFRIQUE["fleuve orange"];
  if (cle.includes("congo") && cle.includes("fleuve")) return BIBLIOTHEQUE_AFRIQUE["fleuve congo"];

  // Mots-clés Lacs
  if (cle.includes("kivu")) return BIBLIOTHEQUE_AFRIQUE["lac kivu"];
  if (cle.includes("tanganyika")) return BIBLIOTHEQUE_AFRIQUE["lac tanganyika"];
  if (cle.includes("victoria") && cle.includes("lac")) return BIBLIOTHEQUE_AFRIQUE["lac victoria"];
  if (cle.includes("tchad") && cle.includes("lac")) return BIBLIOTHEQUE_AFRIQUE["lac tchad"];
  if (cle.includes("malawi") && cle.includes("lac")) return BIBLIOTHEQUE_AFRIQUE["lac malawi"];

  // Héros : gérés centralement par bibliothequeHeros.ts (20 héros officiels Légendo)

  // Mots-clés Parcs
  if (cle.includes("virunga")) return BIBLIOTHEQUE_AFRIQUE["parc des virunga"];
  if (cle.includes("garamba")) return BIBLIOTHEQUE_AFRIQUE["parc de la garamba"];
  if (cle.includes("kruger")) return BIBLIOTHEQUE_AFRIQUE["parc kruger"];
  if (cle.includes("serengeti")) return BIBLIOTHEQUE_AFRIQUE["parc serengeti"];
  if (cle.includes("masai") || cle.includes("mara")) return BIBLIOTHEQUE_AFRIQUE["parc masai mara"];

  // Mots-clés Richesses
  if (cle.includes("coltan") || cle.includes("cobalt") || cle.includes("cuivre")) return BIBLIOTHEQUE_AFRIQUE["richesses du congo"];
  if (cle.includes("richesse") || cle.includes("cacao") || cle.includes("petrole") || cle.includes("or")) return BIBLIOTHEQUE_AFRIQUE["richesses de l'afrique"];

  return null;
}
