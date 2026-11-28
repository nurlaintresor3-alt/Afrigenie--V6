/**
 * AFRIGENIE - JEU ÉDUCATIF OFFICIEL (V6)
 * Arbitré par Tonton Génie
 * BILINGUE FRANÇAIS + ANGLAIS [FR | EN]
 */

import React, { useState, useEffect } from 'react';
import { OFFICIAL_SERIES } from './data/seriesData';
import { SeriesMeta, SeriesId, Player, Language } from './types';
import { TontonGenieAvatar } from './components/TontonGenieAvatar';
import { AgeSeriesStep } from './components/AgeSeriesStep';
import { RuleStep } from './components/RuleStep';
import { GameS1Decouverte } from './components/GameS1Decouverte';
import { GameS2Calculo } from './components/GameS2Calculo';
import { GameS3Conjugueur } from './components/GameS3Conjugueur';
import { GameS4Alfavaleur } from './components/GameS4Alfavaleur';
import { GameS5Legendo } from './components/GameS5Legendo';
import { OfficialRulesModal } from './components/OfficialRulesModal';
import { RepetitoratModal } from './components/RepetitoratModal';
import { TontonPhoto } from './components/TontonPhoto';
import { BookOpen, RotateCcw, Trophy, GraduationCap } from 'lucide-react';
import { playRefereeWhistle, playDjembeBeat } from './utils/audio';
import { askTontonGenie, TontonAppContext } from './utils/tontonClient';

