import React, { useState, useEffect, useMemo } from 'react';
import { S1_CARDS } from '../data/seriesData';
import { S1Card, Player, Language } from '../types';
import { ChronoTimer } from './ChronoTimer';
import { TontonAudioAssistBar } from './TontonAudioAssistBar';
import { shuffleArray, formatBilingualObject, UI_STRINGS } from '../utils/bilingual';
import { Sparkles, HelpCircle, Check, X, BookOpen, Volume2, ArrowRight, Swords, Trash2, ShieldCheck } from 'lucide-react';
import { playSuccessChime, playDjembeBeat, playRefereeWhistle, faireParlerTonton } from '../utils/audio';
import { celebrateGoodAnswer, getBilingualEncouragement, getDuelBilingualVerdict, getNextBilingualBravo, triggerJoyAnimation } from '../utils/congratulations';
import confetti from 'canvas-confetti';
import { HistoireVraieModal } from './HistoireVraieModal';
import { demanderHistoireVraie, HistoireVraie } from '../utils/bibliothequeTotale';

interface GameS1Props {
  players: Player[];
  currentLanguage: Language;
  onScoreUpdate: (playerId: string, deltaPoints: number, wonCard?: boolean) => void;
  onTontonSpeechChange: (text: string) => void;
  onSmileTrigger: () => void;
  currentSpeechText?: string;
  onActiveCardChange?: (cardName: string) => void;
}

