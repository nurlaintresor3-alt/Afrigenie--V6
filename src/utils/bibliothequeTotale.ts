// ============================================
// BIBLIOTHEQUE TOTALE - AFRIGENIE
// MATIÈRE ÉCRITE EN DUR. PAS DE FETCH. PAS D'API. PAS DE GÉNÉRATION.
// Si ce n'est pas ici, Tonton dit "Je ne connais pas". Il n'invente RIEN.
// Architecture modulaire :
//   - Français / Maths dans ce fichier
//   - Héros Africains dans bibliothequeHeros.ts
//   - Histoire du Congo dans bibliothequeCongo.ts
//   - Parcs & Richesses dans bibliothequeParcsRichesses.ts
// ============================================

import { faireParlerTonton } from './audio';
import { BIBLIOTHEQUE_HEROS, trouverHeros } from './bibliothequeHeros';
import { BIBLIOTHEQUE_CONGO, HISTOIRE_CONGO, trouverHistoireCongo } from './bibliothequeCongo';
import { BIBLIOTHEQUE_PARCS_RICHESSES, PARCS_RICHESSES, trouverParcRichesse } from './bibliothequeParcsRichesses';
import { BIBLIOTHEQUE_AFRIQUE, trouverLeconAfrique } from './bibliothequeAfrique';
import { BIBLIOTHEQUE_AFRIQUE_COMPLETE, trouverLeconComplete, melangerQuestions } from './bibliothequeAfriqueComplete';
import { BIBLIOTHEQUE_CONJUGAISON, trouverConjugaison } from './bibliothequeConjugaison';

export { BIBLIOTHEQUE_HEROS, trouverHeros };
export { BIBLIOTHEQUE_CONGO, HISTOIRE_CONGO, trouverHistoireCongo };
export { BIBLIOTHEQUE_PARCS_RICHESSES, PARCS_RICHESSES, trouverParcRichesse };
export { BIBLIOTHEQUE_AFRIQUE, trouverLeconAfrique };
export { BIBLIOTHEQUE_AFRIQUE_COMPLETE, trouverLeconComplete, melangerQuestions };
export { BIBLIOTHEQUE_CONJUGAISON, trouverConjugaison };

export type Question = {
  q: string;
  choix: string[];
  bonne: number;
  explication: string;
};

export type Regle = {
  titre: string;
  explication: string;
  exemples?: string[];
  questions?: Question[];
};

export type Periode = {
  titre: string;
  explication: string;
};

export type Lecon = {
  matiere?: string;
  definition?: string;
  regles?: Regle[];
  periodes?: Periode[];
  questions?: Question[];
  nom?: string;
  lieu?: string;
  anneeUNESCO?: number;
  histoireVraie?: string;
  liste?: string[];
  explication?: string;
  histoire?: string;
  titre?: string;
  sujet?: string;
  categorie?: string;
  cat?: string;
  def?: string;
  q?: any[];
  faits?: string[];
  pays?: string;
  fait1?: string;
  fait2?: string;
  fait3?: string;
  moral?: string;
  strategie?: string;
  verbeExemple?: string;
  conjugaisonComplete?: Record<string, string[]>;
  questions10?: any[];
};

