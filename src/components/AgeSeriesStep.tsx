import React, { useState } from 'react';
import { OFFICIAL_SERIES, getRecommendedSeries, isAgeValidForSeries } from '../data/seriesData';
import { SeriesMeta, SeriesId, Language } from '../types';
import { formatBilingualNumber } from '../utils/bilingual';
import { Sparkles, ArrowRight, AlertCircle, Users, User, GraduationCap } from 'lucide-react';
import { playDjembeBeat } from '../utils/audio';

interface AgeSeriesStepProps {
  currentLanguage?: Language;
  onValidated: (selectedSeries: SeriesMeta, players: { id: string; name: string; age: number; points: number; cardsWon: number }[], mode: 'solo' | 'multi') => void;
  onTontonSpeechChange: (text: string) => void;
  onOpenRepetitorat?: () => void;
}

export const AgeSeriesStep: React.FC<AgeSeriesStepProps> = ({
  currentLanguage = 'fr',
  onValidated,
  onTontonSpeechChange,
  onOpenRepetitorat,
}) => {
  const [mode, setMode] = useState<'solo' | 'multi'>('solo');
  const [playerName, setPlayerName] = useState('Petit Génie');
  const [playerAge, setPlayerAge] = useState<number>(8);
  const [selectedSeriesId, setSelectedSeriesId] = useState<SeriesId>('S2');
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const [player2Name, setPlayer2Name] = useState('Génie 2');
  const [player2Age, setPlayer2Age] = useState<number>(10);

  const isEn = currentLanguage === 'en';
  const selectedSeries = OFFICIAL_SERIES.find((s) => s.id === selectedSeriesId) || OFFICIAL_SERIES[0];
  const recommended = getRecommendedSeries(playerAge);

  const handleSeriesSelect = (s: SeriesMeta) => {
    setSelectedSeriesId(s.id);
    playDjembeBeat();
    if (!isAgeValidForSeries(playerAge, s)) {
      const rec = getRecommendedSeries(playerAge);
      const msg = isEn
        ? `This series is not for your age. For your age, I recommend ${rec.spokenName}.`
        : `Cette série n'est pas pour ton âge. Pour ton âge, je te conseille ${rec.spokenName}.`;
      setWarningMessage(msg);
      onTontonSpeechChange(msg);
    } else {
      setWarningMessage(null);
      onTontonSpeechChange(
        isEn
          ? `Great choice! At ${playerAge} years old, ${s.spokenName} is made for you. Ready for the rule?`
          : `Très bon choix ! À ${playerAge} ans, ${s.spokenName} est faite pour toi. Prêt pour la règle ?`
      );
    }
  };

  const handleAgeChange = (newAge: number) => {
    setPlayerAge(newAge);
    const rec = getRecommendedSeries(newAge);
    if (!isAgeValidForSeries(newAge, selectedSeries)) {
      const msg = isEn
        ? `This series is not for your age. For your age, I recommend ${rec.spokenName}.`
        : `Cette série n'est pas pour ton âge. Pour ton âge, je te conseille ${rec.spokenName}.`;
      setWarningMessage(msg);
      onTontonSpeechChange(msg);
    } else {
      setWarningMessage(null);
      onTontonSpeechChange(
        isEn
          ? `You are ${newAge} years old and you chose ${selectedSeries.spokenName}. Perfect fit!`
          : `Tu as ${newAge} ans et tu as choisi ${selectedSeries.spokenName}. C'est tout à fait adapté !`
      );
    }
  };

  const applyRecommendation = () => {
    const rec = getRecommendedSeries(playerAge);
    setSelectedSeriesId(rec.id);
    setWarningMessage(null);
    playDjembeBeat();
    onTontonSpeechChange(
      isEn
        ? `Well done for following my advice! ${rec.spokenName} matches your ${playerAge} years perfectly!`
        : `Bravo d'avoir écouté mon conseil ! ${rec.spokenName} correspond parfaitement à tes ${playerAge} ans !`
    );
  };

  const handleValidate = () => {
    const playersList = [
      { id: 'j1', name: playerName || 'Joueur 1', age: playerAge, points: 0, cardsWon: 0 },
    ];
    if (mode === 'multi') {
      playersList.push({
        id: 'j2',
        name: player2Name || 'Joueur 2',
        age: player2Age,
        points: 0,
        cardsWon: 0,
      });
    }
    onValidated(selectedSeries, playersList, mode);
  };

  return (
    <div className="bg-stone-900/90 border border-amber-500/30 rounded-2xl p-5 md:p-6 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-amber-500/20 pb-4 mb-6">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
            {isEn ? 'STEPS 1 & 2 : OFFICIAL PROTOCOL' : 'ÉTAPES 1 & 2 : PROTOCOLE OFFICIEL'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white mt-1">
            {isEn ? 'Welcome & Age Verification' : 'Accueil et Vérification d’Âge'}
          </h2>
        </div>

        {/* Solo / Multi Switch */}
        <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-amber-500/30">
          <button
            type="button"
            onClick={() => setMode('solo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              mode === 'solo' ? 'bg-amber-500 text-stone-950 shadow' : 'text-stone-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isEn ? 'Solo vs Tonton' : 'Solo vs Tonton'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('multi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              mode === 'multi' ? 'bg-amber-500 text-stone-950 shadow' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{isEn ? 'Duel Multi (P1 vs P2)' : 'Duel Multi (J1 vs J2)'}</span>
          </button>
        </div>
      </div>

      {/* BANNIÈRE PROMOTIONNELLE RÉPÉTITORAT */}
      {onOpenRepetitorat && (
        <div className="mb-6 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 rounded-2xl p-4 text-stone-950 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-950 text-amber-400 flex items-center justify-center shrink-0 shadow">
              <GraduationCap className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h4 className="font-black text-sm sm:text-base leading-tight">
                {isEn ? 'Tutoring Journey: Play ➔ Review ➔ Replay' : 'Parcours Répétitorat : Jouer ➔ Réviser ➔ Rejouer'}
              </h4>
              <p className="text-xs font-bold text-stone-900 mt-0.5">
                {isEn
                  ? 'Warm-up game, 5 lesson QCMs with synthesis, and final anchoring game!'
                  : 'Échauffement 1 min, 5 QCM avec synthèse de leçon, et jeu d’ancrage final !'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenRepetitorat}
            className="px-4 py-2 bg-stone-950 hover:bg-stone-900 text-amber-300 font-black rounded-xl text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{isEn ? 'Launch Tutoring' : 'Lancer le Répétitorat'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* DUEL = MÊME SÉRIE OBLIGATOIRE : Bannière de verrouillage */}
      {mode === 'multi' && (
        <div className="mb-6 bg-gradient-to-r from-amber-950/80 via-stone-900 to-amber-950/80 border-2 border-amber-500/60 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🔒</span>
            <div>
              <div className="text-xs font-black uppercase text-amber-300">
                {isEn ? 'Duel Lock Active : Mandatory Same Series' : 'Verrou Duel Actif : Même Série Obligatoire'}
              </div>
              <p className="text-[11px] text-stone-300">
                {isEn
                  ? 'Player 1 & Player 2 must play the exact same series. The choice of Player 1 locks Player 2.'
                  : 'Joueur 1 et Joueur 2 jouent obligatoirement la même série. Le choix de J1 verrouille J2.'}
              </p>
            </div>
          </div>
          <div className="bg-amber-400 text-stone-950 px-3 py-1.5 rounded-lg text-xs font-black shadow uppercase flex items-center gap-1.5">
            <span>Duel - Série :</span>
            <span className="underline">{selectedSeries.spokenName}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Player Identity & Age */}
        <div className="lg:col-span-5 bg-stone-950/80 p-4 rounded-xl border border-amber-500/20 space-y-4">
          <h3 className="text-amber-400 text-sm font-black uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            {isEn ? '1. Player & Age' : '1. Joueur & Âge'}
          </h3>

          <div>
            <label className="block text-xs font-bold text-amber-200 mb-1">
              {mode === 'multi'
                ? isEn
                  ? 'Player 1 Name'
                  : 'Nom du Joueur 1'
                : isEn
                ? 'Your Name or Nickname'
                : 'Ton Prénom ou Surnom'}
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 rounded-lg px-3 py-2 text-white font-medium text-sm focus:outline-none"
              placeholder="Ex: Petit Génie Amara"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-amber-200">
                {mode === 'multi'
                  ? isEn
                    ? 'Player 1 Age'
                    : 'Âge Joueur 1'
                  : isEn
                  ? 'Your Age'
                  : 'Ton Âge'}
              </label>
              <span className="text-amber-400 font-extrabold text-sm bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                {formatBilingualNumber(playerAge)} ({playerAge} ans / years)
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={20}
              value={playerAge}
              onChange={(e) => handleAgeChange(Number(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400 mt-1">
              <span>2 ans (S1)</span>
              <span>8 ans (S5)</span>
              <span>20 ans</span>
            </div>
          </div>

          {mode === 'multi' && (
            <div className="pt-3 border-t border-stone-800 space-y-3">
              <div>
                <label className="block text-xs font-bold text-amber-200 mb-1">
                  {isEn ? 'Player 2 Name' : 'Nom du Joueur 2'}
                </label>
                <input
                  type="text"
                  value={player2Name}
                  onChange={(e) => setPlayer2Name(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 focus:border-amber-500 rounded-lg px-3 py-2 text-white font-medium text-sm focus:outline-none"
                  placeholder="Ex: Génie Aïcha"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-amber-200">
                    {isEn ? 'Player 2 Age' : 'Âge Joueur 2'}
                  </label>
                  <span className="text-amber-400 font-extrabold text-sm bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    {formatBilingualNumber(player2Age)} ({player2Age} ans / years)
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={player2Age}
                  onChange={(e) => setPlayer2Age(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Player 2 locked series indicator in Duel mode */}
              <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                  <span className="text-amber-400">🔒</span>
                  <span>{isEn ? 'Series locked to:' : 'Série verrouillée sur :'}</span>
                </div>
                <span className="bg-amber-500 text-stone-950 px-2 py-0.5 rounded font-black text-[11px]">
                  {selectedSeries.spokenName}
                </span>
              </div>
            </div>
          )}

          {warningMessage && (
            <div className="bg-amber-950/80 border border-amber-500/60 p-3 rounded-lg text-xs text-amber-200 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="font-medium leading-relaxed">{warningMessage}</p>
              </div>
              <button
                type="button"
                onClick={applyRecommendation}
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-1.5 px-3 rounded text-xs transition-colors shadow"
              >
                {isEn
                  ? `Follow advice: Switch to ${recommended.spokenName}`
                  : `Suivre le conseil : Passer à ${recommended.spokenName}`}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: The 5 Series */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-amber-400 text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <span>{isEn ? '2. Select Series (S1 to S5)' : '2. Choisis la Série Officielle (S1 à S5)'}</span>
            </h3>
            <span className="text-[11px] text-stone-400 font-medium">
              {isEn ? 'Immutable order S1 -> S5' : 'Ordre officiel immuable'}
            </span>
          </div>

          <div className="space-y-2.5">
            {OFFICIAL_SERIES.map((s) => {
              const isSelected = selectedSeriesId === s.id;
              const matchesAge = isAgeValidForSeries(playerAge, s);

              return (
                <div
                  key={s.id}
                  onClick={() => handleSeriesSelect(s)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/50 ring-2 ring-amber-400/30 shadow-lg'
                      : 'border-stone-800 bg-stone-950 hover:border-amber-500/40 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-black px-2.5 py-1 rounded-md shadow ${s.badgeColor}`}
                      >
                        {s.id}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-extrabold text-white">{s.spokenName}</h4>
                        </div>
                        <p className="text-xs text-stone-300 mt-0.5 font-medium">
                          {isEn ? s.targetTitleEn : s.targetTitle}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          matchesAge
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                            : 'bg-stone-900 text-stone-400 border border-stone-800'
                        }`}
                      >
                        {isEn ? s.ageLabelEn : s.ageLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleValidate}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black py-3 px-6 rounded-xl text-sm md:text-base flex items-center justify-center gap-2 shadow-xl hover:shadow-amber-500/20 transition-all active:scale-[0.99]"
            >
              <span>{isEn ? 'Confirm & Go to Rule (Step 3)' : 'Valider et Passer à la Règle (Étape 3)'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