export const GameS1Decouverte: React.FC<GameS1Props> = ({
  players,
  currentLanguage,
  onScoreUpdate,
  onTontonSpeechChange,
  onSmileTrigger,
  currentSpeechText,
  onActiveCardChange,
}) => {
  const [cardIndex, setCardIndex] = useState(0);
  const [spellingActive, setSpellingActive] = useState(false);
  const [storyActive, setStoryActive] = useState(false);
  const [storyTimeLeft, setStoryTimeLeft] = useState(15);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);
  const [discardPileCount, setDiscardPileCount] = useState(0);
  const [histoireVraie, setHistoireVraie] = useState<HistoireVraie | null>(null);
  const [isHistoireModalOpen, setIsHistoireModalOpen] = useState(false);

  // Solo mode state
  const [soloSelectedOption, setSoloSelectedOption] = useState<string | null>(null);
  const [soloHasAnswered, setSoloHasAnswered] = useState(false);

  // Duel mode state
  const [duelStage, setDuelStage] = useState<'turn_j1' | 'turn_j2' | 'evaluated'>('turn_j1');
  const [j1Option, setJ1Option] = useState<string | null>(null);
  const [j2Option, setJ2Option] = useState<string | null>(null);
  const [duelResult, setDuelResult] = useState<{
    winnerName: string | null;
    isTie: boolean;
    isDiscard: boolean;
    speechAnnouncement: string;
  } | null>(null);

  const isMulti = players.length > 1;
  const p1 = players[0] || { id: 'j1', name: 'Joueur 1', age: 4, points: 0, cardsWon: 0 };
  const p2 = players[1] || { id: 'j2', name: 'Joueur 2', age: 6, points: 0, cardsWon: 0 };

  const currentCard = S1_CARDS[cardIndex % S1_CARDS.length];
  const activePlayer = !isMulti ? p1 : duelStage === 'turn_j1' ? p1 : p2;
  const isEn = currentLanguage === 'en';

  // SHUFFLE ALÉATOIRE : Les réponses sont mélangées au hasard pour chaque carte
  const shuffledOptions = useMemo(() => {
    return shuffleArray(currentCard.options);
  }, [cardIndex, currentCard]);

  // Suggested voice chips for modal
  const suggestedChips = useMemo(() => {
    return shuffledOptions.concat(['Aide-moi Tonton !', 'Raconte Tonton (15 sec)']);
  }, [shuffledOptions]);

  // Initial referee announcement strictly in chosen language
  useEffect(() => {
    setHintStep(0);
    onActiveCardChange?.(`${currentCard.title} (${currentCard.titleEn})`);
    const turnAnnouncement = isMulti
      ? isEn
        ? `${activePlayer.name}, it is your turn! `
        : `C'est à ${activePlayer.name} de jouer ! `
      : '';

    const speech = isEn
      ? `${turnAnnouncement}Hello little genius! It is Tonton Génie! What do you see on your card? It is ${currentCard.titleEn}!`
      : `${turnAnnouncement}Coucou petit génie ! C’est Tonton Génie ! Que vois-tu sur ta carte ? C'est ${currentCard.title} !`;

    onTontonSpeechChange(speech);
  }, [cardIndex, duelStage, isMulti, isEn, onTontonSpeechChange, currentCard, activePlayer.name, onActiveCardChange]);

  // Mini story 15s timer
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

  // Read whole card strictly in chosen language
  const handleReadWholeCard = () => {
    playDjembeBeat();
    const promptText = isEn
      ? `${currentCard.titleEn}. ${currentCard.cardDescriptionEn} Question: ${currentCard.questionEn}`
      : `${currentCard.title}. ${currentCard.cardDescriptionFr} Question : ${currentCard.question}`;
    onTontonSpeechChange(promptText);
    faireParlerTonton(promptText, isEn ? 'en-US' : 'fr-FR');
  };

  // Ask Tonton Genie 1st click: Hint strictly in chosen language
  const handleAskHint = () => {
    setHintStep(1);
    playDjembeBeat();
    const hintText = isEn ? currentCard.hintEn : currentCard.hintFr;
    onTontonSpeechChange(hintText);
  };

  // Ask Tonton Genie 2nd click: Exact answer strictly in chosen language
  const handleAskAnswer = () => {
    setHintStep(2);
    playDjembeBeat();
    const answerText = isEn
      ? `The correct answer is: ${currentCard.answerEn}!`
      : `La bonne réponse est : ${currentCard.answer} !`;
    onTontonSpeechChange(answerText);
  };

  // Handle Child speaking through the microphone
  const handleChildVoiceInput = (transcript: string, childIsEnglish: boolean) => {
    const clean = transcript.toLowerCase();
    if (clean.includes('aide') || clean.includes('help') || clean.includes('indice') || clean.includes('hint')) {
      handleAskHint();
      return;
    }
    if (clean.includes('raconte') || clean.includes('story') || clean.includes('histoire')) {
      handleAskStory();
      return;
    }
    if (clean.includes('réponse') || clean.includes('answer')) {
      handleAskAnswer();
      return;
    }

    // If child names the animal/object on card (e.g. "okapi", "tam-tam", "lion")
    if (
      clean.includes(currentCard.title.toLowerCase()) ||
      clean.includes(currentCard.titleEn.toLowerCase())
    ) {
      handleOptionSelect(currentCard.answer);
      return;
    }

    // Check if transcript matches any option
    const matchedOpt = shuffledOptions.find((opt) => clean.includes(opt.toLowerCase().slice(0, 5)) || opt.toLowerCase().includes(clean));
    if (matchedOpt) {
      handleOptionSelect(matchedOpt);
      return;
    }

    // Stay strictly in the chosen language
    if (isEn) {
      onTontonSpeechChange(
        `I hear you! Look at your card and tap the right answer for ${currentCard.titleEn}!`
      );
    } else {
      onTontonSpeechChange(
        `Bien sûr mon champion, je t'aide ! Touche la bonne réponse pour ${currentCard.title} !`
      );
    }
  };

  const handleSpellAssistance = () => {
    setSpellingActive(true);
    playDjembeBeat();
    onTontonSpeechChange(
      isEn
        ? `Say it with Tonton in your joyful voice: ${currentCard.titleEn}!`
        : `Répète avec Tonton avec ta voix joyeuse : ${currentCard.syllables} !`
    );
  };

  // Quand le joueur demande une histoire vraie sur la carte
  async function quandJoueurDemandeHistoire(sujet: string, categorie = 'animal') {
    playDjembeBeat();
    setStoryActive(true);
    setStoryTimeLeft(15);
    try {
      const histoire = await demanderHistoireVraie(sujet, categorie, currentLanguage);
      setHistoireVraie(histoire);
      setIsHistoireModalOpen(true);
    } catch (e) {
      console.warn('Erreur demande histoire vraie S1:', e);
    }
  }

  const handleAskStory = () => {
    quandJoueurDemandeHistoire(currentCard.title, 'animal');
  };

  // Option selection handler
  const handleOptionSelect = (opt: string) => {
    if (!isMulti) {
      // SOLO MODE: Immediate evaluation
      if (soloHasAnswered) return;
      setSoloSelectedOption(opt);
      setSoloHasAnswered(true);

      const isCorrect = opt === currentCard.answer;
      if (isCorrect) {
        const pointsWon = currentCard.isDoublon ? 2 : 1;
        onScoreUpdate(p1.id, pointsWon, true);
        celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
      } else {
        const enc = getBilingualEncouragement(isEn ? currentCard.hintEn : currentCard.hintFr, currentLanguage);
        onTontonSpeechChange(enc);
        faireParlerTonton(enc, isEn ? 'en-US' : 'fr-FR');
      }
      return;
    }

    // DUEL MODE (J1 vs J2): Tonton Génie = vrai arbitre, n'accepte pas tout de suite !
    if (duelStage === 'turn_j1') {
      setJ1Option(opt);
      setDuelStage('turn_j2');
      playDjembeBeat();

      const waitMsg = isEn
        ? `I heard ${p1.name}, now I am waiting for ${p2.name}!`
        : `J'ai entendu ${p1.name}, j'attends ${p2.name} !`;
      onTontonSpeechChange(waitMsg);
      faireParlerTonton(waitMsg, isEn ? 'en-US' : 'fr-FR');
    } else if (duelStage === 'turn_j2') {
      setJ2Option(opt);
      setDuelStage('evaluated');

      const j1Correct = j1Option === currentCard.answer;
      const j2Correct = opt === currentCard.answer;
      const pointsWon = currentCard.isDoublon ? 2 : 1;

      if (j1Correct && !j2Correct) {
        triggerJoyAnimation(onSmileTrigger);
        onScoreUpdate(p1.id, pointsWon, true);

        const announcement = getDuelBilingualVerdict(p1.name, p2.name, currentLanguage);
        setDuelResult({
          winnerName: p1.name,
          isTie: false,
          isDiscard: false,
          speechAnnouncement: announcement,
        });
        onTontonSpeechChange(announcement);
        faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
      } else if (!j1Correct && j2Correct) {
        triggerJoyAnimation(onSmileTrigger);
        onScoreUpdate(p2.id, pointsWon, true);

        const announcement = getDuelBilingualVerdict(p2.name, p1.name, currentLanguage);
        setDuelResult({
          winnerName: p2.name,
          isTie: false,
          isDiscard: false,
          speechAnnouncement: announcement,
        });
        onTontonSpeechChange(announcement);
        faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
      } else if (j1Correct && j2Correct) {
        triggerJoyAnimation(onSmileTrigger);
        onScoreUpdate(p1.id, pointsWon, true);
        onScoreUpdate(p2.id, pointsWon, true);

        const announcement = isEn
          ? `Bravo to both! Both players answered correctly! A point for both champions! ${getNextBilingualBravo('en')}`
          : `Bravo aux deux ! Point pour les deux champions ! ${getNextBilingualBravo('fr')}`;
        setDuelResult({
          winnerName: `${p1.name} & ${p2.name}`,
          isTie: true,
          isDiscard: false,
          speechAnnouncement: announcement,
        });
        onTontonSpeechChange(announcement);
        faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
      } else {
        playRefereeWhistle();
        setDiscardPileCount((prev) => prev + 1);

        const announcement = isEn
          ? `Nobody succeeded, the card goes to the discard pile! ${getBilingualEncouragement(undefined, 'en')}`
          : `Personne n'a réussi, la carte doit entrer dans la défausse ! ${getBilingualEncouragement(undefined, 'fr')}`;
        setDuelResult({
          winnerName: null,
          isTie: false,
          isDiscard: true,
          speechAnnouncement: announcement,
        });
        onTontonSpeechChange(announcement);
        faireParlerTonton(announcement, isEn ? 'en-US' : 'fr-FR');
      }
    }
  };

  const handleNextCard = () => {
    setCardIndex((prev) => prev + 1);
    setSoloSelectedOption(null);
    setSoloHasAnswered(false);
    setDuelStage('turn_j1');
    setJ1Option(null);
    setJ2Option(null);
    setDuelResult(null);
    setSpellingActive(false);
    setStoryActive(false);
    setHintStep(0);
    playRefereeWhistle();
  };

  return (
    <div className="space-y-6">
      {/* Official S1 Bar & 60s Chrono */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="flex items-center gap-3 bg-amber-950/60 border border-amber-500/30 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 font-black flex items-center justify-center shrink-0">
            S1
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-amber-400">
              {isEn ? 'Afri Genie Discovery (2 to 7 years)' : 'Afri Génie Découverte (2 à 7 ans)'}
            </div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{isEn ? 'Player turn:' : 'Tour de :'}</span>
              <span className="text-amber-300 font-extrabold underline">{activePlayer.name}</span>
              <span className="text-xs bg-amber-500/20 px-2 py-0.5 rounded text-amber-200">
                {activePlayer.points} pts
              </span>
            </div>
          </div>
        </div>

        <ChronoTimer initialSeconds={60} autoStart={false} />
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
                  : j1Option !== null
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                  : 'bg-stone-800 text-stone-400'
              }`}
            >
              <span>1. {p1.name}</span>
              {j1Option !== null && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </div>

            <span className="text-stone-500">➔</span>

            <div
              className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 ${
                duelStage === 'turn_j2'
                  ? 'bg-amber-400 text-stone-950 shadow animate-pulse'
                  : j2Option !== null
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                  : 'bg-stone-800 text-stone-400'
              }`}
            >
              <span>2. {p2.name}</span>
              {j2Option !== null && <Check className="w-3.5 h-3.5 text-emerald-400" />}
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

      {/* GROS BOUTONS AUDIO & MICRO POUR ENFANTS QUI NE SAVENT PAS LIRE */}
      <TontonAudioAssistBar
        currentLanguage={currentLanguage}
        onAskTontonHint={handleAskHint}
        onAskTontonAnswer={handleAskAnswer}
        onReadWholeCard={handleReadWholeCard}
        onChildSpokeText={handleChildVoiceInput}
        hintStep={hintStep}
        suggestedChips={suggestedChips}
        contextHint={`Découverte : ${currentCard.title}`}
        tontonSpeechText={currentSpeechText}
      />

      {/* Main S1 Flashcard */}
      <div className="bg-stone-900 border-2 border-amber-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Card Header info */}
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-stone-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            {currentCard.letter && (
              <span
                className="w-7 h-7 rounded-full border border-white/50 flex items-center justify-center font-black text-xs text-white shadow"
                style={{ backgroundColor: currentCard.colorHex }}
              >
                {currentCard.letter}
              </span>
            )}
            <span className="text-xs font-bold text-stone-300 uppercase">
              {currentCard.category} / {currentCard.categoryEn} • {currentCard.colorName} / {currentCard.colorNameEn}
              {currentCard.displayedCount !== undefined ? ` • Chiffre imprimé : ${currentCard.displayedCount}` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {currentCard.isDoublon && (
              <span className="bg-gradient-to-r from-red-600 to-amber-600 text-white text-[11px] font-black uppercase px-2.5 py-1 rounded-full animate-pulse shadow">
                ★ DOUBLON ({currentCard.doublonCode}) · DOUBLE POINT (+2 PTS) ★
              </span>
            )}
            {currentCard.isTrap && (
              <span className="bg-purple-700 text-white text-[11px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                🕵️ CARTE PIÈGE — COMPTE LES OBJETS ENTIERS !
              </span>
            )}
          </div>
        </div>

        {/* Big Card Visual Subject - Tap to listen */}
        <div
          onClick={handleReadWholeCard}
          className="cursor-pointer text-center py-4 bg-stone-950/70 hover:bg-stone-950 rounded-xl border border-stone-800/80 mb-6 transition-all group"
          title="Touche la carte pour l'écouter / Tap card to listen"
        >
          <div className="flex items-center justify-center gap-2 text-[11px] text-amber-400 font-bold mb-1">
            <Volume2 className="w-3.5 h-3.5 group-hover:scale-125 transition-transform" />
            <span>{isEn ? 'Tap to listen to card' : 'Touche l’image pour écouter'}</span>
          </div>

          <h3 className="text-3xl md:text-5xl font-black text-amber-100 tracking-wide font-serif">
            {currentCard.title}
          </h3>
          <p className="text-amber-400/90 text-sm font-semibold mt-1">
            English : {currentCard.titleEn}
          </p>

          <p className="text-xs md:text-sm text-stone-300 mt-2 font-medium">
            {currentCard.environment} ({currentCard.environmentEn})
          </p>

          {/* Interactive Conteuse tools: Letter by letter & 15s Story */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-4 pt-4 border-t border-stone-800">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSpellAssistance();
              }}
              className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isEn ? `Spell (${currentCard.syllables})` : `Épeler (${currentCard.syllables})`}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAskStory();
              }}
              disabled={storyActive}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-black px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all disabled:opacity-50 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {storyActive
                  ? `${isEn ? 'Story playing' : 'Raconte en cours'} (${storyTimeLeft}s)`
                  : isEn
                  ? 'Tell story (15s)'
                  : 'Raconte Tonton (15s)'}
              </span>
            </button>
          </div>

          {/* Syllables assistance banner */}
          {spellingActive && (
            <div className="mt-3 inline-block bg-amber-400 text-stone-950 font-black text-base px-4 py-1.5 rounded-xl animate-pulse shadow-md">
              🗣️ {currentCard.syllables} !
            </div>
          )}
        </div>

        {/* Question Prompt in French and English */}
        <div className="space-y-1 mb-5">
          <p className="text-base md:text-lg font-bold text-white">
            🇫🇷 {currentCard.question}
          </p>
          <p className="text-sm md:text-base text-stone-300 font-medium">
            🇬🇧 {currentCard.questionEn}
          </p>
        </div>

        {/* Options (SHUFFLED RANDOMLY) */}
        <div className="space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-stone-400 flex items-center justify-between">
            <span>
              {!isMulti
                ? isEn
                  ? 'Choose your answer:'
                  : 'Choisis ta réponse :'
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

          <div className="grid grid-cols-1 gap-2.5">
            {shuffledOptions.map((opt, i) => {
              const isSelectedSolo = soloSelectedOption === opt;
              const isRight = opt === currentCard.answer;

              let btnStyle = 'bg-stone-950 hover:bg-stone-850 border-stone-800 text-white';

              if (!isMulti && soloHasAnswered) {
                if (isRight) {
                  btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-2 ring-emerald-500/50';
                } else if (isSelectedSolo) {
                  btnStyle = 'bg-stone-800 border-stone-700 text-stone-400';
                }
              }

              if (isMulti && duelStage === 'evaluated') {
                if (isRight) {
                  btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-2 ring-emerald-500/50';
                } else if (opt === j1Option || opt === j2Option) {
                  btnStyle = 'bg-red-950/60 border-red-500/50 text-red-200';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  disabled={
                    (!isMulti && soloHasAnswered) ||
                    (isMulti && duelStage === 'evaluated')
                  }
                  onClick={() => handleOptionSelect(opt)}
                  className={`w-full p-3.5 rounded-xl border text-left font-semibold text-sm transition-all flex items-center justify-between gap-3 shadow ${btnStyle} active:scale-95 disabled:opacity-60 cursor-pointer`}
                >
                  <span className="leading-snug">{opt}</span>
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
                    <span>DÉFAUSSE AFRI GÉNIE DÉCOUVERTE</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>VERDICT DE TONTON GÉNIE</span>
                  </>
                )}
              </span>
              <span className="text-xs font-mono font-bold">
                Bonne réponse : {currentCard.answer}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-black/40 p-2.5 rounded-lg">
              <div>
                <span className="font-bold text-white">{p1.name} :</span>{' '}
                <span>{j1Option}</span>{' '}
                {j1Option === currentCard.answer ? (
                  <span className="text-emerald-400 font-bold">✓ (VRAI)</span>
                ) : (
                  <span className="text-red-400 font-bold">✗ (FAUX)</span>
                )}
              </div>
              <div>
                <span className="font-bold text-white">{p2.name} :</span>{' '}
                <span>{j2Option}</span>{' '}
                {j2Option === currentCard.answer ? (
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

        {/* Trap verification explanation AFTER player answers */}
        {currentCard.isTrap && currentCard.trapNoteFr && ((!isMulti && soloHasAnswered) || (isMulti && duelStage === 'evaluated')) && (
          <div className="mt-4 p-3 rounded-xl bg-purple-950/60 border border-purple-500/40 text-xs text-purple-200">
            <strong className="text-purple-300 uppercase">Vérification Carte Piège : </strong>
            {isEn ? currentCard.trapNoteEn || currentCard.trapNoteFr : currentCard.trapNoteFr}
          </div>
        )}

        {/* Next Card Footer */}
        {((!isMulti && soloHasAnswered) || (isMulti && duelStage === 'evaluated')) && (
          <div className="mt-6 pt-4 border-t border-stone-800 flex justify-end">
            <button
              type="button"
              onClick={handleNextCard}
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <span>{isEn ? 'Next Card' : 'Carte Suivante'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Écran Histoire Vraie (QI 180 - Programme National RDC) */}
      <HistoireVraieModal
        isOpen={isHistoireModalOpen}
        onClose={() => setIsHistoireModalOpen(false)}
        histoire={histoireVraie}
        currentLanguage={currentLanguage}
      />
    </div>
  );
};