// ==========================================================
// 1. MODULE FRANÇAIS ET MATHÉMATIQUES (ÉCRIT EN DUR)
// ==========================================================
export const BIBLIOTHEQUE_FRANCAIS_MATHS: Record<string, Lecon> = {
  "accord du participe passé": {
    matiere: "Français - Grammaire",
    titre: "L'Accord du Participe Passé",
    sujet: "Accord du participe passé",
    definition: "Le participe passé, c'est un verbe qui a fini l'action (mangé, allé, parti). Il s'accorde selon l'auxiliaire utilisé : ÊTRE ou AVOIR.",
    regles: [
      {
        titre: "Avec ÊTRE : on accorde avec le SUJET",
        explication: "Avec ÊTRE, le participe passé prend le genre et le nombre du sujet. Ex : Elle est allée, Ils sont partis, Nous sommes venus.",
        exemples: [
          "Elle est allée à l'école à Goma.",
          "Ils sont partis au marché de Virunga.",
          "Nous sommes venus au Lac Kivu."
        ],
        questions: [
          { q: "Dans 'Elles sont parties à Goma', pourquoi 'parties' prend 'es' ?", choix: ["Parce que le sujet 'Elles' est féminin pluriel", "Parce que Goma est une ville", "Parce qu'on met toujours 'es' à la fin"], bonne: 0, explication: "Avec ÊTRE, on accorde avec le sujet. 'Elles' = féminin pluriel, donc 'es'." },
          { q: "Complète : 'Il est ___ à l'école.'", choix: ["Allé", "Allée", "Allés"], bonne: 0, explication: "'Il' = masculin singulier, donc 'Allé' sans 'e', sans 's'." },
          { q: "Complète : 'Elles sont ___ à l'école.'", choix: ["Allées", "Allé", "Allés"], bonne: 0, explication: "'Elles' = féminin pluriel, donc 'Allées' avec 'e' et 's'." },
          { q: "Complète : 'Nous sommes ___ au marché.'", choix: ["Allés", "Allé", "Allée"], bonne: 0, explication: "'Nous' ici = masculin pluriel, donc 'Allés'." },
          { q: "Complète : 'Elle est ___ à Kinshasa.'", choix: ["Allée", "Allé", "Allés"], bonne: 0, explication: "'Elle' = féminin singulier, donc 'Allée' avec 'e'." }
        ]
      },
      {
        titre: "Avec AVOIR : on accorde seulement si le COD est AVANT",
        explication: "Avec AVOIR, si le COD est après le verbe, on n'accorde PAS. Si le COD est avant le verbe, on accorde avec le COD. Ex : J'ai mangé une mangue. / La mangue que j'ai mangée.",
        exemples: [
          "J'ai mangé une mangue (COD après -> mangé).",
          "La mangue que j'ai mangée (COD avant -> mangée).",
          "Les lettres que j'ai écrites (COD avant -> écrites)."
        ],
        questions: [
          { q: "Complète : 'Les lettres que j'ai ___.'", choix: ["Écrites", "Écrit", "Écrire"], bonne: 0, explication: "Le COD 'les lettres' est placé avant le verbe, féminin pluriel, donc 'Écrites'." },
          { q: "Complète : 'J'ai ___ les lettres.'", choix: ["Écrit", "Écrites", "Écrite"], bonne: 0, explication: "Le COD 'les lettres' est placé APRÈS le verbe, donc pas d'accord : 'Écrit'." },
          { q: "Complète : 'La mangue que j'ai ___.'", choix: ["Mangée", "Mangé", "Mangés"], bonne: 0, explication: "Le COD 'la mangue' est avant, féminin singulier, donc 'Mangée'." },
          { q: "Dans 'Les bananes que j'ai mangées', pourquoi 'mangées' prend 'es' ?", choix: ["Parce que le COD 'les bananes' est avant et féminin pluriel", "Parce que banane est un fruit", "Parce qu'on met toujours 'es'"], bonne: 0, explication: "COD avant + féminin pluriel = accord." }
        ]
      },
      {
        titre: "PIÈGE : Verbes pronominaux - Ils se sont lavé les mains",
        explication: "Ils se sont lavé les mains : on n'accorde PAS car le COD 'les mains' est après le verbe. Si le COD est avant, on accorde : Ils se sont lavés.",
        exemples: [
          "Ils se sont lavé les mains.",
          "Elles se sont lavées.",
          "Ils se sont parlé."
        ],
        questions: [
          { q: "Complète : 'Ils se sont ___ les mains.'", choix: ["Lavé", "Lavés", "Lavées"], bonne: 0, explication: "Le COD 'les mains' est après, donc pas d'accord : 'Lavé'." },
          { q: "Complète : 'Elles se sont ___.'", choix: ["Lavées", "Lavé", "Laver"], bonne: 0, explication: "Pas de COD après, on accorde avec le sujet 'Elles' : 'Lavées'." }
        ]
      }
    ]
  },

  "aller": {
    matiere: "Français - Conjugaison",
    titre: "Le Verbe Aller au Présent de l'Indicatif",
    sujet: "Aller",
    definition: "Aller est un verbe du 3ème groupe, très irrégulier. Au présent : Je vais, Tu vas, Il va, Nous allons, Vous allez, Ils vont.",
    regles: [
      {
        titre: "Aller au présent",
        explication: "Je vais, Tu vas, Il va, Nous allons, Vous allez, Ils vont. Attention, on ne dit jamais 'je allais' au présent, on dit 'je vais'.",
        exemples: [
          "Je vais à Goma.",
          "Ils vont au marché de Virunga.",
          "Nous allons au Lac Kivu."
        ],
        questions: [
          { q: "Conjugue : 'Je ___ à Goma.'", choix: ["Vais", "Vas", "Va"], bonne: 0, explication: "Avec 'Je', on dit 'Je vais'." },
          { q: "Conjugue : 'Ils ___ au grand marché.'", choix: ["Vont", "Va", "Allons"], bonne: 0, explication: "Avec 'Ils', on dit 'Ils vont'." },
          { q: "Conjugue : 'Nous ___ à l'école le matin.'", choix: ["Allons", "Vais", "Va"], bonne: 0, explication: "Avec 'Nous', on dit 'Nous allons'." },
          { q: "Conjugue : 'Tu ___ réviser avec Tonton.'", choix: ["Vas", "Va", "Vais"], bonne: 0, explication: "Avec 'Tu', on écrit 'Tu vas' avec un s." }
        ]
      }
    ]
  },

  "etre et avoir": {
    matiere: "Français - Conjugaison",
    titre: "Les Auxiliaires Être et Avoir au Présent",
    sujet: "Être et Avoir",
    definition: "Être et Avoir sont les deux verbes auxiliaires fondamentaux en français. Ils servent à former tous les temps composés.",
    regles: [
      {
        titre: "Être et Avoir au présent de l'indicatif",
        explication: "ÊTRE : Je suis, Tu es, Il est, Nous sommes, Vous êtes, Ils sont. AVOIR : J'ai, Tu as, Il a, Nous avons, Vous avez, Ils ont.",
        exemples: [
          "Je suis un élève d'élite à Kinshasa.",
          "Nous avons nos cahiers bien soignés.",
          "Ils sont prêts pour l'interrogation."
        ],
        questions: [
          { q: "Conjugue : 'Nous ___ au bord du fleuve Congo.'", choix: ["Sommes", "Sont", "Avez"], bonne: 0, explication: "Avec 'Nous' pour le verbe être, on dit 'Nous sommes'." },
          { q: "Conjugue : 'Ils ___ de très bonnes notes.'", choix: ["Ont", "Sont", "Avons"], bonne: 0, explication: "Avec 'Ils' pour le verbe avoir, on écrit 'Ils ont'." },
          { q: "Conjugue : 'Tu ___ attentif en classe.'", choix: ["Es", "Est", "Ai"], bonne: 0, explication: "Avec 'Tu', le verbe être s'écrit 'Tu es'." }
        ]
      }
    ]
  },

  "multiplication": {
    matiere: "Mathématiques - Arithmétique",
    titre: "La Multiplication & les Tables de Calcul",
    sujet: "Multiplication",
    definition: "La multiplication est une addition répétée d'un même nombre. Par exemple : 4 × 3 = 4 + 4 + 4 = 12. Les nombres que l'on multiplie sont les facteurs et le résultat est le produit.",
    regles: [
      {
        titre: "Règle 1 : La commutativité (a × b = b × a)",
        explication: "Dans une multiplication, l'ordre des facteurs ne change pas le résultat : 7 × 8 = 8 × 7 = 56. Tout nombre multiplié par 0 donne 0. Tout nombre multiplié par 1 donne lui-même.",
        exemples: [
          "6 × 7 = 42 et 7 × 6 = 42.",
          "9 × 8 = 72.",
          "25 × 0 = 0 et 145 × 1 = 145."
        ],
        questions: [
          { q: "Combien font 7 × 8 ?", choix: ["56", "54", "64"], bonne: 0, explication: "7 × 8 = 56." },
          { q: "Que vaut 9 × 9 ?", choix: ["81", "72", "99"], bonne: 0, explication: "9 × 9 = 81." },
          { q: "Quel est le résultat de n'importe quel nombre multiplié par 0 ?", choix: ["0", "1", "Le nombre lui-même"], bonne: 0, explication: "Tout nombre multiplié par 0 est égal à 0." },
          { q: "Combien font 6 × 7 ?", choix: ["42", "48", "36"], bonne: 0, explication: "6 × 7 = 42." }
        ]
      }
    ]
  },

  "fractions": {
    matiere: "Mathématiques - Nombres & Opérations",
    titre: "Les Fractions Simples (Numérateur et Dénominateur)",
    sujet: "Fractions",
    definition: "Une fraction représente le partage d'une unité en parts égales. Le numérateur (en haut) indique le nombre de parts prises. Le dénominateur (en bas) indique le nombre total de parts égales.",
    regles: [
      {
        titre: "Règle 1 : Lire et comparer des fractions",
        explication: "Dans 3/4, le numérateur est 3 et le dénominateur est 4. Si deux fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur : 5/8 > 3/8.",
        exemples: [
          "1/2 représente la moitié.",
          "2/4 = 1/2 (fractions équivalentes).",
          "4/4 = 1 unité entière."
        ],
        questions: [
          { q: "Dans la fraction 3/5, comment appelle-t-on le nombre 3 ?", choix: ["Le numérateur", "Le dénominateur", "Le quotient"], bonne: 0, explication: "Le nombre situé en haut est le numérateur." },
          { q: "Quelle fraction est égale à 1/2 ?", choix: ["2/4", "1/4", "3/4"], bonne: 0, explication: "2/4 est équivalent à 1/2 car on multiplie haut et bas par 2." },
          { q: "Quelle est la plus grande fraction entre 5/7 et 3/7 ?", choix: ["5/7", "3/7", "Elles sont égales"], bonne: 0, explication: "À dénominateur égal, 5/7 est plus grand que 3/7." }
        ]
      }
    ]
  },

  "geometrie perimetre": {
    matiere: "Mathématiques - Géométrie",
    titre: "Le Périmètre des Figures Géométriques",
    sujet: "Périmètre",
    definition: "Le périmètre est la longueur du contour fermé d'une figure géométrique. Pour le trouver, on additionne les longueurs de tous ses côtés.",
    regles: [
      {
        titre: "Règle 1 : Formules usuelles de périmètre",
        explication: "Périmètre du carré : P = 4 × côté. Périmètre du rectangle : P = 2 × (Longueur + largeur).",
        exemples: [
          "Carré de côté 5 cm : P = 4 × 5 = 20 cm.",
          "Rectangle de L = 8 cm et l = 3 cm : P = 2 × (8 + 3) = 22 cm.",
          "Triangle équilatéral de côté 6 cm : P = 3 × 6 = 18 cm."
        ],
        questions: [
          { q: "Quel est le périmètre d'un carré de 6 cm de côté ?", choix: ["24 cm", "36 cm", "12 cm"], bonne: 0, explication: "P = 4 × 6 cm = 24 cm." },
          { q: "Quel est le périmètre d'un rectangle de longueur 10 m et de largeur 4 m ?", choix: ["28 m", "40 m", "14 m"], bonne: 0, explication: "P = 2 × (10 + 4) = 2 × 14 = 28 m." },
          { q: "Quelle formule donne le périmètre d'un carré de côté c ?", choix: ["P = 4 × c", "P = c × c", "P = 2 + c"], bonne: 0, explication: "Un carré a 4 côtés égaux, son périmètre est 4 × c." }
        ]
      }
    ]
  }
};

