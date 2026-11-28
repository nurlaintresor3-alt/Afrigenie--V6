export type SeriesId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';
export type Language = 'fr' | 'en';

export interface SeriesMeta {
  id: SeriesId;
  code: string;
  name: string;
  title: string;
  minAge: number;
  maxAge: number;
  ageLabel: string;
  ageLabelEn: string;
  oneSentenceRule: string;
  oneSentenceRuleEn: string;
  greeting: string;
  greetingEn: string;
  themeColor: string;
  badgeColor: string;
  iconName: string;
  targetTitle: string;
  targetTitleEn: string;
  spokenName: string;
}

export interface Player {
  id: string;
  name: string;
  age: number;
  points: number;
  cardsWon: number;
  superPowerUsed?: boolean;
  magicOwlUsed?: boolean;
}

// S1 Découverte Types
export interface S1Card {
  id: string;
  letter?: string;
  title: string;
  titleEn: string;
  syllables: string; // e.g. "O-KA-PI dis OKAPI"
  category: 'animal' | 'symbole' | 'couleur' | 'alphabet' | 'comptage' | 'environnement' | 'observation' | 'logique';
  categoryEn: string;
  colorName: 'Rouge' | 'Jaune' | 'Bleu' | 'Violet' | 'Vert' | 'Noir';
  colorNameEn: string;
  colorHex: string;
  objectCount?: number;
  displayedCount?: number;
  isDoublon?: boolean;
  isTrap?: boolean;
  trapNoteFr?: string;
  trapNoteEn?: string;
  environment: string; // e.g. "Dans la forêt du Congo !"
  environmentEn: string;
  cardDescriptionFr: string;
  cardDescriptionEn: string;
  story15s: string;
  story15sEn: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  options: string[];
  optionsEn: string[];
  hintFr: string;
  hintEn: string;
  doublonCode?: string; // matching pairs (Savane 1|1=2, Tambours 9|9=18, Uniforme 3|3=6)
}

// S2 Calculo Types
export type CalculoType = 'V' | 'W' | 'X' | 'U';

export interface S2Card {
  id: string;
  cardNumber?: number;
  letter?: string;
  type: CalculoType;
  typeName: string; // "Comparaison > <", "Soustraction -", "Groupes de 2/3", "Division Pastèque"
  typeNameEn: string;
  bilingualVocabulary: {
    fr: string;
    en: string;
  };
  promptFr: string;
  promptEn: string;
  expression: string;
  correctAnswer: number | string;
  options: (number | string)[];
  valA: number;
  valB: number;
  hintFr: string;
  hintEn: string;
}

// S3 Conjugueur Types
export interface MonthDayPair {
  monthCardNumber?: number;
  dayCardNumber?: number;
  monthFr: string;
  monthEn: string;
  dayFr: string;
  dayEn: string;
  verbFr: string; // Must be PRÉSENT (Month card verb)
  verbEn: string;
  monthExampleFr?: string;
  dayVerbFr?: string; // Day card verb (n° 45-56)
  dayVerbEn?: string;
  dayExampleFr?: string;
  subject: string;
  subjectEn: string;
  conjugationFr: string;
  conjugationEn: string;
  hintFr: string;
  hintEn: string;
}

// S4 Alfavaleur Types
export interface PerturbationCard {
  id: string;
  code: string; // e.g. "D|31"
  letter: string;
  expectedLetter?: string;
  number: number;
  numberEn: string;
  printedNumberEn?: string;
  isTrap?: boolean;
  goodValue: string;
  goodValueEn: string;
  cardSceneDescFr?: string;
  cardSceneDescEn?: string;
  perturbation: string; // The bad behavior / error
  perturbationEn: string;
  explanation: string;
  explanationEn: string;
  correction: string;
  correctionEn: string;
  hintFr: string;
  hintEn: string;
}

// S5 Legendo Types
export type HeroCategory = 'Nobel' | 'Président' | 'Révolutionnaire' | 'Entrepreneur' | 'Artiste' | 'Sportif';

export interface HeroCard {
  id: string;
  cardNumber?: number;
  name: string;
  country: string;
  countryEn: string;
  capital: string;
  capitalEn: string;
  flagEmoji: string;
  category: HeroCategory;
  categoryEn: string;
  categoryScore: number; // Nobel=5, Président=5, Révolutionnaire=4, Entrepreneur=3, Artiste=3, Sportif=2
  otherTitles?: string[];
  otherTitlesEn?: string[];
  period: 'avant 1900' | 'exactement 1900' | '1900-1960' | 'exactement 1960' | 'après 1960' | 'contemporain';
  periodEn: string;
  yearExact: number | string;
  isAlive: boolean;
  firstLetter: string;
  domain: string;
  domainEn: string;
  majorAchievement: string;
  majorAchievementEn: string;
  impactAfrica: string;
  impactAfricaEn: string;
  cardNumberEn: string;
  story20s: string;
  story20sEn: string;
  neighborCountries: string[];
  neighborCountriesEn: string[];
  sameLetterAfricans: string[];
  hintFr: string;
  hintEn: string;
  bilingualHeroExploitStory?: string;
}

export type MissionType = 'M1' | 'M2' | 'M3' | 'M4';

export interface MissionCard {
  id: string;
  type: MissionType;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  ageScope: string;
  ageScopeEn: string;
}
