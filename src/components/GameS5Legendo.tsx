import React, { useState, useEffect, useMemo } from 'react';
import { S5_HEROES, S5_MISSIONS } from '../data/seriesData';
import { HeroCard, Player, Language } from '../types';
import { ChronoTimer } from './ChronoTimer';
import { TontonAudioAssistBar } from './TontonAudioAssistBar';
import { Trophy, Swords, Sparkles, Siren, BookOpen, Check, ArrowRight, User, Users, CheckCircle2, RotateCcw, Volume2, Scale, Award, AlertTriangle, Loader2 } from 'lucide-react';
import { playSuccessChime, playDjembeBeat, playRefereeWhistle, playAlertSiren, faireParlerTonton, stopSpeaking } from '../utils/audio';
import { celebrateGoodAnswer, triggerJoyAnimation } from '../utils/congratulations';
import confetti from 'canvas-confetti';
import { HistoireVraieModal } from './HistoireVraieModal';
import { demanderHistoireVraie, HistoireVraie } from '../utils/bibliothequeTotale';
import { askTontonGenie } from '../utils/tontonClient';

interface GameS5Props {
  players: Player[];
  currentLanguage: Language;
  onScoreUpdate: (playerId: string, deltaPoints: number, wonCard?: boolean) => void;
  onTontonSpeechChange: (text: string) => void;
  onSmileTrigger: () => void;
  currentSpeechText?: string;
  onActiveCardChange?: (cardName: string) => void;
}

