import React, { useState, useEffect, useMemo } from 'react';
import { S2_CARDS } from '../data/seriesData';
import { S2Card, Player, CalculoType, Language } from '../types';
import { ChronoTimer } from './ChronoTimer';
import { TontonAudioAssistBar } from './TontonAudioAssistBar';
import { shuffleArray, UI_STRINGS } from '../utils/bilingual';
import { Check, X, ArrowRight, Scale, Minus, Grid, Divide, Trash2, ShieldCheck, Swords } from 'lucide-react';
import { playSuccessChime, playDjembeBeat, playRefereeWhistle, faireParlerTonton } from '../utils/audio';
import { celebrateGoodAnswer, getBilingualEncouragement, getDuelBilingualVerdict, getNextBilingualBravo, triggerJoyAnimation } from '../utils/congratulations';
import confetti from 'canvas-confetti';

interface GameS2Props {
  players: Player[];
  currentLanguage: Language;
  onScoreUpdate: (playerId: string, deltaPoints: number, wonCard?: boolean) => void;
  onTontonSpeechChange: (text: string) => void;
  onSmileTrigger: () => void;
  currentSpeechText?: string;
  onActiveCardChange?: (cardName: string) => void;
}

// Smart voice parser for math and comparison in French and English
function parseCalculoVoiceInput(
  transcript: string,
  options: (string | number)[],
  currentCard: S2Card
): (string | number) | 'hint' | 'answer' | null {
  const clean = transcript.toLowerCase().trim();

  if (clean.includes('aide') || clean.includes('help') || clean.includes('indice') || clean.includes('hint')) {
    return 'hint';
  }
  if (clean.includes('réponse') || clean.includes('reponse') || clean.includes('answer')) {
    return 'answer';
  }

  // 1. Exact string match
  for (const opt of options) {
    if (clean === String(opt).toLowerCase()) return opt;
  }

  // 2. Comparison cards (<, >, =)
  if (currentCard.type === 'V') {
    const isSmaller =
      clean.includes('<') ||
      clean.includes('plus petit') ||
      clean.includes('inférieur') ||
      clean.includes('inférieure') ||
      clean.includes('moins') ||
      clean.includes('smaller') ||
      clean.includes('less');
    const isGreater =
      clean.includes('>') ||
      clean.includes('plus grand') ||
      clean.includes('supérieur') ||
      clean.includes('supérieure') ||
      clean.includes('greater') ||
      clean.includes('more') ||
      clean.includes('bigger');
    const isEqual =
      clean.includes('=') ||
      clean.includes('égal') ||
      clean.includes('egale') ||
      clean.includes('égale') ||
      clean.includes('equal') ||
      clean.includes('pareil') ||
      clean.includes('même') ||
      clean.includes('same');

    if (isSmaller) {
      const match = options.find((o) => String(o).includes('<'));
      if (match !== undefined) return match;
    }
    if (isGreater) {
      const match = options.find((o) => String(o).includes('>'));
      if (match !== undefined) return match;
    }
    if (isEqual) {
      const match = options.find((o) => String(o).includes('='));
      if (match !== undefined) return match;
    }
  }

  // 3. Numbers in words (French & English)
  const numberWordMap: { [word: string]: number } = {
    zéro: 0,
    zero: 0,
    un: 1,
    one: 1,
    deux: 2,
    two: 2,
    trois: 3,
    three: 3,
    quatre: 4,
    four: 4,
    cinq: 5,
    five: 5,
    six: 6,
    sept: 7,
    seven: 7,
    huit: 8,
    eight: 8,
    neuf: 9,
    nine: 9,
    dix: 10,
    ten: 10,
    onze: 11,
    eleven: 11,
    douze: 12,
    twelve: 12,
    treize: 13,
    thirteen: 13,
    quatorze: 14,
    fourteen: 14,
    quinze: 15,
    fifteen: 15,
    seize: 16,
    sixteen: 16,
    'dix-sept': 17,
    seventeen: 17,
    'dix-huit': 18,
    eighteen: 18,
    'dix-neuf': 19,
    nineteen: 19,
    vingt: 20,
    twenty: 20,
    'vingt-quatre': 24,
    'twenty-four': 24,
    'vingt-cinq': 25,
    'twenty-five': 25,
  };

  for (const [word, val] of Object.entries(numberWordMap)) {
    if (clean.includes(word)) {
      const match = options.find((o) => {
        const numInOpt = parseInt(String(o).replace(/[^\d]/g, ''), 10);
        return numInOpt === val || String(o).includes(String(val));
      });
      if (match !== undefined) return match;
    }
  }

  // 4. Raw digits in clean string e.g. "5", "8", "14"
  const digitsMatch = clean.match(/\b\d+\b/);
  if (digitsMatch) {
    const num = parseInt(digitsMatch[0], 10);
    const match = options.find((o) => {
      const numInOpt = parseInt(String(o).replace(/[^\d]/g, ''), 10);
      return numInOpt === num;
    });
    if (match !== undefined) return match;
  }

  // 5. Substring fallback
  for (const opt of options) {
    const s = String(opt).toLowerCase();
    if (clean.includes(s) || s.includes(clean)) return opt;
  }

  return null;
}

