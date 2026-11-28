import React, { useState, useEffect } from 'react';
import { S4_PERTURBATIONS } from '../data/seriesData';
import { PerturbationCard, Player, Language } from '../types';
import { ChronoTimer } from './ChronoTimer';
import { TontonAudioAssistBar } from './TontonAudioAssistBar';
import { formatBilingualNumber, UI_STRINGS } from '../utils/bilingual';
import { ShieldCheck, Sparkles, RefreshCw, Eye, ArrowRight, Award } from 'lucide-react';
import { playSuccessChime, playDjembeBeat, playRefereeWhistle } from '../utils/audio';
import { celebrateGoodAnswer, triggerJoyAnimation } from '../utils/congratulations';
import confetti from 'canvas-confetti';

interface GameS4Props {
  players: Player[];
  currentLanguage: Language;
  onScoreUpdate: (playerId: string, deltaPoints: number, wonCard?: boolean) => void;
  onTontonSpeechChange: (text: string) => void;
  onSmileTrigger: () => void;
  currentSpeechText?: string;
  onActiveCardChange?: (cardName: string) => void;
}

export const GameS4Alfavaleur: React.FC<GameS4Props> = ({
  players,
  currentLanguage,
  onScoreUpdate,
  onTontonSpeechChange,
  onSmileTrigger,
  currentSpeechText,
  onActiveCardChange,
}) => {
  const [cardIdx, setCardIdx] = useState(0);
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'village' | 'odec' | 'recycle'>('village');
  const [odecStep, setOdecStep] = useState<number>(1);
  const [capturedVillages, setCapturedVillages] = useState<number>(0);
  const [concluded, setConcluded] = useState(false);
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0);
  const [playerOdecDetect, setPlayerOdecDetect] = useState('');
  const [playerOdecExplain, setPlayerOdecExplain] = useState('');
  const [playerOdecCorrect, setPlayerOdecCorrect] = useState('');
  const [revealedOdec, setRevealedOdec] = useState<{ detect: boolean; explain: boolean; correct: boolean }>({
    detect: false,
    explain: false,
    correct: false,
  });

  const currentPerturbation = S4_PERTURBATIONS[cardIdx % S4_PERTURBATIONS.length];
  const activePlayer = players[activePlayerIdx % players.length];
  const isEn = currentLanguage === 'en';
  const printedEnglishNumber = currentPerturbation.printedNumberEn || currentPerturbation.numberEn;

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const currLetterIdx = alphabet.indexOf(currentPerturbation.letter);
  const nextLetter = alphabet[(currLetterIdx + 1) % 26];

  const resetOdecState = () => {
    setOdecStep(1);
    setHintStep(0);
    setPlayerOdecDetect('');
    setPlayerOdecExplain('');
    setPlayerOdecCorrect('');
    setRevealedOdec({ detect: false, explain: false, correct: false });
  };

  useEffect(() => {
    setHintStep(0);
    onActiveCardChange?.(
      isEn
        ? `Card #${currentPerturbation.number} (${currentPerturbation.letter})`
        : `Carte N° ${currentPerturbation.number} (${currentPerturbation.letter})`
    );
    const turnAnnouncement =
      players.length > 1
        ? isEn
          ? `It is ${activePlayer.name}'s turn! `
          : `C'est à ${activePlayer.name} de jouer ! `
        : '';

    onTontonSpeechChange(
      isEn
        ? `${turnAnnouncement}Welcome to Alfa Valeur, little genius! Card #${
            currentPerturbation.number
          } — Letter shown: ${currentPerturbation.letter}, Number written: ${printedEnglishNumber}. Look closely to see if there is a trap!`
        : `${turnAnnouncement}Bienvenue à l'exercice du leader de la valeur petit génie ! Carte N° ${
            currentPerturbation.number
          } — Lettre affichée : ${currentPerturbation.letter}, Nombre écrit : ${printedEnglishNumber}. Observe bien s'il y a un piège !`
    );
  }, [
    cardIdx,
    activePlayerIdx,
    players.length,
    currentPerturbation,
    printedEnglishNumber,
    isEn,
    onTontonSpeechChange,
    activePlayer.name,
    onActiveCardChange,
  ]);

  // Read whole card (as printed, without spoiling the trap!)
  const handleReadWholeCard = () => {
    playDjembeBeat();
    const text = isEn
      ? currentPerturbation.cardSceneDescEn ||
        `Card #${currentPerturbation.number}: Letter ${currentPerturbation.letter}, Number written ${printedEnglishNumber}. Displayed value: ${currentPerturbation.goodValueEn}. Look closely to see if there is an anomaly!`
      : currentPerturbation.cardSceneDescFr ||
        `Carte N° ${currentPerturbation.number} : Lettre ${currentPerturbation.letter}, Nombre écrit ${printedEnglishNumber}. Valeur affichée : ${currentPerturbation.goodValue}. Observe bien s'il y a une anomalie !`;
    onTontonSpeechChange(text);
  };

  // Hint
  const handleAskHint = () => {
    setHintStep(1);
    playDjembeBeat();
    onTontonSpeechChange(isEn ? currentPerturbation.hintEn : currentPerturbation.hintFr);
  };

  // Answer (only when player explicitly taps "Réponse" / asks for it)
  const handleAskAnswer = () => {
    setHintStep(2);
    playDjembeBeat();
    onTontonSpeechChange(
      isEn
        ? `Anomaly detected: ${currentPerturbation.perturbationEn}. Correction: ${currentPerturbation.correctionEn}`
        : `Anomalie détectée : ${currentPerturbation.perturbation}. Correction : ${currentPerturbation.correction}`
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
    if ((clean.includes('lettre') || clean.includes('letter')) && clean.includes(nextLetter.toLowerCase())) {
      onTontonSpeechChange(
        isEn
          ? `Great job little champion! The next letter after ${currentPerturbation.letter} is "${nextLetter}".`
          : `Bravo petit champion ! La lettre suivante après ${currentPerturbation.letter} est bien « ${nextLetter} ».`
      );
      return;
    }
    if (activeTab === 'odec') {
      if (odecStep === 2) {
        setPlayerOdecDetect(transcript);
      } else if (odecStep === 3) {
        setPlayerOdecExplain(transcript);
      } else if (odecStep === 4) {
        setPlayerOdecCorrect(transcript);
      }
      onTontonSpeechChange(
        isEn
          ? `I noted your answer: "${transcript}". Click "Check with Tonton" to compare!`
          : `J'ai bien noté ta réponse : « ${transcript} ». Clique sur « Vérifier avec Tonton » pour comparer !`
      );
      return;
    }
    onTontonSpeechChange(
      isEn
        ? `I heard: "${transcript}". Open the O.D.E.C. Procedure tab to detect, explain, and correct the anomaly!`
        : `J'ai bien entendu : « ${transcript} ». Ouvre l'onglet Procédure O.D.E.C. pour détecter, expliquer et corriger l'anomalie !`
    );
  };

  // ACTION 1: Lettre Suivante (+1 point)
  const handleNextLetterAction = () => {
    celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
    onScoreUpdate(activePlayer.id, 1, false);
  };

  // ACTION 2: Défi Logique (+2 points + Capture Village)
  const handleLogicChallenge = () => {
    celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
    onScoreUpdate(activePlayer.id, 2, true);
    setCapturedVillages((prev) => prev + 1);
  };

  // ACTION 3: O.D.E.C. step progression without spoiling ahead of player
  const handleVerifyCurrentOdecStep = () => {
    playDjembeBeat();
    if (odecStep === 2) {
      setRevealedOdec((prev) => ({ ...prev, detect: true }));
      onTontonSpeechChange(
        isEn
          ? `Detection Check: ${currentPerturbation.perturbationEn}.`
          : `Vérification Détection : ${currentPerturbation.perturbation}.`
      );
    } else if (odecStep === 3) {
      setRevealedOdec((prev) => ({ ...prev, explain: true }));
      onTontonSpeechChange(
        isEn
          ? `Explanation Check: ${currentPerturbation.explanationEn}`
          : `Vérification Explication : ${currentPerturbation.explanation}`
      );
    } else if (odecStep === 4) {
      if (!revealedOdec.correct) {
        setRevealedOdec((prev) => ({ ...prev, correct: true }));
        celebrateGoodAnswer(onTontonSpeechChange, onSmileTrigger, undefined, currentLanguage);
        onScoreUpdate(activePlayer.id, 2, true);
        setCapturedVillages((prev) => prev + 1);
      }
    }
  };

  const handleAdvanceODEC = () => {
    if (odecStep < 4) {
      const nextStep = odecStep + 1;
      setOdecStep(nextStep);
      playDjembeBeat();
      if (nextStep === 2) {
        onTontonSpeechChange(
          isEn
            ? `Step 2 — Detect: Your turn to observe! What anomaly or contradiction do you see on Card #${currentPerturbation.number}?`
            : `Étape 2 — Détecter : À toi d'observer ! Quelle anomalie ou contradiction vois-tu sur la carte N° ${currentPerturbation.number} ?`
        );
      } else if (nextStep === 3) {
        onTontonSpeechChange(
          isEn
            ? `Step 3 — Explain: Explain in your own words why this is an error or a trap!`
            : `Étape 3 — Expliquer : Explique avec tes mots pourquoi c'est une erreur ou un piège !`
        );
      } else if (nextStep === 4) {
        onTontonSpeechChange(
          isEn
            ? `Step 4 — Correct: Propose your complete correction to restore truth and value!`
            : `Étape 4 — Corriger : Propose ta correction complète pour rétablir la vérité et la valeur !`
        );
      }
    } else {
      handleVerifyCurrentOdecStep();
    }
  };

  const handleRecycle = () => {
    playRefereeWhistle();
    setCardIdx((prev) => prev + 1);
    resetOdecState();
    onTontonSpeechChange(
      isEn
        ? `Cards recycled and renewed (0 points). The game continues!`
        : `Cartes recyclées et renouvelées (0 point). Le jeu continue !`
    );
  };

  const handleNextTurn = () => {
    setCardIdx((prev) => prev + 1);
    resetOdecState();
    setActivePlayerIdx((prev) => (prev + 1) % players.length);
    playRefereeWhistle();
  };

  const handleFinishGame = () => {
    setConcluded(true);
    playRefereeWhistle();
    playDjembeBeat();
    onSmileTrigger();
    confetti({ particleCount: 100, spread: 100 });
    const winner = players.reduce((prev, curr) => (curr.points > prev.points ? curr : prev), players[0]);
    onTontonSpeechChange(
      isEn
        ? `Glory to the new Master of Value! No cards remaining! ${winner.name} is officially crowned Master of Value of Afri Génie with ${winner.points} Wisdom Points!`
        : `Gloire au nouveau Maître Valeur ! Plus de cartes restantes ! ${winner.name} est officiellement couronné Maître Valeur d'Afri Génie avec ${winner.points} Points de Sagesse !`
    );
  };

  const winner = players.reduce((prev, curr) => (curr.points > prev.points ? curr : prev), players[0]);

  return (
    <div className="space-y-6">
      {/* S4 Header & Chrono */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="flex items-center gap-3 bg-purple-950/60 border border-purple-500/30 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-black flex items-center justify-center shrink-0">
            S4
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-purple-400">
              {isEn ? 'Alfa Valeur (6 to 17 years)' : 'Alfa Valeur (6 à 17 ans)'}
            </div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{isEn ? 'Leader turn:' : 'Leader en action :'}</span>
              <span className="text-purple-300 font-extrabold underline">{activePlayer.name}</span>
              <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded text-purple-200">
                {activePlayer.points} Sagesse
              </span>
            </div>
          </div>
        </div>

        <ChronoTimer initialSeconds={60} autoStart={false} />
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
                `Next letter: ${nextLetter}`,
                'Fix ODEC anomaly',
                currentPerturbation.goodValueEn,
                'Help me Tonton!',
              ]
            : [
                `Lettre suivante : ${nextLetter}`,
                'Corriger perturbation ODEC',
                currentPerturbation.goodValue,
                'Aide-moi Tonton !',
              ]
        }
        contextHint={
          isEn
            ? `Alfa Valeur #${currentPerturbation.number}: Letter ${currentPerturbation.letter}`
            : `Alfa Valeur N° ${currentPerturbation.number} : Lettre ${currentPerturbation.letter}`
        }
        tontonSpeechText={currentSpeechText}
      />

      {/* Main S4 Board */}
      <div className="bg-stone-900 border-2 border-purple-500/40 rounded-2xl p-6 shadow-2xl relative">
        <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-3 mb-4">
          <button
            type="button"
            onClick={() => setActiveTab('village')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'village'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-stone-950 text-stone-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              Carte N° {currentPerturbation.number} ({currentPerturbation.letter})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('odec')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'odec'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-stone-950 text-stone-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Procédure O.D.E.C. (Détecter Piège)</span>
          </button>

          <button
            type="button"
            onClick={handleRecycle}
            className="px-3 py-1.5 rounded-lg text-xs font-black bg-stone-950 hover:bg-stone-800 text-stone-300 border border-stone-800 flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Recycler (0 pt)</span>
          </button>
        </div>

        {activeTab === 'village' && (
          <div className="space-y-5">
            <div
              onClick={handleReadWholeCard}
              className="cursor-pointer bg-stone-950 hover:bg-stone-950/80 rounded-2xl border-2 border-purple-400/50 p-6 text-center shadow-inner group transition-all"
              title="Touche pour écouter / Tap to listen"
            >
              <div className="inline-flex items-center gap-2 bg-purple-900/60 text-purple-200 border border-purple-500/40 px-3 py-0.5 rounded-full text-xs font-black tracking-widest uppercase mb-2">
                <span>Carte N° {currentPerturbation.number}</span>
                {currentPerturbation.code && (
                  <span className="text-amber-300">• {currentPerturbation.code}</span>
                )}
              </div>

              <div className="flex items-center justify-center gap-6 my-2">
                <div className="text-5xl md:text-6xl font-black font-mono text-purple-400">
                  {currentPerturbation.letter}
                </div>
                <div className="text-3xl text-stone-500 font-light">•</div>
                <div className="text-4xl md:text-5xl font-black font-mono text-amber-300">
                  {currentPerturbation.number}
                </div>
              </div>

              <div className="text-xs text-stone-300 font-medium">
                Chiffre écrit sur la carte :{' '}
                <strong className="text-amber-300">{printedEnglishNumber}</strong>
              </div>

              <div className="mt-4 p-3 bg-purple-950/40 border border-purple-500/20 rounded-xl text-sm text-purple-100 leading-relaxed">
                {currentPerturbation.cardSceneDescFr ? (
                  <span>{currentPerturbation.cardSceneDescFr}</span>
                ) : (
                  <span>
                    Titre affiché : <strong className="text-amber-300">{currentPerturbation.goodValue}</strong>
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-black uppercase text-amber-400 flex items-center gap-1.5">
                    <span>Action : Lettre Suivante</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">+1 pt</span>
                  </h4>
                  <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                    Joue la lettre qui suit ({currentPerturbation.letter} ➔ <strong className="text-white">{nextLetter}</strong>) et vérifie si le chiffre anglais (<strong className="text-amber-300">{printedEnglishNumber}</strong>) est exact !
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNextLetterAction}
                  className="mt-3 w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-2 px-3 rounded-lg text-xs shadow transition-transform active:scale-95"
                >
                  Jouer Lettre Suivante ({nextLetter}) (+1 pt)
                </button>
              </div>

              <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-black uppercase text-purple-300 flex items-center gap-1.5">
                    <span>Action : Chasser le Piège (O.D.E.C.)</span>
                    <span className="text-[10px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">+2 pts</span>
                  </h4>
                  <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                    Observe, Détecte l’anomalie, Explique pourquoi elle est fausse et Corrige-la avec la méthode O.D.E.C. !
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('odec')}
                  className="mt-3 w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black py-2 px-3 rounded-lg text-xs shadow transition-transform active:scale-95"
                >
                  Ouvrir la Procédure O.D.E.C. (+2 pts)
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'odec' && (
          <div className="space-y-4">
            <div className="bg-stone-950 p-4 rounded-xl border border-purple-500/30">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black uppercase tracking-wider text-purple-400">
                  Procédure O.D.E.C. — Carte N° {currentPerturbation.number} ({currentPerturbation.letter})
                </span>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold">
                  Étape {odecStep} / 4
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-4">
                {[
                  { step: 1, label: 'Observer' },
                  { step: 2, label: 'Détecter' },
                  { step: 3, label: 'Expliquer' },
                  { step: 4, label: 'Corriger' },
                ].map((s) => (
                  <div
                    key={s.step}
                    className={`p-2 rounded text-center text-[11px] font-black uppercase transition-all ${
                      odecStep >= s.step
                        ? 'bg-purple-600 text-white shadow'
                        : 'bg-stone-900 text-stone-500'
                    }`}
                  >
                    {s.step}. {s.label}
                  </div>
                ))}
              </div>

              <div className="bg-stone-900 p-4 rounded-xl border border-stone-800 space-y-3">
                {odecStep === 1 && (
                  <div className="space-y-2">
                    <h5 className="text-amber-400 text-xs font-bold uppercase">1. OBSERVER</h5>
                    <p className="text-sm text-stone-200">
                      Regarde attentivement chaque détail de la carte N° {currentPerturbation.number} sans rien modifier :
                    </p>
                    <div className="p-3 bg-stone-950 rounded-lg border border-purple-500/30 text-sm text-purple-100 leading-relaxed">
                      {currentPerturbation.cardSceneDescFr ||
                        `Lettre ${currentPerturbation.letter} • Chiffre ${currentPerturbation.number} (${printedEnglishNumber}) • Valeur : ${currentPerturbation.goodValue}`}
                    </div>
                  </div>
                )}

                {odecStep === 2 && (
                  <div className="space-y-3">
                    <h5 className="text-amber-400 text-xs font-bold uppercase">2. DÉTECTER L’ANOMALIE</h5>
                    <p className="text-sm text-stone-200">
                      Qu’est-ce qui cloche sur la carte (lettre, chiffre anglais, image ou message) ? Écris ou dis-le à Tonton :
                    </p>
                    <textarea
                      rows={2}
                      value={playerOdecDetect}
                      onChange={(e) => setPlayerOdecDetect(e.target.value)}
                      placeholder="Ex : La lettre ne correspond pas au mot, ou le chiffre anglais est faux..."
                      className="w-full bg-stone-950 border border-stone-700 focus:border-purple-400 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleVerifyCurrentOdecStep}
                        className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-3 py-1.5 rounded-lg text-xs"
                      >
                        Vérifier ma détection avec Tonton
                      </button>
                      <button
                        type="button"
                        onClick={handleAskHint}
                        className="bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold px-3 py-1.5 rounded-lg text-xs"
                      >
                        Indice de Tonton
                      </button>
                    </div>
                    {revealedOdec.detect && (
                      <div className="p-3 bg-red-950/40 border border-red-500/40 rounded-lg text-xs text-red-200">
                        <strong className="text-red-300">Anomalie officielle :</strong> {currentPerturbation.perturbation}
                      </div>
                    )}
                  </div>
                )}

                {odecStep === 3 && (
                  <div className="space-y-3">
                    <h5 className="text-amber-400 text-xs font-bold uppercase">3. EXPLIQUER POURQUOI</h5>
                    <p className="text-sm text-stone-200">
                      Explique avec tes mots pourquoi c’est une erreur ou une contradiction :
                    </p>
                    <textarea
                      rows={2}
                      value={playerOdecExplain}
                      onChange={(e) => setPlayerOdecExplain(e.target.value)}
                      placeholder="Explique pourquoi ce qui est écrit ou dessiné pose problème..."
                      className="w-full bg-stone-950 border border-stone-700 focus:border-purple-400 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyCurrentOdecStep}
                      className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-3 py-1.5 rounded-lg text-xs"
                    >
                      Vérifier mon explication avec Tonton
                    </button>
                    {revealedOdec.explain && (
                      <blockquote className="text-xs text-amber-200 italic border-l-2 border-amber-400 pl-3 py-1 bg-amber-950/20 rounded-r leading-relaxed">
                        {currentPerturbation.explanation}
                      </blockquote>
                    )}
                  </div>
                )}

                {odecStep === 4 && (
                  <div className="space-y-3">
                    <h5 className="text-emerald-400 text-xs font-bold uppercase">4. CORRIGER</h5>
                    <p className="text-sm text-stone-200">
                      Propose ta correction pour rendre la carte exacte :
                    </p>
                    <textarea
                      rows={2}
                      value={playerOdecCorrect}
                      onChange={(e) => setPlayerOdecCorrect(e.target.value)}
                      placeholder="Écris la bonne lettre, le bon nombre en anglais ou le bon comportement..."
                      className="w-full bg-stone-950 border border-stone-700 focus:border-emerald-400 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                    />
                    {revealedOdec.correct && (
                      <div className="p-3 bg-emerald-950/50 border border-emerald-500/40 rounded-lg text-sm font-bold text-emerald-300">
                        ✓ Correction officielle : « {currentPerturbation.correction} » (+2 pts !)
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    disabled={odecStep === 4 && revealedOdec.correct}
                    onClick={handleAdvanceODEC}
                    className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-black px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow transition-all active:scale-95"
                  >
                    <span>
                      {odecStep < 4
                        ? `Passer à l’étape suivante (${odecStep + 1}/4)`
                        : revealedOdec.correct
                        ? '✓ Anomalie Résolue (+2 Points)'
                        : 'Valider O.D.E.C. & Gagner +2 Points'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-stone-400">
            Villages capturés : <strong className="text-purple-300">{capturedVillages}</strong>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleFinishGame}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow"
            >
              <Award className="w-4 h-4" />
              <span>Couronner le Maître Valeur (MV) !</span>
            </button>

            <button
              type="button"
              onClick={handleNextTurn}
              className="bg-purple-600 hover:bg-purple-500 text-white font-black px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow transition-transform active:scale-95"
            >
              <span>Tour Suivant / Next Turn</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {concluded && (
          <div className="mt-4 p-5 bg-gradient-to-r from-amber-950 via-purple-950 to-amber-950 border-2 border-amber-400 rounded-2xl text-center shadow-2xl">
            <span className="text-3xl">👑</span>
            <h4 className="text-2xl font-black text-amber-300 mt-1">
              FÉLICITATIONS AU MAÎTRE VALEUR (MV) !
            </h4>
            <p className="text-sm text-stone-200 mt-2">
              <strong className="text-white underline">{winner.name}</strong> a triomphé dans l'épreuve du leader de la valeur avec <strong className="text-amber-400">{winner.points} Points de Sagesse</strong> !
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