// Extraire les mots-clés riches (noms, pays, catégories, exploits) pour hero1 et hero2
function extraireMotsCles(hero1: HeroCard, hero2?: HeroCard): string[] {
  const mots = new Set<string>();

  const collecter = (h: HeroCard) => {
    // Nom et alias
    const rawNames = h.name
      .toLowerCase()
      .replace(/[^a-zà-ÿ0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3);
    rawNames.forEach((w) => mots.add(w));

    // Pays et capitale
    const pays = `${h.country} ${h.countryEn} ${h.capital}`
      .toLowerCase()
      .replace(/[^a-zà-ÿ0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3);
    pays.forEach((w) => mots.add(w));

    // Catégorie et domaine
    const categories = `${h.category} ${h.categoryEn} ${h.domain} ${h.domainEn}`
      .toLowerCase()
      .replace(/[^a-zà-ÿ0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3);
    categories.forEach((w) => mots.add(w));

    // Mots significatifs des exploits
    const stopWords = new Set([
      'les', 'des', 'une', 'qui', 'que', 'pour', 'dans', 'avec', 'par', 'sur', 'son', 'ses',
      'the', 'and', 'for', 'with', 'from', 'this', 'that', 'about', 'leur', 'leurs', 'aux',
    ]);
    const exploitWords = `${h.majorAchievement} ${h.majorAchievementEn} ${h.impactAfrica}`
      .toLowerCase()
      .replace(/[^a-zà-ÿ0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stopWords.has(w));
    exploitWords.forEach((w) => mots.add(w));
  };

  collecter(hero1);
  if (hero2) collecter(hero2);

  // Mots universels du combat héroïque en FR + EN
  [
    'courage', 'paix', 'peace', 'liberté', 'freedom', 'justice', 'indépendance', 'independence',
    'héros', 'hero', 'leader', 'victoire', 'victory', 'histoire', 'history', 'exploit',
    'président', 'president', 'nobel', 'afrique', 'africa', 'peuple', 'dignité', 'nation',
    'droits', 'rights', 'lutte', 'combat',
  ].forEach((k) => mots.add(k));

  return Array.from(mots);
}

function compterMotsCles(
  texte: string | null | undefined,
  motsCles: string[]
): { points: number; motsTrouves: string[] } {
  if (!texte) return { points: 0, motsTrouves: [] };
  const clean = texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const trouves: string[] = [];

  for (const mot of motsCles) {
    const cleanMot = mot.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (cleanMot.length >= 3 && clean.includes(cleanMot)) {
      if (!trouves.includes(mot)) {
        trouves.push(mot);
      }
    }
  }

  return { points: trouves.length, motsTrouves: trouves };
}

export const GameS5Legendo: React.FC<GameS5Props> = ({
  players,
  currentLanguage,
  onScoreUpdate,
  onTontonSpeechChange,
  onSmileTrigger,
  currentSpeechText,
  onActiveCardChange,
}) => {
  const [phase, setPhase] = useState<'flash' | 'constructeur' | 'resultat' | 'mission'>('flash');
  const [heroIndex1, setHeroIndex1] = useState(0);
  const [heroIndex2, setHeroIndex2] = useState(1);
  const [missionIndex, setMissionIndex] = useState(0);
  const [ideaJ1, setIdeaJ1] = useState('');
  const [ideaJ2, setIdeaJ2] = useState('');
  const [judgedWinner, setJudgedWinner] = useState<string | null>(null);
  const [judgmentExplanation, setJudgmentExplanation] = useState<string | null>(null);
  const [storyActive, setStoryActive] = useState(false);
  const [storyTimeLeft, setStoryTimeLeft] = useState(20);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);

  // ========================================================
  // RÈGLE : MODE 1 JOUEUR + MODE 2 JOUEURS - TONTON ÉCOUTE, CONFIRME, PUIS ARBITRE
  // ========================================================
  const [modeJeu, setModeJeu] = useState<'1-joueur' | '2-joueurs'>(
    players.length > 1 ? '2-joueurs' : '1-joueur'
  );
  const [reponses, setReponses] = useState<{ joueur1: string | null; joueur2: string | null }>({
    joueur1: null,
    joueur2: null,
  });
  const [joueurActuel, setJoueurActuel] = useState<1 | 2>(1);
  const [statutAudio, setStatutAudio] = useState<'pret' | 'ecoute-confirme' | 'en-attente-arbitrage' | 'arbitre'>('pret');
  const [messageConfirmation, setMessageConfirmation] = useState<string | null>(null);
  const [resultatsArbitrage, setResultatsArbitrage] = useState<{
    points1: number;
    points2: number;
    mots1: string[];
    mots2: string[];
    vainqueur: string | null;
    message: string;
  } | null>(null);
  const [histoireVraieActive, setHistoireVraieActive] = useState<HistoireVraie | null>(null);
  const [isHistoireModalOpen, setIsHistoireModalOpen] = useState(false);

  // Règles officielles Section 13 : Point de vaillance (1 fois/héros), Juge IA, Pénalité Alerte Afrigénie
  const [vaillanceUsedHeroes, setVaillanceUsedHeroes] = useState<Record<string, boolean>>({});
  const [vaillanceBonus, setVaillanceBonus] = useState<{ j1: number; j2: number }>({ j1: 0, j2: 0 });
  const [isJudgingAI, setIsJudgingAI] = useState(false);
  const [aiJudgeError, setAiJudgeError] = useState<string | null>(null);
  const [alertMisses, setAlertMisses] = useState<Record<string, number>>({});

  const hero1 = S5_HEROES[heroIndex1 % S5_HEROES.length];
  const hero2 = S5_HEROES[heroIndex2 % S5_HEROES.length];
  const mission = S5_MISSIONS[missionIndex % S5_MISSIONS.length];
  const isEn = currentLanguage === 'en';

  const p1 = players[0] || { id: 'j1', name: 'Joueur 1', age: 12, points: 0, cardsWon: 0 };
  const p2 = players[1] || { id: 'j2', name: 'Joueur 2', age: 14, points: 0, cardsWon: 0 };

  // Mots-clés calculés automatiquement pour la paire de héros
  const motsCles = useMemo(() => extraireMotsCles(hero1, hero2), [hero1, hero2]);

  const flashScore1 = hero1.categoryScore + vaillanceBonus.j1;
  const flashScore2 = hero2.categoryScore + vaillanceBonus.j2;

  const flashWinner =
    flashScore1 > flashScore2
      ? p1
      : flashScore2 > flashScore1
      ? p2
      : null;

  useEffect(() => {
    setHintStep(0);
    const welcome = isEn
      ? `Haha hello little genius! Welcome to Léjendo! The Game of Champions! Get your cards ready for Phase 1 FLASH!`
      : `Hahaha coucou petit génie ! Bienvenue dans Léjendo ! Jeu des Grands ! Prépare tes cartes pour la Phase 1 FLASH !`;
    onTontonSpeechChange(welcome);
  }, [isEn, onTontonSpeechChange]);

  useEffect(() => {
    onActiveCardChange?.(hero1.name);
  }, [hero1.name, onActiveCardChange]);

  useEffect(() => {
    let timer: number;
    if (storyActive && storyTimeLeft > 0) {
      timer = window.setInterval(() => {
        setStoryTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (storyTimeLeft === 0) {
      setStoryActive(false);
    }
    return () => clearInterval(timer);
  }, [storyActive, storyTimeLeft]);

  // Read whole card
  const handleReadWholeCard = () => {
    playDjembeBeat();
    const txt = isEn
      ? `Hero 1: ${hero1.name}, ${hero1.countryEn}. Category: ${hero1.categoryEn} (${hero1.categoryScore} points). Achievement: ${hero1.majorAchievementEn}. Hero 2: ${hero2.name}, ${hero2.countryEn}. Category: ${hero2.categoryEn} (${hero2.categoryScore} points).`
      : `Héros 1 : ${hero1.name}, ${hero1.country}. Catégorie : ${hero1.category} (${hero1.categoryScore} points). Exploit : ${hero1.majorAchievement}. Héros 2 : ${hero2.name}, ${hero2.country}. Catégorie : ${hero2.category} (${hero2.categoryScore} points).`;
    onTontonSpeechChange(txt);
    faireParlerTonton(txt, isEn ? 'en-US' : 'fr-FR');
  };

  // When clicking "Demander à Tonton Génie" in Legendo: Tonton tells the Hero Exploit Story!
  const handleAskHint = () => {
    setHintStep(1);
    setStoryActive(true);
    setStoryTimeLeft(25);
    playDjembeBeat();
    const heroStory = isEn
      ? hero1.story20sEn || `${hero1.name}: ${hero1.majorAchievementEn}`
      : hero1.story20s || `${hero1.name} : ${hero1.majorAchievement}`;
    onTontonSpeechChange(heroStory);
    faireParlerTonton(heroStory, isEn ? 'en-US' : 'fr-FR');
  };

  // 2nd click: Hero 2 Exploit Story
  const handleAskAnswer = () => {
    setHintStep(2);
    setStoryActive(true);
    setStoryTimeLeft(25);
    playDjembeBeat();
    const heroStory = isEn
      ? hero2.story20sEn || `${hero2.name}: ${hero2.majorAchievementEn}`
      : hero2.story20s || `${hero2.name} : ${hero2.majorAchievement}`;
    onTontonSpeechChange(heroStory);
    faireParlerTonton(heroStory, isEn ? 'en-US' : 'fr-FR');
  };

  // ========================================================
  // ARBITRAGE FINAL : L'arbitre compare les 2 à la fin
  // ========================================================
  const arbitrageFinal = (reponsesFinales: { joueur1: string | null; joueur2: string | null }) => {
    const res1 = compterMotsCles(reponsesFinales.joueur1, motsCles);
    const res2 = compterMotsCles(reponsesFinales.joueur2, motsCles);
    const points1 = res1.points;
    const points2 = res2.points;

    let msg = isEn
      ? `Results! ${p1.name} found ${points1} word${points1 > 1 ? 's' : ''}, ${p2.name} found ${points2} word${points2 > 1 ? 's' : ''}. `
      : `Résultats ! ${p1.name} a trouvé ${points1} mot${points1 > 1 ? 's' : ''}, ${p2.name} a trouvé ${points2} mot${points2 > 1 ? 's' : ''}. `;
    let winnerId: string | null = null;

    if (points1 > points2) {
      winnerId = p1.id;
      msg += isEn
        ? `${p1.name} wins this round! ${p2.name}, you did not lose, you learned, and you will win the next one!`
        : `${p1.name} gagne cette manche ! ${p2.name}, tu n'as pas perdu, tu as appris, tu vas gagner la prochaine !`;
      onScoreUpdate(p1.id, 2, true);
      triggerJoyAnimation(onSmileTrigger);
      confetti({ particleCount: 90, spread: 70 });
    } else if (points2 > points1) {
      winnerId = p2.id;
      msg += isEn
        ? `${p2.name} wins this round! ${p1.name}, great job too, you are a champion!`
        : `${p2.name} gagne cette manche ! ${p1.name}, bravo aussi, tu es un champion !`;
      onScoreUpdate(p2.id, 2, true);
      triggerJoyAnimation(onSmileTrigger);
      confetti({ particleCount: 90, spread: 70 });
    } else {
      winnerId = null;
      msg += isEn
        ? `Tie game! You are both champions!`
        : `Égalité ! Vous êtes tous les deux des champions !`;
      onScoreUpdate(p1.id, 1, false);
      onScoreUpdate(p2.id, 1, false);
      onSmileTrigger();
    }

    onTontonSpeechChange(msg);
    faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR');

    setStatutAudio('arbitre');
    setMessageConfirmation(null);
    setResultatsArbitrage({
      points1,
      points2,
      mots1: res1.motsTrouves,
      mots2: res2.motsTrouves,
      vainqueur: winnerId,
      message: msg,
    });
    setJudgedWinner(winnerId);
    setJudgmentExplanation(
      isEn
        ? winnerId === p1.id
          ? `${p1.name} convinced Tonton Genie with ${points1} keyword(s) (${res1.motsTrouves.join(', ')}).`
          : winnerId === p2.id
          ? `${p2.name} convinced Tonton Genie with ${points2} keyword(s) (${res2.motsTrouves.join(', ')}).`
          : `Perfect tie: ${points1} keyword(s) each!`
        : winnerId === p1.id
        ? `${p1.name} a convaincu Tonton Génie avec ${points1} mot(s)-clé(s) (${res1.motsTrouves.join(', ')}).`
        : winnerId === p2.id
        ? `${p2.name} a convaincu Tonton Génie avec ${points2} mot(s)-clé(s) (${res2.motsTrouves.join(', ')}).`
        : `Égalité parfaite : ${points1} mot(s)-clé(s) chacun !`
    );
    setPhase('constructeur');
  };

  // ========================================================
  // VALIDATION MODE 1 JOUEUR : Validation immédiate
  // ========================================================
  const validerReponseEnfant1Joueur = (texteEnfant: string, prenomEnfant: string) => {
    const res = compterMotsCles(texteEnfant, motsCles);
    const points = res.points;
    setReponses({ joueur1: texteEnfant, joueur2: null });
    setIdeaJ1(texteEnfant);

    let msg = '';
    if (points > 0) {
      msg = isEn
        ? `Great job ${prenomEnfant}! You found ${points} keyword${points > 1 ? 's' : ''} (${res.motsTrouves.slice(0, 4).join(', ')}) for ${hero1.name}! That is an awesome argument!`
        : `Bravo ${prenomEnfant} ! Tu as trouvé ${points} mot${points > 1 ? 's' : ''}-clé${points > 1 ? 's' : ''} (${res.motsTrouves.slice(0, 4).join(', ')}) pour ${hero1.name} ! C'est un argument formidable !`;
      onScoreUpdate(p1.id, Math.max(2, points), true);
      triggerJoyAnimation(onSmileTrigger);
      confetti({ particleCount: 80, spread: 60 });
    } else {
      msg = isEn
        ? `Thank you ${prenomEnfant}! I received your argument: "${texteEnfant}". You did not lose, you learned! To earn more points, mention the country (${hero1.countryEn}) or their achievement!`
        : `Merci ${prenomEnfant} ! J'ai bien reçu ton argument : « ${texteEnfant} ». Tu n'as pas perdu, tu as appris ! Pour gagner plus de points, cite le pays (${hero1.country}) ou son exploit !`;
      onScoreUpdate(p1.id, 1, false);
      onSmileTrigger();
    }

    onTontonSpeechChange(msg);
    faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR');

    setStatutAudio('arbitre');
    setMessageConfirmation(null);
    setResultatsArbitrage({
      points1: points,
      points2: 0,
      mots1: res.motsTrouves,
      mots2: [],
      vainqueur: points > 0 ? p1.id : null,
      message: msg,
    });
    setJudgedWinner(points > 0 ? p1.id : null);
    setJudgmentExplanation(
      isEn
        ? points > 0
          ? `${prenomEnfant} found ${points} keyword(s): ${res.motsTrouves.join(', ')}.`
          : `Good effort from ${prenomEnfant}. Next time, mention the country or achievement!`
        : points > 0
        ? `${prenomEnfant} a trouvé ${points} mot(s)-clé(s) : ${res.motsTrouves.join(', ')}.`
        : `Bel effort de ${prenomEnfant}. Prochaine fois, cite son pays ou son exploit !`
    );
    setPhase('constructeur');
  };

  // ========================================================
  // QUAND UN ENFANT FINIT DE PARLER (MICRO OU TEXTE)
  // ========================================================
  const quandEnfantAParle = (texteEnfant: string, prenomEnfant: string) => {
    if (!texteEnfant || !texteEnfant.trim()) return;

    // Détection de demande d'histoire ou d'aide
    const clean = texteEnfant.toLowerCase();
    if (
      clean.includes('raconte') ||
      clean.includes('histoire') ||
      clean.includes('story') ||
      clean.includes('exploit') ||
      clean.includes('aide') ||
      clean.includes('help')
    ) {
      handleAskHint();
      return;
    }

    // --- MODE 1 JOUEUR : Validation immédiate ---
    if (modeJeu === '1-joueur') {
      return validerReponseEnfant1Joueur(texteEnfant, prenomEnfant);
    }

    // --- MODE 2 JOUEURS : On écoute, on confirme, on attend l'autre ---
    if (joueurActuel === 1) {
      // 1. On garde la réponse, sans donner le score
      setReponses((prev) => ({ ...prev, joueur1: texteEnfant }));
      setIdeaJ1(texteEnfant);

      // 2. Tonton CONFIRME qu'il a écouté - C'EST LE PLUS IMPORTANT
      const msg = isEn
        ? `Thank you ${prenomEnfant}! I heard your answer and saved it safely. Now it is ${p2.name}'s turn, I am listening!`
        : `Merci ${prenomEnfant} ! J'ai bien entendu ta réponse, je la garde bien. Maintenant c'est au tour de ${p2.name}, je t'écoute !`;
      onTontonSpeechChange(msg);
      faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR');

      // 3. On passe au joueur 2
      const confirmLabel = isEn
        ? `✅ I heard ${prenomEnfant} - Answer saved`
        : `✅ J'ai entendu ${prenomEnfant} - Réponse gardée`;
      setJoueurActuel(2);
      setStatutAudio('ecoute-confirme');
      setMessageConfirmation(confirmLabel);
      setPhase('constructeur');
      return { statut: 'ecoute-confirme', message: confirmLabel };
    }

    if (joueurActuel === 2) {
      setIdeaJ2(texteEnfant);
      setReponses((prev) => {
        const nouvellesReponses = { ...prev, joueur2: texteEnfant };

        // 4. Les 2 ont parlé, on fait l'arbitrage
        setTimeout(() => arbitrageFinal(nouvellesReponses), 800);
        return nouvellesReponses;
      });

      const msg = isEn
        ? `Thank you ${prenomEnfant}! I listened to both champions. Now I will give the results!`
        : `Merci ${prenomEnfant} ! J'ai écouté les deux champions. Maintenant je donne les résultats !`;
      onTontonSpeechChange(msg);
      faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR');

      setStatutAudio('en-attente-arbitrage');
      setMessageConfirmation(
        isEn
          ? '⏳ I listened to both champions - Judging in progress...'
          : "⏳ J'ai écouté les deux champions - Arbitrage en cours..."
      );
      setPhase('constructeur');
      return { statut: 'en-attente-arbitrage' };
    }
  };

  const handleAwardVaillance = (playerSlot: 1 | 2, hero: HeroCard) => {
    if (!hero.otherTitles || hero.otherTitles.length === 0 || vaillanceUsedHeroes[hero.id]) return;
    const targetPlayer = playerSlot === 1 ? p1 : p2;
    setVaillanceUsedHeroes((prev) => ({ ...prev, [hero.id]: true }));
    setVaillanceBonus((prev) => ({
      ...prev,
      [playerSlot === 1 ? 'j1' : 'j2']: prev[playerSlot === 1 ? 'j1' : 'j2'] + 1,
    }));
    onScoreUpdate(targetPlayer.id, 1, false);
    playSuccessChime();
    onSmileTrigger();
    const titlesText = isEn
      ? `${hero.categoryEn} + ${(hero.otherTitlesEn && hero.otherTitlesEn.length > 0 ? hero.otherTitlesEn : hero.otherTitles).join(', ')}`
      : `${hero.category} + ${hero.otherTitles.join(', ')}`;
    const ann = isEn
      ? `Bravery Point (+1)! ${targetPlayer.name} identified multiple titles for ${hero.name} (${titlesText}). Flash rises to ${hero.categoryScore + 1}!`
      : `Point de vaillance (+1) ! ${targetPlayer.name} a cité plusieurs titres justes pour ${hero.name} (${titlesText}). Son Flash passe de ${hero.categoryScore} à ${hero.categoryScore + 1} !`;
    onTontonSpeechChange(ann);
    faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
  };

  const handleResolveFlash = () => {
    playDjembeBeat();
    if (flashWinner) {
      playSuccessChime();
      onSmileTrigger();
      const winHero = flashWinner.id === p1.id ? hero1 : hero2;
      const winScore = flashWinner.id === p1.id ? flashScore1 : flashScore2;
      const ann = isEn
        ? `PHASE 1 FLASH: ${flashWinner.name} leads with ${winHero.name} (${winScore} points)! Moving to Phase 2 Constructeur!`
        : `PHASE 1 FLASH : ${flashWinner.name} mène avec ${winHero.name} (${winScore} points) ! Passons à la Phase 2 Constructeur !`;
      onTontonSpeechChange(ann);
      faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
    } else {
      const ann = isEn
        ? `PHASE 1 FLASH: Perfect tie (${flashScore1} vs ${flashScore2})! The Phase 2 Constructeur debate will decide!`
        : `PHASE 1 FLASH : Égalité parfaite (${flashScore1} vs ${flashScore2}) ! Le débat de la Phase 2 Constructeur va départager !`;
      onTontonSpeechChange(ann);
      faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
    }
    setPhase('constructeur');
  };

  const handleJudgeConstructeurManual = (chosenPlayerId: string | 'discard') => {
    if (chosenPlayerId === 'discard') {
      playRefereeWhistle();
      const ann = isEn
        ? `Nobody succeeded, the card goes to the discard pile!`
        : `Personne n'a réussi, la carte doit entrer dans la défausse !`;
      onTontonSpeechChange(ann);
      faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
      setJudgedWinner('discard');
      setJudgmentExplanation(
        isEn
          ? 'No argument convinced the official referee. The heroes are sent to the discard pile.'
          : "Aucun argument n'a convaincu l'arbitre officiel. Les héros sont envoyés en défausse."
      );
      return;
    }

    const winnerPlayer = chosenPlayerId === p1.id ? p1 : p2;
    const loserPlayer = chosenPlayerId === p1.id ? p2 : p1;
    const winningHero = chosenPlayerId === p1.id ? hero1 : hero2;
    const opponentHero = chosenPlayerId === p1.id ? hero2 : hero1;

    setJudgedWinner(winnerPlayer.id);
    const explanation = isEn
      ? `${winnerPlayer.name}'s argument is stronger because it highlights the exceptional courage of ${winningHero.name} against ${opponentHero.name}!`
      : `L'argument de ${winnerPlayer.name} est plus valable parce qu'il met en valeur le courage exceptionnel de ${winningHero.name} face à ${opponentHero.name} !`;
    setJudgmentExplanation(explanation);

    triggerJoyAnimation(onSmileTrigger);
    onScoreUpdate(winnerPlayer.id, 2, false);

    const announcement = isEn
      ? `Great job ${winnerPlayer.name}! That is the right answer! And keep going ${loserPlayer.name}, you did not lose, you learned!`
      : `Bravo ${winnerPlayer.name} ! C'est la bonne réponse ! Et courage ${loserPlayer.name}, tu n'as pas perdu, tu as appris !`;
    onTontonSpeechChange(announcement);
    faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
  };

  const handleAskAIJudgeConstructeur = async () => {
    const arg1 = (reponses.joueur1 || ideaJ1).trim();
    const arg2 = (reponses.joueur2 || ideaJ2).trim();
    if (!arg1 && (modeJeu === '1-joueur' || !arg2)) return;

    setIsJudgingAI(true);
    setAiJudgeError(null);
    playDjembeBeat();

    const judgePrompt = isEn
      ? modeJeu === '2-joueurs'
        ? `ROLE: LÉGENDO JUDGE (Chapter 7). Compare both Constructeur arguments:
- Player 1 (${p1.name}) defends Card #${hero1.cardNumber || '?'} ${hero1.name} (${hero1.countryEn || hero1.country}, ${hero1.categoryEn || hero1.category} ${hero1.categoryScore} pts, ${hero1.yearExact}) with: "${arg1 || '(no argument)'}"
- Player 2 (${p2.name}) defends Card #${hero2.cardNumber || '?'} ${hero2.name} (${hero2.countryEn || hero2.country}, ${hero2.categoryEn || hero2.category} ${hero2.categoryScore} pts, ${hero2.yearExact}) with: "${arg2 || '(no argument)'}"
Official criteria: Accuracy, True Difference, Nuance, Clarity. State clearly which player earns the +2 points (or if neither wins +2) and explain why in 2-3 short sentences.`
        : `ROLE: LÉGENDO JUDGE (Chapter 7). Child ${p1.name} defends Card #${hero1.cardNumber || '?'} ${hero1.name} against Card #${hero2.cardNumber || '?'} ${hero2.name} with: "${arg1}".
Evaluate Accuracy, True Difference, Nuance, and Clarity, say whether they earn the +2 Constructeur points, and encourage them in 2-3 short sentences.`
      : modeJeu === '2-joueurs'
      ? `RÔLE : JUGE DE LÉGENDO (Chapitre 7). Compare les deux arguments en Constructeur :
- Joueur 1 (${p1.name}) défend Carte n°${hero1.cardNumber || '?'} ${hero1.name} (${hero1.country}, ${hero1.category} ${hero1.categoryScore} pts, ${hero1.yearExact}) : "${arg1 || '(aucun argument)'}"
- Joueur 2 (${p2.name}) défend Carte n°${hero2.cardNumber || '?'} ${hero2.name} (${hero2.country}, ${hero2.category} ${hero2.categoryScore} pts, ${hero2.yearExact}) : "${arg2 || '(aucun argument)'}"
Critères officiels : Exactitude, Vraie différence, Nuance, Clarté. Indique clairement quel joueur mérite les +2 points (ou si personne ne gagne les +2 points) et explique pourquoi en 2-3 phrases courtes.`
      : `RÔLE : JUGE DE LÉGENDO (Chapitre 7). L'enfant ${p1.name} défend Carte n°${hero1.cardNumber || '?'} ${hero1.name} face à Carte n°${hero2.cardNumber || '?'} ${hero2.name} avec l'argument : "${arg1}".
Évalue selon Exactitude, Vraie différence, Nuance et Clarté, dis s'il mérite les +2 points du Constructeur et encourage-le en 2-3 phrases courtes.`;

    try {
      const reply = await askTontonGenie({
        message: judgePrompt,
        context: {
          playerName: p1.name,
          age: p1.age,
          collection: 'S5 Légendo',
          language: currentLanguage,
          cardName: `${hero1.name} vs ${hero2.name}`,
        },
        mode: 'chat',
      });

      setJudgmentExplanation(reply);
      onTontonSpeechChange(reply);
      faireParlerTonton(reply, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
      onSmileTrigger();
    } catch (err: any) {
      setAiJudgeError(
        err?.message ||
          (isEn
            ? 'Unable to reach Tonton Genie AI Judge.'
            : 'Impossible de joindre le Juge IA Tonton Génie.')
      );
    } finally {
      setIsJudgingAI(false);
    }
  };

  const handleAlertMissed = (player: Player) => {
    const prevCount = alertMisses[player.id] || 0;
    const nextCount = prevCount + 1;
    setAlertMisses((prev) => ({ ...prev, [player.id]: nextCount }));
    playAlertSiren();

    if (nextCount === 1) {
      onScoreUpdate(player.id, -1, false);
      const ann = isEn
        ? `Alerte Afrigénie missed! First warning for ${player.name}: -1 point! Next time he is out of the round.`
        : `Oubli d'Alerte Afrigénie ! 1er oubli pour ${player.name} : -1 point ! Au 2e oubli, il sera retiré du jeu.`;
      onTontonSpeechChange(ann);
      faireParlerTonton(ann, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
    } else {
      const ann = isEn
        ? `Second Alerte Afrigénie miss for ${player.name}: removed from this game per official rule!`
        : `2e oubli d'Alerte Afrigénie pour ${player.name} : retiré du jeu selon la règle officielle !`;
      onTontonSpeechChange(ann);
      faireParlerTonton(ann, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
    }
  };

  // Quand le joueur demande une histoire vraie sur un héros
  async function quandJoueurDemandeHistoire(sujet: string, categorie = 'heros') {
    playDjembeBeat();
    setStoryActive(true);
    setStoryTimeLeft(25);
    try {
      const histoire = await demanderHistoireVraie(sujet, categorie, currentLanguage);
      setHistoireVraieActive(histoire);
      setIsHistoireModalOpen(true);
    } catch (e) {
      console.warn('Erreur demande histoire vraie S5:', e);
    }
  }

  const handleTellHeroStory = (hero: HeroCard) => {
    quandJoueurDemandeHistoire(hero.name, 'heros');
  };

  const handleTriggerAlertMission = () => {
    setPhase('mission');
    playAlertSiren();
    const ann = isEn
      ? `Hands on your heads! Everybody together: ALERT AFRI GENIE! Mission ${mission.type}!`
      : `Mains sur la tête ! Tous en chœur : ALERTE AFRI GÉNIE ! Mission ${mission.type} !`;
    onTontonSpeechChange(ann);
    faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
  };

  const handleResolveMission = (awardedPlayerId: string) => {
    const winnerPlayer = awardedPlayerId === p1.id ? p1 : p2;
    celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
    onScoreUpdate(winnerPlayer.id, 2, true);
    setPhase('resultat');
  };

  const handleFinishRound = () => {
    const constructeur1 = judgedWinner === p1.id ? 2 : 0;
    const constructeur2 = judgedWinner === p2.id ? 2 : 0;
    const total1 = flashScore1 + constructeur1;
    const total2 = modeJeu === '2-joueurs' ? flashScore2 + constructeur2 : 0;

    let overallWinner = p1;
    let tiebreakUsed = false;

    if (modeJeu === '2-joueurs') {
      if (total2 > total1) {
        overallWinner = p2;
      } else if (total1 === total2) {
        tiebreakUsed = true;
        const num1 = hero1.cardNumber || 0;
        const num2 = hero2.cardNumber || 0;
        overallWinner = num2 > num1 ? p2 : p1;
      }
    }

    onScoreUpdate(overallWinner.id, 1, true);
    playDjembeBeat();
    const ann = isEn
      ? tiebreakUsed
        ? `PHASE 3 RESULT: Tie ${total1}-${total2}! Official tiebreak by card number (#${hero1.cardNumber} vs #${hero2.cardNumber}): ${overallWinner.name} wins the duel and the card!`
        : `PHASE 3 RESULT: ${overallWinner.name} wins the round (${total1} vs ${total2}) and captures the card!`
      : tiebreakUsed
      ? `PHASE 3 RÉSULTAT : Égalité ${total1}-${total2} ! Départage officiel par numéro de carte (N°${hero1.cardNumber} vs N°${hero2.cardNumber}) : ${overallWinner.name} remporte le duel et la carte !`
      : `PHASE 3 RÉSULTAT : ${overallWinner.name} remporte la manche (${total1} vs ${total2}) et capture la carte !`;
    onTontonSpeechChange(ann);
    faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');

    setHeroIndex1((prev) => prev + 2);
    setHeroIndex2((prev) => prev + 2);
    setMissionIndex((prev) => prev + 1);
    setVaillanceBonus({ j1: 0, j2: 0 });
    setJudgedWinner(null);
    setJudgmentExplanation(null);
    setAiJudgeError(null);
    setIdeaJ1('');
    setIdeaJ2('');
    setReponses({ joueur1: null, joueur2: null });
    setJoueurActuel(1);
    setStatutAudio('pret');
    setMessageConfirmation(null);
    setResultatsArbitrage(null);
    setHintStep(0);
    setPhase('flash');
    playRefereeWhistle();
  };

  const handleResetDebate = () => {
    stopSpeaking();
    setReponses({ joueur1: null, joueur2: null });
    setIdeaJ1('');
    setIdeaJ2('');
    setJoueurActuel(1);
    setStatutAudio('pret');
    setMessageConfirmation(null);
    setResultatsArbitrage(null);
    setJudgedWinner(null);
    setJudgmentExplanation(null);
    const ann = isEn
      ? `Round reset! ${p1.name}, I am listening to your argument!`
      : `Manche réinitialisée ! ${p1.name}, j'écoute ton argument !`;
    onTontonSpeechChange(ann);
    faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
  };

  const handleProclaimGDH = () => {
    const topPlayer = players.reduce((prev, curr) => (curr.cardsWon > prev.cardsWon ? curr : prev), players[0]);
    playRefereeWhistle();
    playDjembeBeat();
    onSmileTrigger();
    confetti({ particleCount: 120, spread: 100 });
    const ann = isEn
      ? `TONTON GENIE OFFICIALLY DECLARES: The winner of the duel is ${topPlayer.name}! Crowned Grand Guardian of History of Afri Génie!`
      : `TONTON GÉNIE DÉCLARE OFFICIELLEMENT : Le gagnant du duel est ${topPlayer.name} ! Couronné Grand Gardien de l'Histoire d'Afri Génie !`;
    onTontonSpeechChange(ann);
    faireParlerTonton(ann, isEn ? 'en-US' : 'fr-FR');
  };

  return (
    <div className="space-y-6">
      {/* ================= BARRE DU HAUT : INFOS + SÉLECTEUR DE MODE [1 JOUEUR | 2 JOUEURS] ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
        {/* Badge S5 & Score GDH */}
        <div className="flex items-center gap-3 bg-amber-950/70 border border-yellow-500/40 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-amber-600 text-stone-950 font-black flex items-center justify-center shrink-0 shadow">
            S5
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-amber-400">
              {isEn ? 'Léjendo (8 to 20 years)' : 'Léjendo (8 à 20 ans)'}
            </div>
            <div className="text-xs font-bold text-white flex items-center gap-2 mt-0.5">
              <span>GDH :</span>
              <span className="text-amber-300 font-extrabold">
                {p1.name} ({p1.cardsWon} cartes) vs {p2.name} ({p2.cardsWon} cartes)
              </span>
            </div>
          </div>
        </div>

        {/* SÉLECTEUR DE MODE DE JEU BIEN VISIBLE */}
        <div className="bg-stone-950 border-2 border-amber-500/50 p-1.5 rounded-xl flex items-center justify-center gap-1.5 shadow-md">
          <button
            type="button"
            onClick={() => {
              setModeJeu('1-joueur');
              handleResetDebate();
            }}
            className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              modeJeu === '1-joueur'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-stone-950 shadow-md ring-2 ring-amber-300'
                : 'text-stone-300 hover:text-white hover:bg-stone-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isEn ? '1 Player (Solo)' : 'Mode 1 Joueur'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setModeJeu('2-joueurs');
              handleResetDebate();
            }}
            className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              modeJeu === '2-joueurs'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-stone-950 shadow-md ring-2 ring-amber-300'
                : 'text-stone-300 hover:text-white hover:bg-stone-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{isEn ? '2 Players (Duel)' : 'Mode 2 Joueurs'}</span>
          </button>
        </div>

        {/* Chronomètre officiel */}
        <ChronoTimer initialSeconds={60} autoStart={false} />
      </div>

      {/* BANNIÈRE D'ÉTAT : TONTON ÉCOUTE, CONFIRME, ATTEND L'AUTRE */}
      {modeJeu === '2-joueurs' && (
        <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 border-2 border-amber-400 rounded-2xl p-3.5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black shadow ${
              joueurActuel === 1 ? 'bg-amber-400 text-stone-950 ring-4 ring-amber-400/40' : 'bg-orange-500 text-stone-950 ring-4 ring-orange-400/40'
            }`}>
              {joueurActuel === 1 ? 'J1' : 'J2'}
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-400 block">
                {statutAudio === 'ecoute-confirme'
                  ? 'Étape 2 : Confirmation enregistrée & Tour suivant'
                  : statutAudio === 'en-attente-arbitrage'
                  ? 'Étape 3 : Tonton Génie arbitre les deux réponses'
                  : 'Étape 1 : Enregistrement de l’argument'}
              </span>
              <p className="text-sm font-black text-white">
                {statutAudio === 'ecoute-confirme' ? (
                  <span className="text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{messageConfirmation || `✅ J'ai entendu ${p1.name} - Réponse gardée. Au tour de ${p2.name} !`}</span>
                  </span>
                ) : statutAudio === 'en-attente-arbitrage' ? (
                  <span className="text-amber-300 animate-pulse">
                    ⏳ Tonton Génie analyse et compare les arguments...
                  </span>
                ) : joueurActuel === 1 ? (
                  <span>🎤 Tour de <strong>{p1.name}</strong> : Défends <strong>{hero1.name}</strong> !</span>
                ) : (
                  <span>🎤 Tour de <strong>{p2.name}</strong> : Défends <strong>{hero2.name}</strong> !</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-stone-950 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 font-bold">
              {reponses.joueur1 ? '✅ J1 prêt' : '⏳ J1 en attente'} • {reponses.joueur2 ? '✅ J2 prêt' : '⏳ J2 en attente'}
            </span>
            {(reponses.joueur1 || reponses.joueur2) && (
              <button
                type="button"
                onClick={handleResetDebate}
                className="p-1.5 bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white rounded-lg border border-stone-700 text-xs flex items-center gap-1"
                title="Recommencer les arguments"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Refaire</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* GROS BOUTONS AUDIO & MICRO POUR ENFANTS */}
      <TontonAudioAssistBar
        currentLanguage={currentLanguage}
        onAskTontonHint={handleAskHint}
        onAskTontonAnswer={handleAskAnswer}
        onReadWholeCard={handleReadWholeCard}
        onChildSpokeText={(transcript) => quandEnfantAParle(transcript, joueurActuel === 1 ? p1.name : p2.name)}
        hintStep={hintStep}
        suggestedChips={
          isEn
            ? modeJeu === '2-joueurs'
              ? joueurActuel === 1
                ? [
                    'Tonton, tell me the story!',
                    `Defend ${hero1.name}`,
                    `${hero1.name} is a great leader from ${hero1.countryEn}`,
                    `Courage and fight for freedom`,
                  ]
                : [
                    'Tonton, tell me the story!',
                    `Defend ${hero2.name}`,
                    `${hero2.name} accomplished a great feat in ${hero2.countryEn}`,
                    `Fight for peace and dignity`,
                  ]
              : [
                  'Tonton, tell me the story!',
                  `Defend ${hero1.name}`,
                  `${hero1.name} saved their people`,
                  `Achievement for freedom and justice`,
                ]
            : modeJeu === '2-joueurs'
            ? joueurActuel === 1
              ? [
                  'Tonton, raconte-moi l’histoire !',
                  `Défendre ${hero1.name}`,
                  `${hero1.name} est un grand leader de ${hero1.country}`,
                  `Son courage et sa lutte pour la liberté`,
                ]
              : [
                  'Tonton, raconte-moi l’histoire !',
                  `Défendre ${hero2.name}`,
                  `${hero2.name} a accompli un exploit au ${hero2.country}`,
                  `Son combat pour la paix et la dignité`,
                ]
            : [
                'Tonton, raconte-moi l’histoire !',
                `Défendre ${hero1.name}`,
                `${hero1.name} a sauvé son peuple`,
                `Son exploit pour la liberté et la justice`,
              ]
        }
        contextHint={
          isEn
            ? modeJeu === '2-joueurs'
              ? `Léjendo [2 Players]: ${joueurActuel === 1 ? `${p1.name} defends ${hero1.name}` : `${p2.name} defends ${hero2.name}`}`
              : `Léjendo [1 Player]: ${p1.name} defends ${hero1.name} vs ${hero2.name}`
            : modeJeu === '2-joueurs'
            ? `Léjendo [2 Joueurs] : ${joueurActuel === 1 ? `${p1.name} défend ${hero1.name}` : `${p2.name} défend ${hero2.name}`}`
            : `Léjendo [1 Joueur] : ${p1.name} défend ${hero1.name} vs ${hero2.name}`
        }
        tontonSpeechText={currentSpeechText}
      />

      {/* CARTE CENTRALE LEJENDO */}
      <div className="bg-stone-900 border-2 border-yellow-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3 mb-5">
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase ${
                phase === 'flash'
                  ? 'bg-yellow-500 text-stone-950 shadow'
                  : 'bg-stone-950 text-stone-400'
              }`}
            >
              1. Flash
            </span>
            <span
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase ${
                phase === 'constructeur'
                  ? 'bg-yellow-500 text-stone-950 shadow'
                  : 'bg-stone-950 text-stone-400'
              }`}
            >
              2. Constructeur
            </span>
            <span
              className={`px-3 py-1 rounded-lg text-xs font-black uppercase ${
                phase === 'resultat'
                  ? 'bg-yellow-500 text-stone-950 shadow'
                  : 'bg-stone-950 text-stone-400'
              }`}
            >
              3. Résultat
            </span>
          </div>

          <button
            type="button"
            onClick={handleTriggerAlertMission}
            className="bg-red-600 hover:bg-red-500 text-white font-black px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 shadow-lg animate-pulse"
          >
            <Siren className="w-3.5 h-3.5" />
            <span>ALERTE MISSION !</span>
          </button>
        </div>

        {/* The Two Opposing African Heroes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {/* Héros 1 */}
          <div
            onClick={handleReadWholeCard}
            className={`cursor-pointer rounded-2xl border-2 p-5 shadow-lg flex flex-col justify-between transition-all ${
              joueurActuel === 1 && modeJeu === '2-joueurs'
                ? 'bg-stone-950 border-amber-400 ring-4 ring-amber-400/30'
                : 'bg-stone-950 hover:bg-stone-950/80 border-amber-500/40'
            }`}
            title="Touche pour écouter / Tap to listen"
          >
            <div>
              <div className="flex justify-between items-center mb-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{hero1.flagEmoji}</span>
                  {hero1.cardNumber && (
                    <span className="bg-stone-900 border border-amber-500/40 text-amber-300 font-mono font-black text-xs px-2 py-0.5 rounded">
                      N° {hero1.cardNumber}
                    </span>
                  )}
                </div>
                <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded border border-amber-500/30">
                  {hero1.country} ({hero1.countryEn}) • {hero1.capital}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="text-xl md:text-2xl font-black text-white">{hero1.name}</h4>
                {modeJeu === '2-joueurs' && (
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded border border-amber-500/30">
                    Défendu par {p1.name}
                  </span>
                )}
              </div>
              <p className="text-xs text-amber-400 font-semibold">{hero1.domain} ({hero1.domainEn})</p>

              <div className="mt-3 flex items-center justify-between bg-stone-900 p-2.5 rounded-xl border border-stone-800">
                <span className="text-xs text-stone-300 font-bold">
                  Catégorie : <strong className="text-white">{hero1.category}</strong>
                  {hero1.otherTitles && hero1.otherTitles.length > 0 && (
                    <span className="text-[10px] text-amber-300 ml-1.5">
                      (+ {hero1.otherTitles.join(', ')})
                    </span>
                  )}
                </span>
                <span className="bg-amber-500 text-stone-950 font-black px-2 py-0.5 rounded text-xs">
                  Flash : {flashScore1} pts
                </span>
              </div>

              <div className="mt-3 text-xs text-stone-300 space-y-1">
                <p>
                  <strong>Exploit :</strong> {isEn ? hero1.majorAchievementEn : hero1.majorAchievement}
                </p>
                <p>
                  <strong>Impact :</strong> {isEn ? hero1.impactAfricaEn : hero1.impactAfrica}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTellHeroStory(hero1);
                }}
                className="w-full bg-stone-900 hover:bg-stone-850 text-amber-300 border border-amber-500/30 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Raconter l'histoire (20 sec)</span>
              </button>
            </div>
          </div>

          {/* Héros 2 */}
          <div
            onClick={handleReadWholeCard}
            className={`cursor-pointer rounded-2xl border-2 p-5 shadow-lg flex flex-col justify-between transition-all ${
              joueurActuel === 2 && modeJeu === '2-joueurs'
                ? 'bg-stone-950 border-orange-400 ring-4 ring-orange-400/30'
                : 'bg-stone-950 hover:bg-stone-950/80 border-amber-500/40'
            }`}
            title="Touche pour écouter / Tap to listen"
          >
            <div>
              <div className="flex justify-between items-center mb-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{hero2.flagEmoji}</span>
                  {hero2.cardNumber && (
                    <span className="bg-stone-900 border border-amber-500/40 text-amber-300 font-mono font-black text-xs px-2 py-0.5 rounded">
                      N° {hero2.cardNumber}
                    </span>
                  )}
                </div>
                <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded border border-amber-500/30">
                  {hero2.country} ({hero2.countryEn}) • {hero2.capital}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="text-xl md:text-2xl font-black text-white">{hero2.name}</h4>
                {modeJeu === '2-joueurs' && (
                  <span className="bg-orange-500/20 text-orange-300 text-[10px] font-black px-2 py-0.5 rounded border border-orange-500/30">
                    Défendu par {p2.name}
                  </span>
                )}
              </div>
              <p className="text-xs text-amber-400 font-semibold">{hero2.domain} ({hero2.domainEn})</p>

              <div className="mt-3 flex items-center justify-between bg-stone-900 p-2.5 rounded-xl border border-stone-800">
                <span className="text-xs text-stone-300 font-bold">
                  Catégorie : <strong className="text-white">{hero2.category}</strong>
                  {hero2.otherTitles && hero2.otherTitles.length > 0 && (
                    <span className="text-[10px] text-amber-300 ml-1.5">
                      (+ {hero2.otherTitles.join(', ')})
                    </span>
                  )}
                </span>
                <span className="bg-amber-500 text-stone-950 font-black px-2 py-0.5 rounded text-xs">
                  Flash : {flashScore2} pts
                </span>
              </div>

              <div className="mt-3 text-xs text-stone-300 space-y-1">
                <p>
                  <strong>Exploit :</strong> {isEn ? hero2.majorAchievementEn : hero2.majorAchievement}
                </p>
                <p>
                  <strong>Impact :</strong> {isEn ? hero2.impactAfricaEn : hero2.impactAfrica}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTellHeroStory(hero2);
                }}
                className="w-full bg-stone-900 hover:bg-stone-850 text-amber-300 border border-amber-500/30 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Raconter l'histoire (20 sec)</span>
              </button>
            </div>
          </div>
        </div>

        {storyActive && (
          <div className="mb-5 p-4 bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 border-2 border-amber-400 rounded-2xl space-y-2 text-xs text-amber-100 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400 animate-pulse" />
                <span className="font-black uppercase tracking-wider text-amber-300">
                  {isEn
                    ? `Exploit Story of ${hero1.name} (Told by Tonton Genie)`
                    : `Exploit du Héros : ${hero1.name} (Raconté par Tonton Génie)`}
                </span>
              </div>
              <span className="font-mono font-black text-amber-400 text-sm bg-stone-950 px-2 py-0.5 rounded border border-amber-500/30">
                {storyTimeLeft}s
              </span>
            </div>
            <p className="text-sm md:text-base font-bold text-white leading-relaxed italic bg-black/40 p-3 rounded-xl border border-amber-500/20">
              « {isEn ? hero1.story20sEn : hero1.story20s} »
            </p>
          </div>
        )}

        {/* PHASE 1 : FLASH */}
        {phase === 'flash' && (
          <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-center space-y-3">
            <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
              Phase 1 : Comparer les catégories (Nobel=5, Président=5, Révolutionnaire=4, Entrepreneur=3, Artiste=3, Sportif=2)
            </div>

            {((hero1.otherTitles && hero1.otherTitles.length > 0) ||
              (modeJeu === '2-joueurs' && hero2.otherTitles && hero2.otherTitles.length > 0)) && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {hero1.otherTitles && hero1.otherTitles.length > 0 && (
                  <button
                    type="button"
                    disabled={Boolean(vaillanceUsedHeroes[hero1.id])}
                    onClick={() => handleAwardVaillance(1, hero1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 border transition-all ${
                      vaillanceUsedHeroes[hero1.id]
                        ? 'bg-stone-900 border-stone-700 text-stone-500 cursor-not-allowed'
                        : 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400 text-amber-200 cursor-pointer'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      {vaillanceUsedHeroes[hero1.id]
                        ? `✓ Vaillance accordée (${hero1.name})`
                        : `Point de vaillance (+1) : ${p1.name} cite ≥2 titres de ${hero1.name}`}
                    </span>
                  </button>
                )}

                {modeJeu === '2-joueurs' && hero2.otherTitles && hero2.otherTitles.length > 0 && (
                  <button
                    type="button"
                    disabled={Boolean(vaillanceUsedHeroes[hero2.id])}
                    onClick={() => handleAwardVaillance(2, hero2)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 border transition-all ${
                      vaillanceUsedHeroes[hero2.id]
                        ? 'bg-stone-900 border-stone-700 text-stone-500 cursor-not-allowed'
                        : 'bg-orange-500/20 hover:bg-orange-500/30 border-orange-400 text-orange-200 cursor-pointer'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      {vaillanceUsedHeroes[hero2.id]
                        ? `✓ Vaillance accordée (${hero2.name})`
                        : `Point de vaillance (+1) : ${p2.name} cite ≥2 titres de ${hero2.name}`}
                    </span>
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleResolveFlash}
              className="bg-yellow-500 hover:bg-yellow-400 text-stone-950 font-black px-6 py-2.5 rounded-xl text-sm shadow-xl inline-flex items-center gap-2 transition-transform active:scale-95 cursor-pointer"
            >
              <Swords className="w-4 h-4" />
              <span>Résoudre le Duel FLASH</span>
            </button>
          </div>
        )}

        {/* PHASE 2 : CONSTRUCTEUR & ARBITRAGE DUEL CÔTE À CÔTE */}
        {phase === 'constructeur' && (
          <div className="bg-stone-950 p-5 rounded-xl border-2 border-yellow-500/40 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h5 className="text-sm font-black uppercase text-amber-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>
                  Phase 2 : CONSTRUCTEUR — TONTON GÉNIE ÉCOUTE, CONFIRME & ARBITRE
                </span>
              </h5>

              <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold">
                {modeJeu === '2-joueurs' ? '👥 Mode 2 Joueurs' : '👤 Mode 1 Joueur'}
              </span>
            </div>

            <p className="text-xs text-stone-300">
              {modeJeu === '2-joueurs'
                ? `Chaque joueur défend son héros en citant ses exploits, son pays ou ses valeurs. Tonton écoute Joueur 1, confirme, puis écoute Joueur 2 et arbitre à la fin !`
                : `Exprime ton argument pour défendre ${hero1.name} face à ${hero2.name}. Tonton Génie analyse tes mots-clés et valide ta réponse !`}
            </p>

            {/* FORMULAIRES DE SAISIE / AFFICHAGE DES ARGUMENTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Joueur 1 */}
              <div className={`p-3.5 rounded-xl border-2 transition-all ${
                joueurActuel === 1 && modeJeu === '2-joueurs'
                  ? 'bg-amber-950/40 border-amber-400 ring-2 ring-amber-400/40'
                  : 'bg-stone-900 border-stone-800'
              }`}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>Argument de {p1.name} ({hero1.name}) :</span>
                  </label>
                  {reponses.joueur1 && (
                    <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <span>Gardé</span>
                    </span>
                  )}
                </div>

                <textarea
                  rows={2}
                  value={ideaJ1}
                  onChange={(e) => setIdeaJ1(e.target.value)}
                  placeholder={`Parle au micro ou écris ici pour ${hero1.name}...`}
                  className="w-full bg-stone-950 border border-stone-700 focus:border-amber-400 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                />

                <div className="mt-2 flex justify-between items-center">
                  <span className="text-[10px] text-stone-400">
                    {ideaJ1.trim() ? `${ideaJ1.length} caractères` : 'En attente de voix ou texte'}
                  </span>
                  <button
                    type="button"
                    onClick={() => quandEnfantAParle(ideaJ1, p1.name)}
                    disabled={!ideaJ1.trim()}
                    className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                      ideaJ1.trim()
                        ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 cursor-pointer shadow'
                        : 'bg-stone-800 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Valider {p1.name}
                  </button>
                </div>
              </div>

              {/* Joueur 2 (en mode 2 joueurs) ou indice (en mode 1 joueur) */}
              {modeJeu === '2-joueurs' ? (
                <div className={`p-3.5 rounded-xl border-2 transition-all ${
                  joueurActuel === 2
                    ? 'bg-orange-950/40 border-orange-400 ring-2 ring-orange-400/40'
                    : 'bg-stone-900 border-stone-800'
                }`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-orange-400" />
                      <span>Argument de {p2.name} ({hero2.name}) :</span>
                    </label>
                    {reponses.joueur2 && (
                      <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Gardé</span>
                      </span>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={ideaJ2}
                    onChange={(e) => setIdeaJ2(e.target.value)}
                    placeholder={`Parle au micro ou écris ici pour ${hero2.name}...`}
                    className="w-full bg-stone-950 border border-stone-700 focus:border-orange-400 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                  />

                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-[10px] text-stone-400">
                      {ideaJ2.trim() ? `${ideaJ2.length} caractères` : 'En attente de voix ou texte'}
                    </span>
                    <button
                      type="button"
                      onClick={() => quandEnfantAParle(ideaJ2, p2.name)}
                      disabled={!ideaJ2.trim()}
                      className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                        ideaJ2.trim()
                          ? 'bg-orange-500 hover:bg-orange-400 text-stone-950 cursor-pointer shadow'
                          : 'bg-stone-800 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Valider {p2.name}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl border border-stone-800 bg-stone-900/60 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-amber-400 block mb-1">
                      💡 Indice de Tonton Génie (Mode Solo) :
                    </span>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Cite le pays de <strong>{hero1.name}</strong> ({hero1.country}), sa capitale ({hero1.capital}), ou ses exploits pour marquer le maximum de points !
                    </p>
                  </div>
                  <div className="mt-2 pt-2 border-t border-stone-800 text-[11px] text-amber-300 font-medium">
                    Mots-clés acceptés : nom, pays, courage, paix, liberté, exploit, président...
                  </div>
                </div>
              )}
            </div>

            {/* ================= AFFICHAGE DES 2 RÉPONSES CÔTE À CÔTE À L'ÉCRAN ================= */}
            {(reponses.joueur1 || reponses.joueur2 || resultatsArbitrage) && (
              <div className="mt-4 pt-4 border-t-2 border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h6 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>Tableau Comparatif des Réponses (Côte à Côte)</span>
                  </h6>
                  {resultatsArbitrage && (
                    <button
                      type="button"
                      onClick={() => faireParlerTonton(resultatsArbitrage.message, currentLanguage === 'en' ? 'en-US' : 'fr-FR')}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded-lg text-xs flex items-center gap-1 shadow"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Réécouter l'arbitre</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Carte Réponse J1 */}
                  <div className={`p-4 rounded-xl border-2 transition-all ${
                    resultatsArbitrage?.vainqueur === p1.id
                      ? 'bg-amber-950/60 border-amber-400 shadow-xl ring-2 ring-amber-400/50'
                      : 'bg-stone-950 border-stone-800'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center">
                          J1
                        </div>
                        <span className="font-extrabold text-white text-sm">{p1.name}</span>
                      </div>
                      {resultatsArbitrage?.vainqueur === p1.id && (
                        <span className="bg-amber-400 text-stone-950 font-black text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow animate-bounce">
                          👑 Gagnant de la manche
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-stone-200 italic bg-stone-900/80 p-2.5 rounded-lg border border-stone-800">
                      « {reponses.joueur1 || ideaJ1 || '(Aucun argument encore)'} »
                    </p>

                    {resultatsArbitrage && (
                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-stone-400">Score mots-clés :</span>
                          <span className="text-amber-300 font-extrabold">{resultatsArbitrage.points1} mot(s)</span>
                        </div>
                        {resultatsArbitrage.mots1.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {resultatsArbitrage.mots1.map((mot, i) => (
                              <span key={i} className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                                ✓ {mot}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Carte Réponse J2 */}
                  {modeJeu === '2-joueurs' ? (
                    <div className={`p-4 rounded-xl border-2 transition-all ${
                      resultatsArbitrage?.vainqueur === p2.id
                        ? 'bg-orange-950/60 border-orange-400 shadow-xl ring-2 ring-orange-400/50'
                        : 'bg-stone-950 border-stone-800'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-orange-500 text-stone-950 font-black text-xs flex items-center justify-center">
                            J2
                          </div>
                          <span className="font-extrabold text-white text-sm">{p2.name}</span>
                        </div>
                        {resultatsArbitrage?.vainqueur === p2.id && (
                          <span className="bg-orange-400 text-stone-950 font-black text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow animate-bounce">
                            👑 Gagnant de la manche
                          </span>
                        )}
                      </div>

                      <p className="text-xs font-semibold text-stone-200 italic bg-stone-900/80 p-2.5 rounded-lg border border-stone-800">
                        « {reponses.joueur2 || ideaJ2 || '(Aucun argument encore)'} »
                      </p>

                      {resultatsArbitrage && (
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-stone-400">Score mots-clés :</span>
                            <span className="text-orange-300 font-extrabold">{resultatsArbitrage.points2} mot(s)</span>
                          </div>
                          {resultatsArbitrage.mots2.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {resultatsArbitrage.mots2.map((mot, i) => (
                                <span key={i} className="text-[10px] bg-orange-500/20 text-orange-300 border border-orange-500/40 px-2 py-0.5 rounded-full font-bold">
                                  ✓ {mot}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl border border-stone-800 bg-stone-950 flex flex-col justify-center text-center space-y-2">
                      <span className="text-xs font-bold text-stone-400">
                        Mode 1 Joueur (Solo) actif
                      </span>
                      <p className="text-xs text-amber-300">
                        Passe au Mode 2 Joueurs en haut pour affronter un ami en duel direct !
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Verdict Officiel de Tonton */}
            {judgmentExplanation && (
              <div className="p-3.5 bg-amber-950/70 border-2 border-amber-400 rounded-xl text-xs text-amber-200 shadow-lg">
                <div className="font-extrabold uppercase text-amber-300 text-xs mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verdict Officiel de Tonton Génie :</span>
                </div>
                <p className="text-sm font-bold text-white leading-relaxed">
                  {judgmentExplanation}
                </p>
              </div>
            )}

            {/* JUGE IA OFFICIEL TONTON GÉNIE (Exactitude / Vraie différence / Nuance / Clarté) */}
            <div className="pt-2 border-t border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                disabled={isJudgingAI || (!(reponses.joueur1 || ideaJ1).trim() && !(reponses.joueur2 || ideaJ2).trim())}
                onClick={() => void handleAskAIJudgeConstructeur()}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:bg-stone-800 disabled:text-stone-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                {isJudgingAI ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scale className="w-4 h-4" />}
                <span>
                  {isJudgingAI
                    ? 'Tonton Génie juge le débat...'
                    : '⚖️ Faire juger Tonton Génie (IA Officielle)'}
                </span>
              </button>

              {aiJudgeError && (
                <span className="text-xs text-red-300 font-semibold">{aiJudgeError}</span>
              )}
            </div>

            {/* Boutons d'arbitrage manuel de secours */}
            <div className="pt-2 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-stone-400 font-medium">
                Attribuer les +2 pts Constructeur / Arbitrage manuel :
              </span>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleJudgeConstructeurManual(p1.id)}
                  className="bg-yellow-500 hover:bg-yellow-400 text-stone-950 font-black px-3.5 py-1.5 rounded-lg text-xs shadow flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{p1.name} (+2 pts)</span>
                </button>

                {modeJeu === '2-joueurs' && (
                  <button
                    type="button"
                    onClick={() => handleJudgeConstructeurManual(p2.id)}
                    className="bg-yellow-600 hover:bg-yellow-500 text-stone-950 font-black px-3.5 py-1.5 rounded-lg text-xs shadow flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{p2.name} (+2 pts)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleJudgeConstructeurManual('discard')}
                  className="bg-red-950/80 hover:bg-red-900 border border-red-500/60 text-red-200 font-bold px-3 py-1.5 rounded-lg text-xs shadow flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Personne (Départage Flash / N° carte)</span>
                </button>
              </div>
            </div>

            {/* Bouton pour passer à la phase suivante */}
            {(judgedWinner || resultatsArbitrage) && (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleFinishRound}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-xl transition-all cursor-pointer animate-pulse"
                >
                  <span>Valider la Manche & Passer aux Héros Suivants</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ALERTE MISSION */}
        {phase === 'mission' && (
          <div className="bg-red-950/90 border-2 border-red-500 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <Siren className="w-6 h-6 text-red-400 animate-bounce" />
              <div>
                <h4 className="text-xl font-black text-red-200">
                  Mains sur la tête ! Tous en chœur : ALERTE AFRI GÉNIE !
                </h4>
                <p className="text-xs text-red-300 font-bold uppercase tracking-wider">
                  {isEn ? mission.titleEn : mission.title}
                </p>
              </div>
            </div>

            <div className="bg-stone-950 p-4 rounded-xl border border-red-500/40 space-y-3">
              <p className="text-sm font-bold text-white leading-relaxed">
                {isEn ? mission.descriptionEn : mission.description}
              </p>

              <div className="text-xs bg-red-900/40 p-2.5 rounded-lg border border-red-500/30 text-amber-200">
                <strong>Critères d'âge :</strong> {isEn ? mission.ageScopeEn : mission.ageScope}
              </div>

              <div className="pt-3 border-t border-red-900 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleAlertMissed(p1)}
                    className="bg-red-900/80 hover:bg-red-800 border border-red-500/50 text-red-200 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>
                      Oubli Alerte {p1.name} ({(alertMisses[p1.id] || 0) >= 1 ? '2e oubli = retrait' : '-1 pt'})
                    </span>
                  </button>

                  {modeJeu === '2-joueurs' && (
                    <button
                      type="button"
                      onClick={() => handleAlertMissed(p2)}
                      className="bg-red-900/80 hover:bg-red-800 border border-red-500/50 text-red-200 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>
                        Oubli Alerte {p2.name} ({(alertMisses[p2.id] || 0) >= 1 ? '2e oubli = retrait' : '-1 pt'})
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleResolveMission(p1.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-2 rounded-lg text-xs cursor-pointer"
                  >
                    Mission réussie par {p1.name} (+2 pts)
                  </button>

                  {modeJeu === '2-joueurs' && (
                    <button
                      type="button"
                      onClick={() => handleResolveMission(p2.id)}
                      className="bg-emerald-700 hover:bg-emerald-600 text-white font-black px-4 py-2 rounded-lg text-xs cursor-pointer"
                    >
                      Mission réussie par {p2.name} (+2 pts)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PIED DE CARTE LEJENDO */}
        <div className="mt-6 pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-stone-400">
            Légendes en jeu : <strong className="text-yellow-400">{S5_HEROES.length} héros</strong>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleProclaimGDH}
              className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-stone-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              <span>Proclamer le Grand Gardien de l'Histoire (GDH) !</span>
            </button>
          </div>
        </div>
      </div>

      {/* Écran Histoire Vraie (QI 180 - Programme National RDC) */}
      <HistoireVraieModal
        isOpen={isHistoireModalOpen}
        onClose={() => setIsHistoireModalOpen(false)}
        histoire={histoireVraieActive}
        currentLanguage={currentLanguage}
      />
    </div>
  );
};
