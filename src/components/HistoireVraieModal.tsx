import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Award,
  HelpCircle,
  RotateCcw,
  Compass,
} from 'lucide-react';
import { HistoireVraie, QuestionHistoireVraie } from '../utils/bibliothequeTotale';
import { TontonPhoto } from './TontonPhoto';
import { Language } from '../types';
import { faireParlerTonton, stopSpeaking, playSuccessChime, playDjembeBeat } from '../utils/audio';

interface HistoireVraieModalProps {
  isOpen: boolean;
  onClose: () => void;
  histoire: HistoireVraie | null;
  currentLanguage: Language;
}

export const HistoireVraieModal: React.FC<HistoireVraieModalProps> = ({
  isOpen,
  onClose,
  histoire,
  currentLanguage,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [questionScores, setQuestionScores] = useState<Record<number, boolean>>({});
  const isEn = currentLanguage === 'en';

  useEffect(() => {
    if (isOpen && histoire) {
      setSelectedAnswers({});
      setQuestionScores({});

      // Tonton raconte à voix haute automatiquement dès l'ouverture
      const speechText = isEn
        ? `Listen to this true story. ${histoire.histoire} And you know what? ${histoire.fait1}`
        : `Écoute cette histoire vraie. ${histoire.histoire} Et tu sais quoi ? ${histoire.fait1}`;

      setIsSpeaking(true);
      faireParlerTonton(speechText, isEn ? 'en-US' : 'fr-FR', {
        onEnd: () => setIsSpeaking(false),
      });
    } else {
      stopSpeaking();
      setIsSpeaking(false);
    }

    return () => {
      stopSpeaking();
    };
  }, [isOpen, histoire, isEn]);

  if (!isOpen || !histoire) return null;

  const handlePlayStoryVoice = () => {
    stopSpeaking();
    const speechText = isEn
      ? `True story: ${histoire.titre}. ${histoire.histoire} Real fact to remember: ${histoire.fait1}. Moral: ${histoire.moral}`
      : `Histoire vraie : ${histoire.titre}. ${histoire.histoire} Fait vrai à retenir : ${histoire.fait1}. Moralité : ${histoire.moral}`;

    setIsSpeaking(true);
    faireParlerTonton(speechText, isEn ? 'en-US' : 'fr-FR', {
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleStopVoice = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const handleSelectOption = (qIdx: number, optIdx: number, q: QuestionHistoireVraie) => {
    if (selectedAnswers[qIdx] !== undefined) return;

    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    const isCorrect = optIdx === q.bonne;
    setQuestionScores((prev) => ({ ...prev, [qIdx]: isCorrect }));

    if (isCorrect) {
      playSuccessChime();
      const feedback = isEn
        ? `Bravo ! Correct answer! ${q.explication}`
        : `Bravo mon champion ! C'est la bonne réponse ! ${q.explication}`;
      faireParlerTonton(feedback, isEn ? 'en-US' : 'fr-FR');
    } else {
      playDjembeBeat();
      const feedback = isEn
        ? `Look closely: the true fact is: ${q.explication}`
        : `Regarde bien le fait vrai : ${q.explication}`;
      faireParlerTonton(feedback, isEn ? 'en-US' : 'fr-FR');
    }
  };

  const handleBackToGame = () => {
    stopSpeaking();
    setIsSpeaking(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Container modale */}
      <div className="bg-gradient-to-b from-stone-900 via-stone-950 to-black border-2 border-amber-500 rounded-3xl max-w-2xl w-full shadow-2xl text-white relative flex flex-col max-h-[92vh] overflow-hidden">
        
        {/* ================= HEADER (PINNED) ================= */}
        <div className="shrink-0 p-4 sm:p-5 border-b border-amber-500/30 flex items-center justify-between gap-3 bg-stone-950/95 relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden shrink-0 bg-black shadow-md">
              <TontonPhoto className="w-full h-full object-cover object-top" isSmiling={isSpeaking} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">
                  📖 {isEn ? 'True Story by Tonton Genie (IQ 180)' : 'Histoire Vraie de Tonton Génie (QI 180)'}
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/40">
                  ✅ {isEn ? '100% Real Facts' : '100% Faits Réels'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-white mt-1 leading-tight line-clamp-1">
                {histoire.titre}
              </h2>
            </div>
          </div>

          {/* GROSSE CROIX X EN HAUT À DROITE - RETOUR IMMÉDIAT SUR LA MÊME CARTE */}
          <button
            type="button"
            onClick={handleBackToGame}
            aria-label="Fermer et retour au jeu sur la même carte / Close and back to game on same card"
            title="Fermer (X) - Retour au jeu sur la même carte / Close (X) - Back to game on same card"
            className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 hover:bg-red-500 active:scale-90 text-white rounded-full flex items-center justify-center border-[3px] border-white shadow-2xl transition-all cursor-pointer shrink-0 ring-4 ring-red-600/40 hover:rotate-90 group"
          >
            <X className="w-7 h-7 sm:w-8 sm:h-8 stroke-[3.5] group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* ================= CORPS SCROLLABLE ================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* BANDEAU RECONNAISSANCE PROGRAMME NATIONAL RDC */}
          <div className="p-3 bg-gradient-to-r from-amber-950/70 via-stone-900 to-amber-950/70 border border-amber-500/40 rounded-2xl flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-bold text-amber-200">
                {isEn
                  ? 'Authentic DR Congo Curriculum: Kinshasa, Goma, Okapi, Congo River, Nyiragongo, Lumumba'
                  : 'Programme National RDC : Kinshasa, Goma, Okapi, Fleuve Congo, Nyiragongo, Lumumba'}
              </span>
            </div>
            {isSpeaking ? (
              <button
                type="button"
                onClick={handleStopVoice}
                className="px-2.5 py-1 bg-red-600/80 hover:bg-red-500 text-white rounded-lg font-bold flex items-center gap-1 shrink-0 text-[11px]"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>{isEn ? 'Stop Voice' : 'Couper'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlayStoryVoice}
                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg font-black flex items-center gap-1 shrink-0 text-[11px]"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Listen' : 'Écouter'}</span>
              </button>
            )}
          </div>

          {/* BULLE 1 : L'HISTOIRE VRAIE EN 5 PHRASES SIMPLES */}
          <div className="bg-stone-900/90 border-2 border-amber-500/50 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between text-xs font-black uppercase text-amber-400 tracking-wider">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                {isEn ? 'True Story told by Tonton' : 'Récit des faits réels par Tonton'}
              </span>
              <span className="text-[11px] bg-amber-500/10 px-2 py-0.5 rounded text-amber-300 font-bold">
                {histoire.categorie.toUpperCase()}
              </span>
            </div>

            <p className="text-base sm:text-lg text-white font-medium leading-relaxed font-serif">
              « {histoire.histoire} »
            </p>
          </div>

          {/* BULLE 2 : LES 3 FAITS VRAIS À RETENIR */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isEn ? '3 Real Facts to remember :' : '3 Faits Vrais à retenir :'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider block">
                  📌 {isEn ? 'Fact 1' : 'Fait Vrai 1'}
                </span>
                <p className="text-xs text-stone-200 font-semibold">{histoire.fait1}</p>
              </div>

              <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider block">
                  📌 {isEn ? 'Fact 2' : 'Fait Vrai 2'}
                </span>
                <p className="text-xs text-stone-200 font-semibold">{histoire.fait2}</p>
              </div>

              <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider block">
                  📌 {isEn ? 'Fact 3' : 'Fait Vrai 3'}
                </span>
                <p className="text-xs text-stone-200 font-semibold">{histoire.fait3}</p>
              </div>
            </div>
          </div>

          {/* BULLE 3 : LA MORALE / ENSEIGNEMENT */}
          {histoire.moral && (
            <div className="p-3.5 bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-amber-500/20 border border-amber-500/40 rounded-xl text-xs sm:text-sm text-amber-100 flex items-start gap-2.5">
              <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <b className="text-amber-300 uppercase tracking-wide text-xs block mb-0.5">
                  {isEn ? 'What we learn from this story :' : 'Ce qu’on apprend de cette histoire :'}
                </b>
                <span>{histoire.moral}</span>
              </div>
            </div>
          )}

          {/* SECTION QUESTIONS SANS LIMITE SUR L'HISTOIRE VRAIE */}
          {histoire.questions && histoire.questions.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <span>
                    {isEn
                      ? 'Questions on the True Story (Practice until understood)'
                      : 'Questions sur la Vraie Histoire (Questions sans limite)'}
                  </span>
                </h4>
                <span className="text-[10px] text-amber-300 font-bold bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {isEn ? 'Unlimited Questions' : 'Sans Limite'}
                </span>
              </div>

              <div className="space-y-3">
                {histoire.questions.map((q, qIdx) => {
                  const userAnswer = selectedAnswers[qIdx];
                  const hasAnswered = userAnswer !== undefined;
                  const isCorrect = questionScores[qIdx];

                  return (
                    <div
                      key={qIdx}
                      className="p-4 bg-stone-950 border border-stone-800 rounded-2xl space-y-3 shadow-inner"
                    >
                      <p className="text-sm font-black text-amber-200 leading-snug">
                        {qIdx + 1}. {q.q}
                      </p>

                      <div className="grid grid-cols-1 gap-2">
                        {q.choix.map((choice, optIdx) => {
                          const isSelected = userAnswer === optIdx;
                          const isTheCorrectOne = optIdx === q.bonne;

                          let btnClasses =
                            'bg-stone-900 hover:bg-stone-850 text-stone-200 border-stone-700';

                          if (hasAnswered) {
                            if (isTheCorrectOne) {
                              btnClasses =
                                'bg-emerald-600 text-white border-emerald-400 font-black shadow-md';
                            } else if (isSelected && !isCorrect) {
                              btnClasses =
                                'bg-red-600 text-white border-red-400 font-black shadow-md';
                            } else {
                              btnClasses = 'bg-stone-900/50 text-stone-500 border-stone-800';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={hasAnswered}
                              onClick={() => handleSelectOption(qIdx, optIdx, q)}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-bold transition-all flex items-center justify-between gap-2 cursor-pointer ${btnClasses}`}
                            >
                              <span>{choice}</span>
                              {hasAnswered && isTheCorrectOne && (
                                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                              )}
                              {hasAnswered && isSelected && !isCorrect && (
                                <AlertCircle className="w-4 h-4 text-white shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div
                          className={`p-3 rounded-xl text-xs font-bold animate-fadeIn ${
                            isCorrect
                              ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-200'
                              : 'bg-amber-950/80 border border-amber-500/50 text-amber-200'
                          }`}
                        >
                          <div className="font-black mb-1">
                            {isCorrect
                              ? isEn
                                ? '✅ Excellent, well understood !'
                                : '✅ Bravo mon champion !'
                              : isEn
                              ? '💡 True fact explanation :'
                              : '💡 Explication avec le fait réel :'}
                          </div>
                          <div>{q.explication}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ================= STICKY FOOTER : LES 3 GROS BOUTONS PERSISTANTS (FR + EN) ================= */}
        <div className="shrink-0 p-3 sm:p-4 bg-stone-950 border-t-2 border-amber-500/70 shadow-2xl sticky bottom-0 z-30">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            
            {/* BOUTON 1 : ▶ Écouter Tonton / Listen to Tonton */}
            <button
              type="button"
              onClick={handlePlayStoryVoice}
              className="py-3.5 px-3 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black shadow-lg shadow-amber-950/40 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center text-center border-2 border-amber-300"
              title="▶ Écouter Tonton / Listen to Tonton"
            >
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black leading-tight">
                <Volume2 className="w-4 h-4 shrink-0 text-stone-950" />
                <span>▶ Écouter Tonton / Listen to Tonton</span>
              </div>
              <span className="text-[10px] font-bold text-stone-900/85 mt-0.5">
                {isSpeaking ? '🔊 Tonton raconte...' : 'Récit de l’histoire vraie'}
              </span>
            </button>

            {/* BOUTON 2 : 🎤 Parler encore / Speak again */}
            <button
              type="button"
              onClick={handlePlayStoryVoice}
              className="py-3.5 px-3 rounded-2xl bg-stone-900 hover:bg-stone-850 text-amber-300 border-2 border-amber-500/60 font-black shadow-lg shadow-black/50 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center text-center hover:border-amber-400"
              title="🎤 Parler encore / Speak again"
            >
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-white leading-tight">
                <RotateCcw className="w-4 h-4 shrink-0 text-amber-400" />
                <span>🎤 Parler encore / Speak again</span>
              </div>
              <span className="text-[10px] font-bold text-amber-400/90 mt-0.5">
                Rejouer l’histoire vraie
              </span>
            </button>

            {/* BOUTON 3 : ⬅ Retour au jeu / Back to game */}
            <button
              type="button"
              onClick={handleBackToGame}
              className="py-3.5 px-3 rounded-2xl font-black shadow-xl active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center text-center border-2 border-emerald-400/70 bg-emerald-600 hover:bg-emerald-500 text-white"
              title="⬅ Retour au jeu / Back to game (sur la même carte)"
            >
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black leading-tight">
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>⬅ Retour au jeu / Back to game</span>
              </div>
              <span className="text-[10px] font-bold opacity-90 mt-0.5">
                Même carte garantie / Exact same card
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
