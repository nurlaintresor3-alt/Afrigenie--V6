/**
 * MOTEUR OFFICIEL DE FÉLICITATIONS ET ENCOURAGEMENTS DE TONTON GÉNIE
 * Règles obligatoires :
 * - À CHAQUE bonne réponse, Tonton félicite immédiatement à voix haute avec sa voix d'homme
 *   + affiche le message + animation de joie (confettis, Tonton qui sourit, étoiles).
 * - Félicitations variées en Français + Anglais, pas toujours la même phrase.
 * - Si l'enfant se trompe, Tonton encourage avec bienveillance et donne un indice.
 * - En duel, Tonton félicite le gagnant ET encourage le perdant avec fair-play.
 */

import confetti from 'canvas-confetti';
import { playSuccessChime, faireParlerTonton } from './audio';
import { Language } from '../types';

export const BRAVOS_FR = [
  "Bravo ! Excellent ! Tu es un génie !",
  "Super ! Tu as réussi !",
  "Fantastique ! Tonton est très fier de toi !",
  "Wouah ! Quelle intelligence !",
  "Bravo ! Excellente réponse ! Tu es un vrai génie ! Maintenant, gagne le duel suivant !",
];

export const BRAVOS_EN = [
  "Well done! Excellent! You are a genius!",
  "Awesome! You did it!",
  "Fantastic! Tonton is very proud of you!",
  "Wow! So smart!",
  "Well done! Excellent answer! You are a real genius! Now, win the next duel!",
];

let bravoIndex = 0;

export function getNextBilingualBravo(lang: Language = 'fr'): string {
  const list = lang === 'en' ? BRAVOS_EN : BRAVOS_FR;
  const phrase = list[bravoIndex % list.length];
  bravoIndex = (bravoIndex + 1) % list.length;
  return phrase;
}

export function getBilingualEncouragement(hint?: string, lang: Language = 'fr'): string {
  const base =
    lang === 'en'
      ? "It's okay, try again, you can do it!"
      : "Ce n'est pas grave, essaie encore, tu vas y arriver !";
  if (hint) {
    return `${base} ${hint}`;
  }
  return base;
}

export function getDuelBilingualVerdict(
  winnerName: string,
  loserName?: string,
  lang: Language = 'fr'
): string {
  const bravo = getNextBilingualBravo(lang);
  if (lang === 'en') {
    if (loserName) {
      return `Well done ${winnerName}, and keep going ${loserName}, the next card is for you! ${bravo}`;
    }
    return `The winner of this card is ${winnerName}! ${bravo}`;
  }
  if (loserName) {
    return `Bravo ${winnerName}, et courage ${loserName}, la prochaine carte est pour toi ! ${bravo}`;
  }
  return `Le gagnant de cette carte est ${winnerName} ! ${bravo}`;
}

export function triggerJoyAnimation(onSmileTrigger?: () => void) {
  // 1. Tonton smiles with sparkles overlay
  onSmileTrigger?.();

  // 2. Play victory chime
  playSuccessChime();

  // 3. Multi-stage festive confetti (golden stars + colored bursts)
  try {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#fbbf24', '#ef4444', '#10b981', '#3b82f6'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f59e0b', '#ec4899', '#8b5cf6'],
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f59e0b', '#10b981', '#06b6d4'],
      });
    }, 200);
  } catch (e) {
    console.warn('Confetti error:', e);
  }
}

/**
 * Trigger immediate vocal congratulations, joyful animations, and UI message strictly in chosen language
 */
export function celebrateGoodAnswer(
  onTontonSpeechChange: (text: string) => void,
  onSmileTrigger: () => void,
  extraPrefix?: string,
  lang: Language = 'fr'
): string {
  const bravo = getNextBilingualBravo(lang);
  const fullMessage = extraPrefix ? `${extraPrefix} ${bravo}` : bravo;

  // Trigger animations
  triggerJoyAnimation(onSmileTrigger);

  // Update UI state
  onTontonSpeechChange(fullMessage);

  // Directly speak in the strict chosen language
  faireParlerTonton(fullMessage, lang === 'en' ? 'en-US' : 'fr-FR');

  return fullMessage;
}