export default function App() {
  const [currentStep, setCurrentStep] = useState<'step1_2' | 'step3' | 'game'>('step1_2');
  const [isRepetitoratOpen, setIsRepetitoratOpen] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState<SeriesMeta>(OFFICIAL_SERIES[1]); // Default S2 Cal Culo
  const [gameMode, setGameMode] = useState<'solo' | 'multi'>('solo');

  // BILINGUAL LANGUAGE STATE [FR | EN]
  const [language, setLanguage] = useState<Language>('fr');

  // TONTON GENIE SMILE STATE
  const [isSmiling, setIsSmiling] = useState<boolean>(false);

  // Players state
  const [players, setPlayers] = useState<Player[]>([
    { id: 'j1', name: 'Petit Génie', age: 8, points: 0, cardsWon: 0 },
  ]);

  // Active card name for [Contexte app] and [RACONTE]
  const [activeCardName, setActiveCardName] = useState<string>('');

  const OFFICIAL_GREETING_FR =
    'Bonjour ! Bienvenue à Afri Génie ! Tu as quel âge ? Et tu veux jouer à quelle série ?';
  const OFFICIAL_GREETING_EN =
    'Hello ! Welcome to Afri Génie ! How old are you ? Which series do you want to play ?';

  // Current speech bubble of Tonton Génie
  const [tontonSpeech, setTontonSpeech] = useState<string>(OFFICIAL_GREETING_FR);

  const isEn = language === 'en';
  const activePlayer = players[0] || { id: 'j1', name: 'Petit Génie', age: 8, points: 0, cardsWon: 0 };
  const tontonContext: TontonAppContext = {
    playerName: activePlayer.name,
    age: activePlayer.age,
    collection: `${selectedSeries.id} ${selectedSeries.spokenName}`,
    language,
    cardName: activeCardName || undefined,
  };

  // Trigger smile on Tonton Genie for 4 seconds
  const triggerSmile = () => {
    setIsSmiling(true);
    setTimeout(() => {
      setIsSmiling(false);
    }, 4500);
  };

  // Toggle Language between FR and EN
  const handleToggleLanguage = (newLang: Language) => {
    setLanguage(newLang);
    playDjembeBeat();
    if (newLang === 'en') {
      setTontonSpeech(
        currentStep === 'step1_2'
          ? OFFICIAL_GREETING_EN
          : 'English selected! Welcome to Afri Génie!'
      );
    } else {
      setTontonSpeech(
        currentStep === 'step1_2'
          ? OFFICIAL_GREETING_FR
          : 'Français sélectionné ! Bienvenue à Afri Génie !'
      );
    }
  };

  // Transition from Step 1 & 2 to Step 3
  const handleAgeSeriesValidated = (
    series: SeriesMeta,
    playersList: Player[],
    mode: 'solo' | 'multi'
  ) => {
    setSelectedSeries(series);
    setPlayers(playersList);
    setGameMode(mode);
    setCurrentStep('step3');
    playRefereeWhistle();
  };

  // Launch Duel & Chronometer (Step 4 & 5)
  const handleLaunchDuel = () => {
    setCurrentStep('game');
    playDjembeBeat();
  };

  // Score update handler
  const handleScoreUpdate = (playerId: string, deltaPoints: number, wonCard = false) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id === playerId) {
          return {
            ...p,
            points: Math.max(0, p.points + deltaPoints),
            cardsWon: wonCard ? p.cardsWon + 1 : p.cardsWon,
          };
        }
        return p;
      })
    );
  };

  // When child speaks through microphone (strictly stays in chosen language FR or EN)
  const handleChildSpokeGlobally = (transcript: string, _childIsEnglish: boolean) => {
    const clean = transcript.toLowerCase();
    playDjembeBeat();

    if (clean.includes('bonjour') || clean.includes('hello') || clean.includes('hi')) {
      setTontonSpeech(
        isEn
          ? 'Hello my champion! Welcome to Afri Génie!'
          : 'Bonjour mon champion ! Bienvenue à Afri Génie !'
      );
      return;
    }

    if (clean.includes('aide') || clean.includes('help')) {
      setTontonSpeech(
        isEn
          ? 'Of course my champion, I can help you! Tap the yellow button for a hint!'
          : "Bien sûr mon champion, je t'aide ! Touche le bouton jaune pour écouter l'indice !"
      );
      return;
    }

    if (clean.includes('qui gagne') || clean.includes('who is winning') || clean.includes('score')) {
      const top = players.reduce((prev, curr) => (curr.points > prev.points ? curr : prev), players[0]);
      setTontonSpeech(
        isEn
          ? `The leading player is ${top.name} with ${top.points} points!`
          : `Le joueur en tête est ${top.name} avec ${top.points} points !`
      );
      return;
    }

    const isRaconte = clean.includes('raconte') || clean.includes('histoire') || clean.includes('story');
    const targetLang: Language = language;
    setTontonSpeech(targetLang === 'en' ? 'Tonton Génie is thinking...' : 'Tonton Génie réfléchit...');

    askTontonGenie({
      message: transcript,
      context: {
        ...tontonContext,
        language: targetLang,
      },
      mode: isRaconte ? 'raconte' : 'chat',
    })
      .then((reply) => {
        setTontonSpeech(reply);
      })
      .catch((err) => {
        setTontonSpeech(
          err?.message ||
            (targetLang === 'en'
              ? 'Unable to reach Tonton Génie right now.'
              : 'Impossible de joindre Tonton Génie pour le moment.')
        );
      });
  };

  // Change series / Restart protocol
  const handleRestart = () => {
    playRefereeWhistle();
    setActiveCardName('');
    setCurrentStep('step1_2');
    setTontonSpeech(isEn ? OFFICIAL_GREETING_EN : OFFICIAL_GREETING_FR);
  };

  // Rules Modal
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-950 via-stone-900 to-black text-white flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Top Header Bar */}
      <header className="border-b border-amber-500/30 bg-stone-950/95 sticky top-0 z-40 backdrop-blur-md shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-amber-400 overflow-hidden bg-black shrink-0 shadow-md">
              <TontonPhoto
                className="w-full h-full object-cover object-top"
                alt="Afri Génie Tonton Génie"
                isSmiling={isSmiling}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight text-white flex items-center">
                  <span className="text-amber-400">AFRI</span> GÉNIE
                </h1>
                <span className="bg-amber-500 text-stone-950 font-black text-[10px] px-1.5 py-0.2 rounded tracking-wider">
                  V6
                </span>
              </div>
              <p className="text-[10px] text-stone-400 hidden sm:block">
                {isEn
                  ? 'Bilingual Educational Game • Referee Tonton Genie (S1 to S5)'
                  : 'Jeu Éducatif Bilingue • Arbitre Tonton Génie (S1 à S5)'}
              </p>
            </div>
          </div>

          {/* Controls: Language Toggle [FR | EN], Rulebook & Restart */}
          <div className="flex items-center gap-2">
            {/* BOUTON BIEN VISIBLE EN HAUT POUR CHANGER DE LANGUE [FR | EN] */}
            <div className="flex items-center bg-stone-900 border-2 border-amber-400/80 rounded-xl p-0.5 shadow-md">
              <button
                type="button"
                onClick={() => handleToggleLanguage('fr')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all ${
                  language === 'fr'
                    ? 'bg-amber-400 text-stone-950 shadow'
                    : 'text-amber-200 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => handleToggleLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all ${
                  language === 'en'
                    ? 'bg-amber-400 text-stone-950 shadow'
                    : 'text-amber-200 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* BOUTON RÉPÉTITORAT - PARCOURS COMPLET JOUER -> RÉVISER -> REJOUER */}
            <button
              type="button"
              onClick={() => {
                setIsRepetitoratOpen(true);
                playDjembeBeat();
              }}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 text-xs font-black flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer animate-pulse ring-2 ring-amber-400/40"
              title="Parcours Répétitorat : Jouer -> Réviser -> Rejouer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-stone-950 stroke-[2.5]" />
              <span>{isEn ? 'Tutoring' : 'Répétitorat'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsRulesModalOpen(true)}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors shadow"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{isEn ? 'Rulebook' : 'Livret V6'}</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black flex items-center gap-1.5 transition-colors shadow"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isEn ? 'Restart' : 'Recommencer'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* DUEL = MÊME SÉRIE OBLIGATOIRE : Affiche en haut dans les 2 langues */}
      {gameMode === 'multi' && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-stone-950 font-black text-xs md:text-sm py-2 px-4 shadow-md flex flex-wrap items-center justify-center gap-2 border-b border-amber-600">
          <span className="text-base">⚔️</span>
          <span className="tracking-wide">
            {selectedSeries.id === 'S2'
              ? 'Duel - Série : Calculo / Cal Culo'
              : `Duel - Série : ${selectedSeries.spokenName} / Series: ${selectedSeries.spokenName}`}
          </span>
          <span className="bg-stone-950 text-amber-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ml-1 shadow">
            {isEn ? '🔒 Locked: Same Series for P1 & P2' : '🔒 Même série obligatoire pour J1 & J2'}
          </span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Tonton Génie Avatar with Live Speech & Microphone */}
        <TontonGenieAvatar
          speechText={tontonSpeech}
          isSmiling={isSmiling}
          currentLanguage={language}
          onChildSpoke={handleChildSpokeGlobally}
          appContext={tontonContext}
          onTontonSpeechChange={setTontonSpeech}
          showStoryButton={currentStep === 'game'}
          storyButtonLabel={isEn ? 'Tell me a story' : 'Raconte-moi une histoire'}
        />

        {/* Global Score Summary Bar when playing */}
        {currentStep === 'game' && (
          <div className="bg-stone-900/80 border border-stone-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" />
                <span>{isEn ? 'Live Scores:' : 'Scores en direct :'}</span>
              </span>
              <div className="flex items-center gap-4">
                {players.map((p) => (
                  <div key={p.id} className="flex items-center gap-1.5 text-xs">
                    <span className="font-bold text-white">{p.name} :</span>
                    <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-black font-mono">
                      {p.points} pts
                    </span>
                    <span className="text-[11px] text-stone-400">
                      ({p.cardsWon} {isEn ? 'cards' : 'cartes'})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentStep('step1_2')}
                className="text-xs text-stone-400 hover:text-amber-300 transition-colors underline"
              >
                {isEn ? 'Change Series' : 'Changer de série'}
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Game Steps */}
        {currentStep === 'step1_2' && (
          <AgeSeriesStep
            currentLanguage={language}
            onValidated={handleAgeSeriesValidated}
            onTontonSpeechChange={(text) => setTontonSpeech(text)}
            onOpenRepetitorat={() => setIsRepetitoratOpen(true)}
          />
        )}

        {currentStep === 'step3' && (
          <RuleStep
            series={selectedSeries}
            currentLanguage={language}
            onLaunchDuel={handleLaunchDuel}
            onBack={() => setCurrentStep('step1_2')}
            onTontonSpeechChange={(text) => setTontonSpeech(text)}
          />
        )}

        {currentStep === 'game' && (
          <div>
            {selectedSeries.id === 'S1' && (
              <GameS1Decouverte
                players={players}
                currentLanguage={language}
                onScoreUpdate={handleScoreUpdate}
                onTontonSpeechChange={setTontonSpeech}
                onSmileTrigger={triggerSmile}
                currentSpeechText={tontonSpeech}
                onActiveCardChange={setActiveCardName}
              />
            )}

            {selectedSeries.id === 'S2' && (
              <GameS2Calculo
                players={players}
                currentLanguage={language}
                onScoreUpdate={handleScoreUpdate}
                onTontonSpeechChange={setTontonSpeech}
                onSmileTrigger={triggerSmile}
                currentSpeechText={tontonSpeech}
                onActiveCardChange={setActiveCardName}
              />
            )}

            {selectedSeries.id === 'S3' && (
              <GameS3Conjugueur
                players={players}
                currentLanguage={language}
                onScoreUpdate={handleScoreUpdate}
                onTontonSpeechChange={setTontonSpeech}
                onSmileTrigger={triggerSmile}
                currentSpeechText={tontonSpeech}
                onActiveCardChange={setActiveCardName}
              />
            )}

            {selectedSeries.id === 'S4' && (
              <GameS4Alfavaleur
                players={players}
                currentLanguage={language}
                onScoreUpdate={handleScoreUpdate}
                onTontonSpeechChange={setTontonSpeech}
                onSmileTrigger={triggerSmile}
                currentSpeechText={tontonSpeech}
                onActiveCardChange={setActiveCardName}
              />
            )}

            {selectedSeries.id === 'S5' && (
              <GameS5Legendo
                players={players}
                currentLanguage={language}
                onScoreUpdate={handleScoreUpdate}
                onTontonSpeechChange={setTontonSpeech}
                onSmileTrigger={triggerSmile}
                currentSpeechText={tontonSpeech}
                onActiveCardChange={setActiveCardName}
              />
            )}
          </div>
        )}
      </main>

      {/* Official V6 Footer */}
      <footer className="border-t border-stone-800 bg-stone-950 py-4 text-center text-xs text-stone-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-amber-400">AFRI GÉNIE</span>
            <span>• {isEn ? 'Bilingual Educational Game' : 'Jeu Éducatif Bilingue'}</span>
            <span className="text-stone-500">|</span>
            <span className="text-amber-200">
              {isEn ? 'Arbitrated by Tonton Genie' : 'Arbitré par Tonton Génie'}
            </span>
          </div>

          <div className="text-[11px] font-mono text-stone-400">
            AFRI GÉNIE • Édition Officielle Tonton Génie QI 180
          </div>
        </div>
      </footer>

      {/* Rules Modal */}
      <OfficialRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />

      {/* Repetitorat Modal */}
      <RepetitoratModal
        isOpen={isRepetitoratOpen}
        onClose={() => setIsRepetitoratOpen(false)}
        currentLanguage={language}
        onScoreAward={(pts) => handleScoreUpdate(players[0]?.id || 'j1', pts, true)}
      />
    </div>
  );
}