// ==========================================================
// 2. AGRÉGATION DE TOUTES LES BIBLIOTHÈQUES EN UNE SEULE
// ==========================================================
export const BIBLIOTHEQUE_TOTALE: Record<string, Lecon> = {
  ...BIBLIOTHEQUE_FRANCAIS_MATHS,
  ...BIBLIOTHEQUE_CONJUGAISON,
  ...BIBLIOTHEQUE_CONGO,
  ...BIBLIOTHEQUE_PARCS_RICHESSES,
  ...BIBLIOTHEQUE_AFRIQUE,
  ...BIBLIOTHEQUE_AFRIQUE_COMPLETE,
  ...BIBLIOTHEQUE_HEROS,
};

// ==========================================================
// 3. FONCTION DE RECHERCHE UNIFIÉE (PAS DE FETCH, PAS D'API)
// ==========================================================
export function trouverLecon(sujet: string): Lecon | null {
  if (!sujet) return null;
  const cle = sujet
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  // 1. Recherche par clé exacte ou inclusion
  for (const [titre, item] of Object.entries(BIBLIOTHEQUE_TOTALE)) {
    const titreNormalise = titre
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const nomItem = (item.sujet || item.titre || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (cle.includes(titreNormalise) || titreNormalise.includes(cle)) {
      return item;
    }
    if (nomItem && (cle.includes(nomItem) || nomItem.includes(cle))) {
      return item;
    }
  }

  // 2. Recherche des 20 héros officiels Légendo (v13)
  const trouveHero = trouverHeros(sujet);
  if (trouveHero) return trouveHero;

  if (cle.includes('independance') || cle.includes('30 juin')) return BIBLIOTHEQUE_CONGO['independance du congo'];
  if (cle.includes('royaume kongo') || cle.includes('mani kongo')) return BIBLIOTHEQUE_CONGO['royaume kongo'];
  if (cle.includes('luba') || cle.includes('kalala')) return BIBLIOTHEQUE_CONGO['empire luba'];
  if (cle.includes('kuba') || cle.includes('shamba')) return BIBLIOTHEQUE_CONGO['empire kuba'];
  if (cle.includes('fleuve') || cle.includes('congo river')) return BIBLIOTHEQUE_CONGO['fleuve congo'];
  if (cle.includes('ville') || cle.includes('kinshasa') || cle.includes('boma')) return BIBLIOTHEQUE_CONGO['villes du congo'];

  if (cle.includes('virunga') || cle.includes('nyiragongo') || cle.includes('gorille de montagne')) return BIBLIOTHEQUE_PARCS_RICHESSES['parc des virunga'];
  if (cle.includes('kahuzi') || cle.includes('biega') || cle.includes('grauer')) return BIBLIOTHEQUE_PARCS_RICHESSES['parc de kahuzi biega'];
  if (cle.includes('garamba') || cle.includes('girafe')) return BIBLIOTHEQUE_PARCS_RICHESSES['parc de la garamba'];
  if (cle.includes('salonga') || cle.includes('bonobo')) return BIBLIOTHEQUE_PARCS_RICHESSES['parc de la salonga'];
  if (cle.includes('okapi') || cle.includes('epulu') || cle.includes('ituri')) return BIBLIOTHEQUE_PARCS_RICHESSES['reserve de faune a okapis'];
  if (cle.includes('coltan') || cle.includes('tantale')) return BIBLIOTHEQUE_PARCS_RICHESSES['coltan et tantale'];
  if (cle.includes('cobalt')) return BIBLIOTHEQUE_PARCS_RICHESSES['cobalt et transition energetique'];
  if (cle.includes('cuivre') || cle.includes('copper')) return BIBLIOTHEQUE_PARCS_RICHESSES['cuivre du katanga'];
  if (cle.includes('diamant') || cle.includes('mbuji')) return BIBLIOTHEQUE_PARCS_RICHESSES['diamant de mbuji mayi'];
  if (cle.includes('richesse')) return BIBLIOTHEQUE_PARCS_RICHESSES['richesses du congo'];
  if (cle.includes('inga') || cle.includes('barrage')) return BIBLIOTHEQUE_PARCS_RICHESSES['barrage dinga'];

  if (cle.includes('participe') || cle.includes('passe')) return BIBLIOTHEQUE_FRANCAIS_MATHS['accord du participe passé'];
  if (cle.includes('aller') || cle.includes('vais')) return BIBLIOTHEQUE_FRANCAIS_MATHS['aller'];
  if (cle.includes('etre') || cle.includes('avoir')) return BIBLIOTHEQUE_FRANCAIS_MATHS['etre et avoir'];
  if (cle.includes('multipli') || cle.includes('table')) return BIBLIOTHEQUE_FRANCAIS_MATHS['multiplication'];
  if (cle.includes('fraction')) return BIBLIOTHEQUE_FRANCAIS_MATHS['fractions'];
  if (cle.includes('perimetre') || cle.includes('geometrie') || cle.includes('carre')) return BIBLIOTHEQUE_FRANCAIS_MATHS['geometrie perimetre'];

  const trouveConjugaison = trouverConjugaison(sujet);
  if (trouveConjugaison) return trouveConjugaison;

  const trouveAfrique = trouverLeconAfrique(sujet);
  if (trouveAfrique) return trouveAfrique;

  const trouveComplete = trouverLeconComplete(sujet);
  if (trouveComplete) return trouveComplete;

  return null;
}

// ============================================
// TYPES COMPATIBLES POUR TOUS LES COMPOSANTS
// ============================================
export type QuestionHistoireVraie = Question;

export interface HistoireVraie {
  titre: string;
  estVraie: boolean;
  sujet: string;
  categorie: 'heros' | 'animal' | 'objet' | 'congo' | 'parc' | 'richesse' | string;
  histoire: string;
  fait1: string;
  fait2: string;
  fait3: string;
  moral: string;
  questions: QuestionHistoireVraie[];
  date?: string;
  source?: string;
}

export interface CahierEleveBiblio {
  sujet: string;
  reponseEnfant: string;
  reponseCorrigee: string;
  date: string;
  source: string;
  blocsPedagogiques?: any;
}

export interface BibliothequeTotale {
  lecons: Record<string, CahierEleveBiblio>;
  histoires: Record<string, HistoireVraie>;
}

// Gestionnaire complet en mémoire (sans aucun fetch / sans API)
export function getBibliothequeTotale(): BibliothequeTotale {
  const lecons: Record<string, CahierEleveBiblio> = {};
  const histoires: Record<string, HistoireVraie> = {};

  for (const [cle, item] of Object.entries(BIBLIOTHEQUE_TOTALE)) {
    if (item.histoire || item.matiere?.toLowerCase().includes('histoire')) {
      histoires[cle] = {
        titre: item.titre || `Histoire Vraie : ${cle}`,
        estVraie: true,
        sujet: item.sujet || cle,
        categorie: (item.categorie as any) || 'congo',
        histoire: item.histoire || item.definition || '',
        fait1: item.fait1 || "Fait authentique vérifié.",
        fait2: item.fait2 || "Programme National RDC.",
        fait3: item.fait3 || "Histoire vraie du Congo.",
        moral: item.moral || "La vérité et l'effort mènent à la grandeur.",
        questions: item.regles?.[0]?.questions || [],
      };
    } else {
      lecons[cle] = {
        sujet: cle,
        reponseEnfant: item.definition || '',
        reponseCorrigee: item.regles?.[0]?.explication || item.definition || '',
        date: new Date().toISOString(),
        source: "Programme National RDC",
        blocsPedagogiques: item,
      };
    }
  }

  return { lecons, histoires };
}

export function sauvegarderDansBibliothequeTotale(
  type: 'lecons' | 'histoires',
  sujet: string,
  contenu: any
) {
  if (typeof window === 'undefined') return;
  try {
    const biblio = getBibliothequeTotale();
    const cle = sujet.toLowerCase().trim();
    biblio[type][cle] = contenu;
    localStorage.setItem('biblio_afrigenie_totale', JSON.stringify(biblio));
  } catch (err) {
    console.warn('Erreur sauvegarde bibliothequeTotale:', err);
  }
}

export function promptHistoireVraie(sujet: string, categorie: string): string {
  return `
Tu es Tonton Génie, conteur QI 180, pour un enfant de 6-12 ans au Congo.
Le joueur demande une histoire VRAIE sur : "${sujet}"
Catégorie : ${categorie}
Raconte une HISTOIRE VRAIE, pas inventée.
`;
}

// Demander une histoire vraie : LECTURE DIRECTE EN DUR (PAS DE FETCH, PAS D'API)
export function demanderHistoireVraie(
  sujet: string,
  categorie: string = 'heros',
  langue: 'fr' | 'en' = 'fr'
): Promise<HistoireVraie> {
  const isEn = langue === 'en';
  const trouve = trouverLecon(sujet);

  if (trouve) {
    const allQuestions: QuestionHistoireVraie[] = [];
    if (trouve.regles && trouve.regles.length > 0) {
      for (const r of trouve.regles) {
        if (r.questions) allQuestions.push(...r.questions);
      }
    }

    const histoire: HistoireVraie = {
      titre: trouve.titre || `Histoire Vraie : ${sujet}`,
      estVraie: true,
      sujet: trouve.sujet || sujet,
      categorie: (trouve.categorie as any) || categorie,
      histoire: trouve.histoire || trouve.definition || '',
      fait1: trouve.fait1 || trouve.regles?.[0]?.titre || "Fait authentique vérifié.",
      fait2: trouve.fait2 || trouve.regles?.[0]?.explication || "Programme National RDC.",
      fait3: trouve.fait3 || "Histoire vraie du Congo vérifiée par Tonton Génie.",
      moral: trouve.moral || "La vérité et le travail mènent à la grandeur.",
      questions: allQuestions,
    };

    const msg = isEn
      ? `Great ! I know this true story in my library. Listen closely !`
      : `Super ! Je connais déjà cette histoire vraie dans ma bibliothèque. Écoute bien !`;
    faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR');
    return Promise.resolve(histoire);
  }

  // Si non trouvé : "Je ne connais pas, je n'invente rien."
  const msgInconnu = isEn
    ? `I do not know this story in my library yet. I never invent ! Choose Lumumba, Mandela, Kimbangu, Virunga, Salonga, Coltan or Inga.`
    : `Je ne connais pas cette histoire dans ma bibliothèque et je n'invente rien. Choisis Lumumba, Mandela, Kimbangu, les Virunga, la Salonga, le Coltan ou Inga !`;
  faireParlerTonton(msgInconnu, isEn ? 'en-US' : 'fr-FR');

  const fallbackLumumba = BIBLIOTHEQUE_HEROS['patrice lumumba'];
  return Promise.resolve({
    titre: fallbackLumumba.titre || "Patrice Lumumba",
    estVraie: true,
    sujet: "Patrice Lumumba",
    categorie: "heros",
    histoire: fallbackLumumba.histoire || fallbackLumumba.definition || '',
    fait1: fallbackLumumba.fait1 || "Premier ministre le 30 juin 1960.",
    fait2: fallbackLumumba.fait2 || "Héros National de la RDC.",
    fait3: fallbackLumumba.fait3 || "A défendu l'unité et la liberté.",
    moral: fallbackLumumba.moral || "Le courage et la dignité mènent à la grandeur.",
    questions: fallbackLumumba.regles?.[0]?.questions || [],
  });
}