export const GameS2Calculo: React.FC<GameS2Props> = ({
  players,
  currentLanguage,
  onScoreUpdate,
  onTontonSpeechChange,
  onSmileTrigger,
  currentSpeechText,
  onActiveCardChange,
}) => {
  const [cardIndex, setCardIndex] = useState(0);
  const [timeExpired, setTimeExpired] = useState(false);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);
  const [discardPileCount, setDiscardPileCount] = useState(0);

  // Solo mode state
  const [soloAnswer, setSoloAnswer] = useState<number | string | null>(null);
  const [soloHasAnswered, setSoloHasAnswered] = useState(false);

  // Duel mode state (J1 vs J2)
  // 'turn_j1': Joueur 1 answers
  // 'turn_j2': Joueur 2 answers
  // 'evaluated': Arbitre announces winner or discard
  const [duelStage, setDuelStage] = useState<'turn_j1' | 'turn_j2' | 'evaluated'>('turn_j1');
  const [j1Answer, setJ1Answer] = useState<number | string | null>(null);
  const [j2Answer, setJ2Answer] = useState<number | string | null>(null);
  const [duelResult, setDuelResult] = useState<{
    winnerName: string | null;
    isTie: boolean;
    isDiscard: boolean;
    speechAnnouncement: string;
  } | null>(null);

  const isMulti = players.length > 1;
  const p1 = players[0] || { id: 'j1', name: 'Joueur 1', age: 8, points: 0, cardsWon: 0 };
  const p2 = players[1] || { id: 'j2', name: 'Joueur 2', age: 10, points: 0, cardsWon: 0 };

  const currentCard = S2_CARDS[cardIndex % S2_CARDS.length];
  const isEn = currentLanguage === 'en';

  // Active player in current stage
  const activePlayer = !isMulti ? p1 : duelStage === 'turn_j1' ? p1 : p2;

  // SHUFFLE ALÉATOIRE : Les réponses sont mélangées au hasard pour chaque question
  const shuffledOptions = useMemo(() => {
    return shuffleArray(currentCard.options);
  }, [cardIndex, currentCard]);

  // Suggested voice chips for the modal
  const suggestedChips = useMemo(() => {
    if (currentCard.type === 'V') {
      return isEn
        ? ['< Smaller', '> Greater', '= Equal', 'Help me Tonton!']
        : ['< Plus petit', '> Plus grand', '= Égal', 'Aide-moi Tonton !'];
    }
    return shuffledOptions.map(String).concat([isEn ? 'Help me Tonton!' : 'Aide-moi Tonton !']);
  }, [currentCard, shuffledOptions, isEn]);

  // Initial referee announcement strictly in chosen language
  useEffect(() => {
    setHintStep(0);
    onActiveCardChange?.(`Magic ${currentCard.type} (${isEn ? currentCard.typeNameEn : currentCard.typeName} : ${currentCard.expression})`);
    const turnAnnouncement = isMulti
      ? isEn
        ? `${activePlayer.name}, it is your turn! `
        : `C'est à ${activePlayer.name} de jouer ! `
      : '';

    const speech = isEn
      ? `${turnAnnouncement}Welcome to math, little genius! Cal Culo! Magic ${currentCard.type} challenge: ${currentCard.promptEn}`
      : `${turnAnnouncement}Bienvenue au calcul petit génie ! Cal Culo ! Défi Magic ${currentCard.type} : ${currentCard.promptFr}`;

    onTontonSpeechChange(speech);
  }, [cardIndex, duelStage, isMulti, currentCard, isEn, onTontonSpeechChange, activePlayer.name, onActiveCardChange]);

  const handleTimeUp = () => {
    setTimeExpired(true);
    setDiscardPileCount((prev) => prev + 1);
    onTontonSpeechChange(
      isEn
        ? `STOP! One minute is up, card ${currentCard.type} goes to the discard pile! Let's draw a new card!`
        : `STOP ! Une minute écoulée, la carte ${currentCard.type} va en défausse ! Relançons une nouvelle carte !`
    );
  };

  // Read whole card strictly in chosen language
  const handleReadWholeCard = () => {
    playDjembeBeat();
    const promptText = isEn
      ? `${currentCard.promptEn}. Expression: ${currentCard.expression}. Choices: ${shuffledOptions.join(', ')}`
      : `${currentCard.promptFr}. Expression : ${currentCard.expression}. Choix : ${shuffledOptions.join(', ')}`;
    onTontonSpeechChange(promptText);
    faireParlerTonton(promptText, isEn ? 'en-US' : 'fr-FR');
  };

  // Hint strictly in chosen language
  const handleAskHint = () => {
    setHintStep(1);
    playDjembeBeat();
    onTontonSpeechChange(isEn ? currentCard.hintEn : currentCard.hintFr);
  };

  // Direct answer strictly in chosen language
  const handleAskAnswer = () => {
    setHintStep(2);
    playDjembeBeat();
    onTontonSpeechChange(
      isEn
        ? `The correct answer is: ${currentCard.correctAnswer}!`
        : `La bonne réponse est : ${currentCard.correctAnswer} !`
    );
  };

  // Child voice input through microphone
  const handleChildVoiceInput = (transcript: string, _childIsEnglish: boolean) => {
    const action = parseCalculoVoiceInput(transcript, shuffledOptions, currentCard);

    if (action === 'hint') {
      handleAskHint();
      return;
    }
    if (action === 'answer') {
      handleAskAnswer();
      return;
    }
    if (action !== null) {
      handleAnswerSelected(action);
      return;
    }

    // Default friendly guidance strictly in chosen language
    if (isEn) {
      onTontonSpeechChange(
        `I heard you say: "${transcript}". Look at ${currentCard.expression} and choose your answer!`
      );
    } else {
      onTontonSpeechChange(
        `J'ai bien entendu : « ${transcript} ». Regarde l'expression ${currentCard.expression} et choisis ta réponse !`
      );
    }
  };

  // Main Answer Handler
  const handleAnswerSelected = (ans: number | string) => {
    if (timeExpired) return;

    if (!isMulti) {
      // SOLO MODE: Immediate evaluation
      if (soloHasAnswered) return;
      setSoloAnswer(ans);
      setSoloHasAnswered(true);

      const isCorrect = String(ans) === String(currentCard.correctAnswer);
      if (isCorrect) {
        celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
        onScoreUpdate(p1.id, 1, true);
      } else {
        const encour = getBilingualEncouragement(String(currentCard.correctAnswer), currentLanguage);
        onTontonSpeechChange(encour);
        faireParlerTonton(encour, isEn ? 'en-US' : 'fr-FR');
      }
      return;
    }

    // DUEL MODE (J1 vs J2)
    if (duelStage === 'turn_j1') {
      setJ1Answer(ans);
      setDuelStage('turn_j2');
      playDjembeBeat();

      onTontonSpeechChange(
        isEn
          ? `I heard ${p1.name}, now I am waiting for ${p2.name}!`
          : `J'ai entendu ${p1.name}, j'attends ${p2.name} !`
      );
    } else if (duelStage === 'turn_j2') {
      setJ2Answer(ans);
      setDuelStage('evaluated');

      const j1Correct = String(j1Answer) === String(currentCard.correctAnswer);
      const j2Correct = String(ans) === String(currentCard.correctAnswer);

      let announcement = '';
      let winnerName: string | null = null;
      const isTie = j1Correct && j2Correct;
      const isDiscard = !j1Correct && !j2Correct;

      if (j1Correct && !j2Correct) {
        winnerName = p1.name;
        onScoreUpdate(p1.id, 1, true);
        triggerJoyAnimation(onSmileTrigger);
        announcement = getDuelBilingualVerdict(p1.name, p2.name, currentLanguage);
      } else if (!j1Correct && j2Correct) {
        winnerName = p2.name;
        onScoreUpdate(p2.id, 1, true);
        triggerJoyAnimation(onSmileTrigger);
        announcement = getDuelBilingualVerdict(p2.name, p1.name, currentLanguage);
      } else if (j1Correct && j2Correct) {
        winnerName = `${p1.name} & ${p2.name}`;
        onScoreUpdate(p1.id, 1, true);
        onScoreUpdate(p2.id, 1, true);
        triggerJoyAnimation(onSmileTrigger);
        announcement = isEn
          ? `Bravo to both champions! Both players answered correctly! A point for both champions! ${getNextBilingualBravo('en')}`
          : `Bravo aux deux champions ! Point pour les deux ! ${getNextBilingualBravo('fr')}`;
      } else {
        winnerName = null;
        playRefereeWhistle();
        setDiscardPileCount((prev) => prev + 1);
        announcement = isEn
          ? `Nobody succeeded, the card goes to the discard pile! ${getBilingualEncouragement(undefined, 'en')}`
          : `Personne n'a réussi, la carte doit entrer dans la défausse ! ${getBilingualEncouragement(undefined, 'fr')}`;
      }

      setDuelResult({
        winnerName,
        isTie,
        isDiscard,
        speechAnnouncement: announcement,
      });
      onTontonSpeechChange(announcement);
      faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
    }
  };

  const handleNextCard = () => {
    setCardIndex((prev) => prev + 1);
    setTimeExpired(false);
    setHintStep(0);
    setSoloAnswer(null);
    setSoloHasAnswered(false);
    setDuelStage('turn_j1');
    setJ1Answer(null);
    setJ2Answer(null);
    setDuelResult(null);
    playRefereeWhistle();
  };

  const getTypeIcon = (t: CalculoType) => {
    switch (t) {
      case 'V':
        return <Scale className="w-4 h-4 text-amber-400" />;
      case 'W':
        return <Minus className="w-4 h-4 text-sky-400" />;
      case 'X':
        return <Grid className="w-4 h-4 text-emerald-400" />;
      case 'U':
        return <Divide className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* S2 Header & Official 60s Chrono */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="flex items-center gap-3 bg-blue-950/60 border border-blue-500/30 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-black flex items-center justify-center shrink-0">
            S2
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-blue-400">
              {isEn ? 'Cal Culo (4 to 12 years)' : 'Cal Culo (4 à 12 ans)'}
            </div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{isEn ? 'Player turn:' : 'Joueur en jeu :'}</span>
              <span className="text-blue-300 font-extrabold underline">{activePlayer.name}</span>
              <span className="text-xs bg-blue-500/20 px-2 py-0.5 rounded text-blue-200">
                {activePlayer.points} pts
              </span>
            </div>
          </div>
        </div>

        <ChronoTimer
          initialSeconds={60}
          onTimeUp={handleTimeUp}
          isS2Calculo={true}
          autoStart={false}
        />
      </div>

      {/* DUEL STATUS BAR (J1 vs J2) : Step by step referee indicators */}
      {isMulti && (
        <div className="bg-stone-900 border-2 border-amber-500/50 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2">
            <Swords className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-black uppercase tracking-wider text-amber-300">
              {isEn ? 'Duel Referee Protocol:' : 'Protocole Arbitre Duel :'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div
              className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 ${
                duelStage === 'turn_j1'
                  ? 'bg-amber-400 text-stone-950 shadow animate-pulse'
                  : j1Answer !== null
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                  : 'bg-stone-800 text-stone-400'
              }`}
            >
              <span>1. {p1.name}</span>
              {j1Answer !== null && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>

            <span className="text-stone-500">➔</span>

            <div
              className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 ${
                duelStage === 'turn_j2'
                  ? 'bg-amber-400 text-stone-950 shadow animate-pulse'
                  : j2Answer !== null
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                  : 'bg-stone-800 text-stone-400'
              }`}
            >
              <span>2. {p2.name}</span>
              {j2Answer !== null && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>

            {discardPileCount > 0 && (
              <div className="flex items-center gap-1 text-[11px] text-red-400 bg-red-950/60 px-2.5 py-1 rounded-lg border border-red-500/40">
                <Trash2 className="w-3 h-3" />
                <span>{discardPileCount} en défausse</span>
              </div>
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
        onChildSpokeText={handleChildVoiceInput}
        hintStep={hintStep}
        suggestedChips={suggestedChips}
        contextHint={`Calculo Défi ${currentCard.type} : ${currentCard.expression}`}
        tontonSpeechText={currentSpeechText}
      />

      {/* Main S2 Challenge Card */}
      <div className="bg-stone-900 border-2 border-blue-500/40 rounded-2xl p-6 shadow-2xl relative">
        {/* Magic type indicator & Bilingual Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3 mb-4">
          <div className="flex items-center gap-2 bg-stone-950 px-3 py-1 rounded-lg border border-stone-800">
            {getTypeIcon(currentCard.type)}
            <span className="text-xs font-black uppercase text-white">
              Défi Magic {isEn ? currentCard.typeNameEn : currentCard.typeName}
            </span>
          </div>

          {/* Bilingual vocabulary pill */}
          <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 border border-blue-400/40 px-3 py-1 rounded-lg text-xs font-bold text-blue-200">
            <span>Bilingue : </span>
            <span className="text-amber-300 font-extrabold">{currentCard.bilingualVocabulary.fr}</span>
            <span className="text-stone-400"> / </span>
            <span className="text-white font-extrabold">{currentCard.bilingualVocabulary.en}</span>
          </div>
        </div>

        {/* Prompt in French & English */}
        <div className="space-y-1.5 mb-6">
          <p className="text-base md:text-lg font-bold text-white">
            🇫🇷 {currentCard.promptFr}
          </p>
          <p className="text-sm md:text-base text-stone-300 font-medium">
            🇬🇧 {currentCard.promptEn}
          </p>
        </div>

        {/* Big Mathematical Expression Board - Tap to listen */}
        <div
          onClick={handleReadWholeCard}
          className="cursor-pointer bg-stone-950 hover:bg-stone-950/80 rounded-2xl border-2 border-blue-500/30 p-6 text-center shadow-inner mb-6 group transition-all"
          title="Touche pour écouter / Tap to listen"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-2">
            {isEn ? 'Expression to solve (Tap to hear)' : 'Expression à résoudre (Touche pour écouter)'}
          </span>
          <div className="text-3xl md:text-5xl font-black font-mono text-amber-300 tracking-wider">
            {currentCard.expression}
          </div>

          <div className="mt-3 flex justify-center items-center gap-4 text-xs text-stone-400">
            <span>A : <strong className="text-white">{currentCard.valA}</strong></span>
            <span>•</span>
            <span>B : <strong className="text-white">{currentCard.valB}</strong></span>
            <span>•</span>
            <span className="text-amber-400/90 font-medium">
              {isEn ? 'Tie rule: larger number wins!' : 'Égalité : le plus grand chiffre gagne !'}
            </span>
          </div>
        </div>

        {/* Choices (SHUFFLED RANDOMLY) */}
        <div className="space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-stone-400 flex items-center justify-between">
            <span>
              {!isMulti
                ? isEn
                  ? 'Choose your answer:'
                  : 'Sélectionne ta réponse :'
                : duelStage === 'turn_j1'
                ? `À toi, ${p1.name} (Joueur 1) :`
                : duelStage === 'turn_j2'
                ? `À toi, ${p2.name} (Joueur 2) :`
                : 'Résultat du duel :'}
            </span>
            {isMulti && duelStage === 'turn_j2' && (
              <span className="text-[11px] text-amber-300 font-semibold">
                ✓ Réponse de {p1.name} enregistrée en secret
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {shuffledOptions.map((opt, i) => {
              const isSelectedSolo = soloAnswer === opt;
              const isRight = String(opt) === String(currentCard.correctAnswer);

              let btnStyle = 'bg-stone-950 hover:bg-stone-850 border-stone-800 text-white';

              // Visual styling in Solo
              if (!isMulti && soloHasAnswered) {
                if (isRight) {
                  btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-2 ring-emerald-500/50';
                } else if (isSelectedSolo) {
                  btnStyle = 'bg-stone-800 border-stone-700 text-stone-400';
                }
              }

              // Visual styling in Duel evaluated
              if (isMulti && duelStage === 'evaluated') {
                if (isRight) {
                  btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-2 ring-emerald-500/50';
                } else if (opt === j1Answer || opt === j2Answer) {
                  btnStyle = 'bg-red-950/60 border-red-500/50 text-red-200';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  disabled={
                    timeExpired ||
                    (!isMulti && soloHasAnswered) ||
                    (isMulti && duelStage === 'evaluated')
                  }
                  onClick={() => handleAnswerSelected(opt)}
                  className={`p-4 rounded-xl border text-center font-mono font-black text-base md:text-lg transition-all flex items-center justify-center gap-2 shadow ${btnStyle} active:scale-95 disabled:opacity-60 cursor-pointer`}
                >
                  <span>{opt}</span>
                  {((!isMulti && soloHasAnswered && isRight) ||
                    (isMulti && duelStage === 'evaluated' && isRight)) && (
                    <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* DUEL VERDICT CARD (After both players answered) */}
        {isMulti && duelStage === 'evaluated' && duelResult && (
          <div
            className={`mt-6 p-4 rounded-xl border-2 space-y-2 animate-fadeIn ${
              duelResult.isDiscard
                ? 'bg-red-950/80 border-red-500 text-red-200'
                : 'bg-amber-950/80 border-amber-400 text-amber-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                {duelResult.isDiscard ? (
                  <>
                    <Trash2 className="w-4 h-4 text-red-400" />
                    <span>DÉFAUSSE CAL CULO</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>VERDICT DE TONTON GÉNIE</span>
                  </>
                )}
              </span>
              <span className="text-xs font-mono font-bold">
                Bonne réponse : {currentCard.correctAnswer}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-black/40 p-2.5 rounded-lg">
              <div>
                <span className="font-bold text-white">{p1.name} :</span>{' '}
                <span className="font-mono">{String(j1Answer)}</span>{' '}
                {String(j1Answer) === String(currentCard.correctAnswer) ? (
                  <span className="text-emerald-400 font-bold">✓ (VRAI)</span>
                ) : (
                  <span className="text-red-400 font-bold">✗ (FAUX)</span>
                )}
              </div>
              <div>
                <span className="font-bold text-white">{p2.name} :</span>{' '}
                <span className="font-mono">{String(j2Answer)}</span>{' '}
                {String(j2Answer) === String(currentCard.correctAnswer) ? (
                  <span className="text-emerald-400 font-bold">✓ (VRAI)</span>
                ) : (
                  <span className="text-red-400 font-bold">✗ (FAUX)</span>
                )}
              </div>
            </div>

            <p className="text-sm font-black text-white leading-relaxed">
              {duelResult.speechAnnouncement}
            </p>
          </div>
        )}

        {/* Next Card Footer */}
        {((!isMulti && soloHasAnswered) || (isMulti && duelStage === 'evaluated') || timeExpired) && (
          <div className="mt-6 pt-4 border-t border-stone-800 flex justify-end">
            <button
              type="button"
              onClick={handleNextCard}
              className="bg-blue-600 hover:bg-blue-500 text-white font-black px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <span>{isEn ? 'Next Challenge' : 'Défi Suivant'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
