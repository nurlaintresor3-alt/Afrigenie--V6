import { Language } from '../types';

// Numbers dictionary: Always bilingual "Cinq, Five", "Dix, Ten", etc.
const NUMBER_WORDS_FR: { [n: number]: string } = {
  0: 'Zéro',
  1: 'Un',
  2: 'Deux',
  3: 'Trois',
  4: 'Quatre',
  5: 'Cinq',
  6: 'Six',
  7: 'Sept',
  8: 'Huit',
  9: 'Neuf',
  10: 'Dix',
  11: 'Onze',
  12: 'Douze',
  13: 'Treize',
  14: 'Quatorze',
  15: 'Quinze',
  16: 'Seize',
  17: 'Dix-sept',
  18: 'Dix-huit',
  19: 'Dix-neuf',
  20: 'Vingt',
  21: 'Vingt-et-un',
  24: 'Vingt-quatre',
  25: 'Vingt-cinq',
  27: 'Vingt-sept',
  28: 'Vingt-huit',
  30: 'Trente',
  31: 'Trente-et-un',
  32: 'Trente-deux',
};

const NUMBER_WORDS_EN: { [n: number]: string } = {
  0: 'Zero',
  1: 'One',
  2: 'Two',
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
  7: 'Seven',
  8: 'Eight',
  9: 'Nine',
  10: 'Ten',
  11: 'Eleven',
  12: 'Twelve',
  13: 'Thirteen',
  14: 'Fourteen',
  15: 'Fifteen',
  16: 'Sixteen',
  17: 'Seventeen',
  18: 'Eighteen',
  19: 'Nineteen',
  20: 'Twenty',
  21: 'Twenty-one',
  24: 'Twenty-four',
  25: 'Twenty-five',
  27: 'Twenty-seven',
  28: 'Twenty-eight',
  30: 'Thirty',
  31: 'Thirty-one',
  32: 'Thirty-two',
};

export function formatBilingualNumber(num: number): string {
  const fr = NUMBER_WORDS_FR[num] || String(num);
  const en = NUMBER_WORDS_EN[num] || String(num);
  return `${fr}, ${en}`;
}

// Days of the week: Always bilingual "Lundi, Monday"
export const BILINGUAL_DAYS: { [fr: string]: string } = {
  Lundi: 'Monday',
  Mardi: 'Tuesday',
  Mercredi: 'Wednesday',
  Jeudi: 'Thursday',
  Vendredi: 'Friday',
  Samedi: 'Saturday',
  Dimanche: 'Sunday',
};

export function formatBilingualDay(dayFr: string): string {
  const dayEn = BILINGUAL_DAYS[dayFr] || dayFr;
  return `${dayFr}, ${dayEn}`;
}

// Months of the year: Always bilingual "Janvier, January"
export const BILINGUAL_MONTHS: { [fr: string]: string } = {
  Janvier: 'January',
  Février: 'February',
  Mars: 'March',
  Avril: 'April',
  Mai: 'May',
  Juin: 'June',
  Juillet: 'July',
  Août: 'August',
  Septembre: 'September',
  Octobre: 'October',
  Novembre: 'November',
  Décembre: 'December',
};

export function formatBilingualMonth(monthFr: string): string {
  const monthEn = BILINGUAL_MONTHS[monthFr] || monthFr;
  return `${monthFr}, ${monthEn}`;
}

// Common objects: Always bilingual "Chien, Dog", "Pomme, Apple", etc.
export const BILINGUAL_OBJECTS: { [fr: string]: string } = {
  Chien: 'Dog',
  Pomme: 'Apple',
  Maison: 'House',
  Stylo: 'Pen',
  Livre: 'Book',
  Pastèque: 'Watermelon',
  Okapi: 'Okapi',
  Képi: 'Cap',
  'Tam-tam': 'Drum',
  Lion: 'Lion',
  Baobab: 'Baobab tree',
  Mangue: 'Mango',
  Zèbre: 'Zebra',
  Girafe: 'Giraffe',
  Éléphant: 'Elephant',
};

export function formatBilingualObject(fr: string, en?: string): string {
  const objEn = en || BILINGUAL_OBJECTS[fr] || fr;
  return `${fr}, ${objEn}`;
}

// Shuffle array using Fisher-Yates algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// UI Translations
export const UI_STRINGS = {
  fr: {
    appTitle: 'Afri Génie',
    appSubtitle: 'Jeu Éducatif Bilingue • Arbitre Tonton Génie',
    languageToggle: 'Langue / Language',
    askTonton: 'Demander à Tonton Génie',
    askTontonHint: 'Indice',
    askTontonAnswer: 'Réponse',
    readCard: 'Écouter toute la carte',
    speakToTonton: 'Parle à Tonton Génie',
    listening: "J'écoute...",
    tapToSpeak: 'Touche pour parler',
    tapToSend: 'Touche pour envoyer',
    soloMode: 'Solo vs Tonton',
    multiMode: 'Duel Multi (J1 vs J2)',
    ruleBook: 'Livret Officiel V6',
    restart: 'Recommencer',
    nextTurn: 'Tour Suivant',
    nextCard: 'Carte Suivante',
    score: 'Points',
    chrono: 'Chrono 1 Minute',
    startChrono: 'Démarrer Chrono',
    pause: 'Pause',
    cards: 'cartes',
    correctAnswerBravo:
      'Bravo ! Excellente réponse ! Tu es un vrai génie ! Maintenant, gagne le duel suivant ! Bravo ! Excellent answer ! You are a real genius ! Now, win the next duel !',
    winnerAnnouncement: 'Le gagnant du duel est',
    winnerEn: 'The winner is',
    playerTurn: 'C’est à',
    yourTurn: 'your turn',
    tellStory: 'Raconte Tonton (15 sec)',
    tellStory20s: 'Raconter l’histoire (20 sec)',
    spellWord: 'Épeler lettre par lettre',
  },
  en: {
    appTitle: 'Afri Genie',
    appSubtitle: 'Bilingual Educational Game • Referee Tonton Genie',
    languageToggle: 'Language / Langue',
    askTonton: 'Ask Tonton Genie',
    askTontonHint: 'Hint',
    askTontonAnswer: 'Answer',
    readCard: 'Listen to the whole card',
    speakToTonton: 'Speak to Tonton Genie',
    listening: 'Listening...',
    tapToSpeak: 'Tap to speak',
    tapToSend: 'Tap to send',
    soloMode: 'Solo vs Tonton',
    multiMode: 'Multiplayer Duel (P1 vs P2)',
    ruleBook: 'Official V6 Rulebook',
    restart: 'Restart Game',
    nextTurn: 'Next Turn',
    nextCard: 'Next Card',
    score: 'Points',
    chrono: '1 Minute Timer',
    startChrono: 'Start Timer',
    pause: 'Pause',
    cards: 'cards',
    correctAnswerBravo:
      'Bravo ! Excellente réponse ! Tu es un vrai génie ! Maintenant, gagne le duel suivant ! Bravo ! Excellent answer ! You are a real genius ! Now, win the next duel !',
    winnerAnnouncement: 'The winner of the duel is',
    winnerEn: 'The winner is',
    playerTurn: 'It is the turn of',
    yourTurn: 'your turn',
    tellStory: 'Tell me a story (15 sec)',
    tellStory20s: 'Tell the story (20 sec)',
    spellWord: 'Spell letter by letter',
  },
};
