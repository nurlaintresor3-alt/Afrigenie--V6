import React, { useState, useEffect } from 'react';
import { S3_MONTH_DAY_PAIRS } from '../data/seriesData';
import { MonthDayPair, Player, Language } from '../types';
import { ChronoTimer } from './ChronoTimer';
import { TontonAudioAssistBar } from './TontonAudioAssistBar';
import { formatBilingualDay, formatBilingualMonth, UI_STRINGS } from '../utils/bilingual';
import { BookOpen, Check, X, Shield, Sparkles, Feather, ArrowRight, Table } from 'lucide-react';
import { playSuccessChime, playDjembeBeat, playRefereeWhistle } from '../utils/audio';
import { celebrateGoodAnswer, getBilingualEncouragement, triggerJoyAnimation } from '../utils/congratulations';
import confetti from 'canvas-confetti';

interface GameS3Props {
  players: Player[];
  currentLanguage: Language;
  onScoreUpdate: (playerId: string, deltaPoints: number, wonCard?: boolean) => void;
  onTontonSpeechChange: (text: string) => void;
  onSmileTrigger: () => void;
  currentSpeechText?: string;
  onActiveCardChange?: (cardName: string) => void;
}

export const GameS3Conjugueur: React.FC<GameS3Props> = ({
  players,
  currentLanguage,
  onScoreUpdate,
  onTontonSpeechChange,
  onSmileTrigger,
  currentSpeechText,
  onActiveCardChange,
}) => {
  const [pairIndex, setPairIndex] = useState(0);
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [modeCard, setModeCard] = useState<'month' | 'day'>('month');
  const [remainingSec, setRemainingSec] = useState(60);
  const [pairSignaled, setPairSignaled] = useState(false);
  const [userConjugationInput, setUserConjugationInput] = useState('');
  const [hasEvaluated, setHasEvaluated] = useState(false);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);

  // Scoreboard tracking by Tour (T1, T2, T3)
  const [tourIndex, setTourIndex] = useState<1 | 2 | 3>(1);
  const [scoresByTour, setScoresByTour] = useState<{ [playerId: string]: { T1: number; T2: number; T3: number } }>(() => {
    const init: { [playerId: string]: { T1: number; T2: number; T3: number } } = {};
    players.forEach((p) => {
      init[p.id] = { T1: 0, T2: 0, T3: 0 };
    });
    return init;
  });

  // Track single-use powers
  const [lionPowerUsed, setLionPowerUsed] = useState<{ [playerId: string]: boolean }>({});
  const [owlPowerUsed, setOwlPowerUsed] = useState<{ [playerId: string]: boolean }>({});

  const currentPair = S3_MONTH_DAY_PAIRS[pairIndex % S3_MONTH_DAY_PAIRS.length];
  const activePlayer = players[activePlayerIdx % players.length];
  const isEn = currentLanguage === 'en';

  const activeCardNum =
    modeCard === 'day'
      ? currentPair.dayCardNumber ?? pairIndex + 45
      : currentPair.monthCardNumber ?? pairIndex + 33;
  const activeVerbFr =
    modeCard === 'day' && currentPair.dayVerbFr ? currentPair.dayVerbFr : currentPair.verbFr;
  const activeVerbEn =
    modeCard === 'day' && currentPair.dayVerbEn ? currentPair.dayVerbEn : currentPair.verbEn;
  const activeConjugationFr =
    modeCard === 'day' && currentPair.dayExampleFr
      ? currentPair.dayExampleFr
      : currentPair.monthExampleFr || currentPair.conjugationFr;
  const activeConjugationEn =
    modeCard === 'day' && currentPair.dayExampleFr
      ? `${currentPair.dayVerbEn || currentPair.verbEn} (present tense)`
      : currentPair.conjugationEn;

  useEffect(() => {
    setHintStep(0);
    onActiveCardChange?.(
      isEn ? `Card #${activeCardNum} (${activeVerbEn})` : `Carte N° ${activeCardNum} (${activeVerbFr})`
    );
    const turnAnnouncement =
      players.length > 1
        ? isEn
          ? `It is ${activePlayer.name}'s turn! `
          : `C'est à ${activePlayer.name} de jouer ! `
        : '';

    onTontonSpeechChange(
      isEn
        ? `${turnAnnouncement}Welcome to Conjugueur, little genius! Card #${activeCardNum} (${
            modeCard === 'month' ? `Month: ${currentPair.monthEn}` : `Day: ${currentPair.dayEn}`
          }) — Verb: ${activeVerbEn}. Present tense only!`
        : `${turnAnnouncement}Bienvenue à la conjugaison petit génie ! Carte N° ${activeCardNum} (${
            modeCard === 'month' ? `Mois : ${currentPair.monthFr}` : `Jour : ${currentPair.dayFr}`
          }) — Verbe : ${activeVerbFr}. Au présent seulement !`
    );
  }, [
    pairIndex,
    modeCard,
    currentPair,
    activeCardNum,
    activeVerbFr,
    activeVerbEn,
    activePlayerIdx,
    players.length,
    isEn,
    onTontonSpeechChange,
    activePlayer.name,
    onActiveCardChange,
  ]);

  const handleChronoTick = (sec: number) => {
    setRemainingSec(sec);
  };

  // Read whole card
  const handleReadWholeCard = () => {
    playDjembeBeat();
    const txt = isEn
      ? `Month Card #${currentPair.monthCardNumber ?? 33}: ${currentPair.monthEn}, verb ${
          currentPair.verbEn
        }. Day Card #${currentPair.dayCardNumber ?? 45}: ${currentPair.dayEn}, verb ${
          currentPair.dayVerbEn || currentPair.verbEn
        }. Active Card #${activeCardNum}: conjugate ${activeVerbEn} in the present tense with ${
          currentPair.subjectEn
        }!`
      : `Carte Mois N° ${currentPair.monthCardNumber ?? 33} : ${currentPair.monthFr}, verbe ${
          currentPair.verbFr
        }. Carte Jour N° ${currentPair.dayCardNumber ?? 45} : ${currentPair.dayFr}, verbe ${
          currentPair.dayVerbFr || currentPair.verbFr
        }. Carte active N° ${activeCardNum} : conjugue ${activeVerbFr} au présent avec ${
          currentPair.subject
        } !`;
    onTontonSpeechChange(txt);
  };

  // Hint
  const handleAskHint = () => {
    setHintStep(1);
    playDjembeBeat();
    onTontonSpeechChange(isEn ? currentPair.hintEn : currentPair.hintFr);
  };

  // Answer
  const handleAskAnswer = () => {
    setHintStep(2);
    playDjembeBeat();
    onTontonSpeechChange(
      isEn
        ? `Card #${activeCardNum} — The present tense answer is: "${activeConjugationEn}" (${activeVerbEn})!`
        : `Carte N° ${activeCardNum} — La réponse au présent est : « ${activeConjugationFr} » (${activeVerbFr}) !`
    );
  };

  // Child voice input
  const handleChildVoiceInput = (transcript: string) => {
    const clean = transcript.toLowerCase();
    if (clean.includes('aide') || clean.includes('help') || clean.includes('indice') || clean.includes('hint')) {
      handleAskHint();
      return;
    }
    if (clean.includes('réponse') || clean.includes('reponse') || clean.includes('answer')) {
      handleAskAnswer();
      return;
    }
    if (clean.includes('lion') || clean.includes('rugissement')) {
      handleUseLionPower();
      return;
    }
    if (clean.includes('chouette') || clean.includes('owl') || clean.includes('sagesse')) {
      handleUseOwlPower();
      return;
    }
    if (clean.includes('paire') || clean.includes('correspond') || clean.includes('signal')) {
      handleSignalPair();
      return;
    }

    // Fill input and check conjugation
    setUserConjugationInput(transcript);
    const targetFr = activeConjugationFr.toLowerCase();
    const targetEn = activeConjugationEn.toLowerCase();
    if (clean.includes(targetFr) || targetFr.includes(clean) || clean.includes(targetEn)) {
      handleValidateConjugation(true);
    } else {
      onTontonSpeechChange(
        isEn
          ? `I heard: "${transcript}". Conjugate "${activeVerbEn}" in the present tense: "${currentPair.subjectEn} ..."`
          : `J'ai bien entendu : « ${transcript} ». Conjugue bien « ${activeVerbFr} » au présent : « ${currentPair.subject} ... »`
      );
    }
  };

  // Signal corresponding pair rule: +2 if signaled within first 30s (<=30s elapsed, remainingSec >= 30)
  const handleSignalPair = () => {
    if (pairSignaled) return;
    setPairSignaled(true);

    const elapsedSec = 60 - remainingSec;
    if (elapsedSec <= 30) {
      playSuccessChime();
      onSmileTrigger();
      confetti({ particleCount: 40, spread: 50 });
      onScoreUpdate(activePlayer.id, 2, false);
      updateTourScore(activePlayer.id, 2);
      onTontonSpeechChange(
        isEn
          ? `TRUE! Matching pair (${currentPair.monthEn} ⇄ ${currentPair.dayEn}) signaled within the first 30 seconds! +2 points for ${activePlayer.name}!`
          : `VRAI ! Paire correspondante (${currentPair.monthFr} ⇄ ${currentPair.dayFr}) signalée dans les 30 premières secondes ! +2 points pour ${activePlayer.name} !`
      );
    } else {
      onTontonSpeechChange(
        isEn
          ? `Pair signaled after the first 30 seconds. Good catch, keep conjugating in the present tense!`
          : `Paire signalée après les 30 premières secondes. Bien repéré, continue la conjugaison au présent !`
      );
    }
  };

  const updateTourScore = (playerId: string, delta: number) => {
    setScoresByTour((prev) => {
      const pScores = prev[playerId] || { T1: 0, T2: 0, T3: 0 };
      const currentTourKey = `T${tourIndex}` as 'T1' | 'T2' | 'T3';
      return {
        ...prev,
        [playerId]: {
          ...pScores,
          [currentTourKey]: Math.max(0, pScores[currentTourKey] + delta),
        },
      };
    });
  };

  const handleValidateConjugation = (isCorrect: boolean) => {
    if (hasEvaluated) return;
    setHasEvaluated(true);

    if (isCorrect) {
      celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
      onScoreUpdate(activePlayer.id, 1, true);
      updateTourScore(activePlayer.id, 1);
    } else {
      if (!pairSignaled) {
        onScoreUpdate(activePlayer.id, -2, false);
        updateTourScore(activePlayer.id, -2);
        onTontonSpeechChange(
          isEn
            ? `That is not correct and the pair was not signaled: -2 points. It is okay, try again, you can do it!`
            : `Ce n'est pas correct et la paire n'a pas été signalée : -2 points. Recommence, tu vas y arriver !`
        );
      } else {
        const encour = getBilingualEncouragement(
          isEn ? activeConjugationEn : activeConjugationFr,
          currentLanguage
        );
        onTontonSpeechChange(encour);
      }
    }
  };

  // SUPER POWER Lion (Section 13: change question for an equally easy one, +1 pt on answering, then discarded)
  const handleUseLionPower = () => {
    if (lionPowerUsed[activePlayer.id]) return;
    setLionPowerUsed((prev) => ({ ...prev, [activePlayer.id]: true }));
    setPairIndex((prev) => prev + 1);
    setPairSignaled(false);
    setUserConjugationInput('');
    setHasEvaluated(false);
    setHintStep(0);
    playDjembeBeat();
    onSmileTrigger();
    onTontonSpeechChange(
      isEn
        ? `SUPER POWER Lion activated by ${activePlayer.name}! Question replaced with a new equivalent question: answer correctly to earn +1 point (Lion card discarded).`
        : `SUPER POWER Lion activé par ${activePlayer.name} ! Question remplacée par une nouvelle question équivalente : réponds juste pour gagner +1 point (carte Lion défaussée).`
    );
  };

  // MAGIC Chouette Owl
  const handleUseOwlPower = () => {
    if (owlPowerUsed[activePlayer.id]) return;
    setOwlPowerUsed((prev) => ({ ...prev, [activePlayer.id]: true }));

    const opponents = players.filter((p) => p.id !== activePlayer.id);
    if (opponents.length > 0) {
      const topOpponent = opponents.reduce((prev, curr) => (curr.points > prev.points ? curr : prev), opponents[0]);
      if (topOpponent.points > 0) {
        onScoreUpdate(topOpponent.id, -1, false);
        updateTourScore(topOpponent.id, -1);
      }
      onScoreUpdate(activePlayer.id, 1, false);
      updateTourScore(activePlayer.id, 1);
      playSuccessChime();
      onSmileTrigger();
      onTontonSpeechChange(
        isEn
          ? `OWL WISDOM! ${activePlayer.name} steals 1 point from the strongest player (${topOpponent.name})!`
          : `SAGESSE DE LA CHOUETTE ! ${activePlayer.name} vole 1 point au plus fort (${topOpponent.name}) !`
      );
    } else {
      onScoreUpdate(activePlayer.id, 1, false);
      updateTourScore(activePlayer.id, 1);
      playSuccessChime();
      onSmileTrigger();
      onTontonSpeechChange(
        isEn
          ? `OWL WISDOM! +1 wisdom point for ${activePlayer.name}!`
          : `SAGESSE DE LA CHOUETTE ! +1 point de sagesse pour ${activePlayer.name} !`
      );
    }
  };

  const handleNextTurn = () => {
    setPairIndex((prev) => prev + 1);
    setModeCard((prev) => (prev === 'month' ? 'day' : 'month'));
    setPairSignaled(false);
    setUserConjugationInput('');
    setHasEvaluated(false);
    setHintStep(0);
    playRefereeWhistle();

    const nextPlayerIdx = (activePlayerIdx + 1) % players.length;
    setActivePlayerIdx(nextPlayerIdx);
    if (nextPlayerIdx === 0) {
      setTourIndex((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)));
    }
  };

  return (
    <div className="space-y-6">
      {/* S3 Header & Chrono with >= 30s rule */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="flex items-center gap-3 bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-black flex items-center justify-center shrink-0">
            S3
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-emerald-400">
              {isEn ? 'Conjugueur (7 to 16 years)' : 'Conjugueur (7 à 16 ans)'}
            </div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{isEn ? 'Tour' : 'Tour'} {tourIndex}/3 :</span>
              <span className="text-emerald-300 font-extrabold underline">{activePlayer.name}</span>
              <span className="text-xs bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-200">
                {activePlayer.points} pts
              </span>
            </div>
          </div>
        </div>

        <ChronoTimer initialSeconds={60} onTick={handleChronoTick} autoStart={false} />
      </div>

      {/* GROS BOUTONS AUDIO & MICRO POUR ENFANTS */}
      <TontonAudioAssistBar
        currentLanguage={currentLanguage}
        onAskTontonHint={handleAskHint}
        onAskTontonAnswer={handleAskAnswer}
        onReadWholeCard={handleReadWholeCard}
        onChildSpokeText={handleChildVoiceInput}
        hintStep={hintStep}
        suggestedChips={
          isEn
            ? [
                activeConjugationEn,
                'Pair signaled!',
                'Lion Roar!',
                'Owl Wisdom!',
                'Help me Tonton!',
              ]
            : [
                activeConjugationFr,
                'Paire signalée !',
                'Rugissement Lion !',
                'Sagesse Chouette !',
                'Aide-moi Tonton !',
              ]
        }
        contextHint={
          isEn
            ? `Conjugueur #${activeCardNum}: ${currentPair.subjectEn} + ${activeVerbEn}`
            : `Conjugueur N° ${activeCardNum} : ${currentPair.subject} + ${activeVerbFr}`
        }
        tontonSpeechText={currentSpeechText}
      />

      {/* Main Conjugueur Duel Card */}
      <div className="bg-stone-900 border-2 border-emerald-500/40 rounded-2xl p-6 shadow-2xl relative">
        {/* Official Correspondence Alert */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>
              {isEn ? 'Official Pair:' : 'Correspondance :'} N°{currentPair.monthCardNumber ?? 33}{' '}
              {formatBilingualMonth(currentPair.monthFr)} ⇄ N°{currentPair.dayCardNumber ?? 45}{' '}
              {formatBilingualDay(currentPair.dayFr)}
            </span>
          </div>

          <button
            type="button"
            disabled={pairSignaled}
            onClick={handleSignalPair}
            className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 shadow transition-all ${
              pairSignaled
                ? 'bg-emerald-800 text-emerald-200 cursor-default'
                : 'bg-amber-500 hover:bg-amber-400 text-stone-950 active:scale-95'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>
              {pairSignaled
                ? '✓ Paire Signalée'
                : isEn
                ? 'Signal Matching Pair (+2 if ≤30s)'
                : 'Signaler Paire (+2 si ≤30s)'}
            </span>
          </button>
        </div>

        {/* Card Display: Month (33-44) vs Day (45-56) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div
            onClick={() => setModeCard('month')}
            className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
              modeCard === 'month'
                ? 'border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-500/30'
                : 'border-stone-800 bg-stone-950/70 hover:border-emerald-500/40'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                {isEn ? 'Month Card' : 'Carte Mois'}
              </span>
              <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                N° {currentPair.monthCardNumber ?? pairIndex + 33}
              </span>
            </div>
            <div className="text-2xl font-black text-white">{currentPair.monthFr}</div>
            <div className="text-xs text-stone-300 font-semibold">English : {currentPair.monthEn}</div>
            <div className="mt-2 text-xs bg-stone-900/90 p-2 rounded border border-stone-800 text-emerald-200 space-y-0.5">
              <div>
                Verbe : <strong>{currentPair.verbFr}</strong> ({currentPair.verbEn})
              </div>
              {currentPair.monthExampleFr && (
                <div className="text-[11px] text-emerald-300/90">
                  Ex : « {currentPair.monthExampleFr} »
                </div>
              )}
            </div>
          </div>

          <div
            onClick={() => setModeCard('day')}
            className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
              modeCard === 'day'
                ? 'border-teal-400 bg-teal-950/40 ring-2 ring-teal-500/30'
                : 'border-stone-800 bg-stone-950/70 hover:border-teal-500/40'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-teal-400">
                {isEn ? 'Day Card' : 'Carte Jour'}
              </span>
              <span className="text-[10px] font-black bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded">
                N° {currentPair.dayCardNumber ?? pairIndex + 45}
              </span>
            </div>
            <div className="text-2xl font-black text-white">{currentPair.dayFr}</div>
            <div className="text-xs text-stone-300 font-semibold">English : {currentPair.dayEn}</div>
            <div className="mt-2 text-xs bg-stone-900/90 p-2 rounded border border-stone-800 text-teal-200 space-y-0.5">
              <div>
                Verbe : <strong>{currentPair.dayVerbFr || currentPair.verbFr}</strong> (
                {currentPair.dayVerbEn || currentPair.verbEn})
              </div>
              {currentPair.dayExampleFr && (
                <div className="text-[11px] text-teal-300/90">
                  Ex : « {currentPair.dayExampleFr} »
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Present Tense Conjugation Challenge */}
        <div className="bg-stone-950 rounded-xl border border-stone-800 p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
              {isEn
                ? `Present Tense Challenge — Card #${activeCardNum} (No future, no past!)`
                : `Défi Carte N° ${activeCardNum} : Conjuguer AU PRÉSENT SEULEMENT !`}
            </span>
            <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold">
              Sujet : {currentPair.subject} ({currentPair.subjectEn})
            </span>
          </div>

          <p className="text-base font-bold text-white mb-3">
            Conjugue « <span className="text-amber-300">{activeVerbFr}</span> » ({activeVerbEn}) avec «{' '}
            {currentPair.subject} » :
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={userConjugationInput}
              onChange={(e) => setUserConjugationInput(e.target.value)}
              disabled={hasEvaluated}
              placeholder={`Écris ta réponse ou parle au micro (ex: ${activeConjugationFr})...`}
              className="flex-1 bg-stone-900 border border-stone-700 focus:border-emerald-400 rounded-lg px-3 py-2 text-white font-medium text-sm focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-stone-800">
            <div className="text-xs text-stone-400 font-medium">
              Attendu : <strong className="text-emerald-300">{activeConjugationFr}</strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={hasEvaluated}
                onClick={() => handleValidateConjugation(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-1.5 rounded-lg text-xs flex items-center gap-1.5 shadow transition-all active:scale-95 disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>Juger VRAI (+1)</span>
              </button>

              <button
                type="button"
                disabled={hasEvaluated}
                onClick={() => handleValidateConjugation(false)}
                className="bg-red-900/80 hover:bg-red-800 text-red-200 border border-red-500/40 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-all disabled:opacity-50"
              >
                <X className="w-4 h-4" />
                <span>Juger FAUX</span>
              </button>
            </div>
          </div>
        </div>

        {/* Super Powers Section */}
        <div className="bg-stone-950/70 border border-amber-500/30 rounded-xl p-3.5 mb-6">
          <div className="text-xs font-black uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Pouvoirs Magiques (Usage Unique) :</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={Boolean(lionPowerUsed[activePlayer.id])}
              onClick={handleUseLionPower}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
                lionPowerUsed[activePlayer.id]
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                  : 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-stone-950 font-black shadow'
              }`}
            >
              <span className="text-base">🦁</span>
              <span>
                SUPER POWER Lion {lionPowerUsed[activePlayer.id] ? '(Défaussée)' : '(Changer question & +1 pt)'}
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(owlPowerUsed[activePlayer.id])}
              onClick={handleUseOwlPower}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
                owlPowerUsed[activePlayer.id]
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                  : 'bg-gradient-to-r from-indigo-700 to-purple-700 hover:from-indigo-600 hover:to-purple-600 text-white font-bold shadow'
              }`}
            >
              <Feather className="w-4 h-4 text-indigo-300" />
              <span>
                MAGIC Chouette Owl {owlPowerUsed[activePlayer.id] ? '(Utilisé)' : '(Voler 1 pt)'}
              </span>
            </button>
          </div>
        </div>

        {/* Official Scoreboard Table (T1, T2, T3, Total J1-J4) */}
        <div className="bg-stone-950 rounded-xl border border-stone-800 p-3.5">
          <div className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 mb-2">
            <Table className="w-3.5 h-3.5" />
            <span>Tableau des Scores (T1, T2, T3, Total)</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-stone-800 text-amber-400">
                  <th className="py-1 px-2">Joueur</th>
                  <th className="py-1 px-2">T1</th>
                  <th className="py-1 px-2">T2</th>
                  <th className="py-1 px-2">T3</th>
                  <th className="py-1 px-2 font-bold text-white">Total</th>
                </tr>
              </thead>
              <tbody>
                {players.map((p) => {
                  const pT = scoresByTour[p.id] || { T1: 0, T2: 0, T3: 0 };
                  const total = pT.T1 + pT.T2 + pT.T3;
                  return (
                    <tr key={p.id} className="border-b border-stone-800/50 hover:bg-stone-900/50">
                      <td className="py-1.5 px-2 font-bold text-white">{p.name}</td>
                      <td className="py-1.5 px-2 font-mono text-stone-300">{pT.T1}</td>
                      <td className="py-1.5 px-2 font-mono text-stone-300">{pT.T2}</td>
                      <td className="py-1.5 px-2 font-mono text-stone-300">{pT.T3}</td>
                      <td className="py-1.5 px-2 font-mono font-black text-amber-400">{total} pts</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Turn Navigation Footer */}
        {hasEvaluated && (
          <div className="mt-6 pt-4 border-t border-stone-800 flex justify-end">
            <button
              type="button"
              onClick={handleNextTurn}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
            >
              <span>Tour Suivant / Next Turn</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
