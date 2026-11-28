import React, { useEffect } from 'react';
import { SeriesMeta, Language } from '../types';
import { Sparkles, Swords, BookOpen, ArrowLeft } from 'lucide-react';
import { playRefereeWhistle, playDjembeBeat } from '../utils/audio';

interface RuleStepProps {
  series: SeriesMeta;
  currentLanguage?: Language;
  onLaunchDuel: () => void;
  onBack: () => void;
  onTontonSpeechChange: (text: string) => void;
}

export const RuleStep: React.FC<RuleStepProps> = ({
  series,
  currentLanguage = 'fr',
  onLaunchDuel,
  onBack,
  onTontonSpeechChange,
}) => {
  const isEn = currentLanguage === 'en';

  useEffect(() => {
    const speech = isEn
      ? `${series.greetingEn} Listen to the official rule: ${series.oneSentenceRuleEn}`
      : `${series.greeting} Écoute bien la règle officielle : ${series.oneSentenceRule}`;
    onTontonSpeechChange(speech);
  }, [series, isEn, onTontonSpeechChange]);

  const handleLaunch = () => {
    playRefereeWhistle();
    playDjembeBeat();
    onLaunchDuel();
  };

  return (
    <div className="bg-stone-900/90 border-2 border-amber-500/40 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-6 text-center">
        {/* Step Header */}
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-amber-300">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span>{isEn ? 'Step 3 : Official Rule in ONE Sentence' : 'Étape 3 : La Règle Officielle en UNE Phrase'}</span>
        </div>

        {/* Series Badge & Title */}
        <div>
          <div className="inline-block mb-2">
            <span
              className={`px-3.5 py-1 rounded-lg text-xs font-black tracking-wider uppercase shadow-md ${series.badgeColor}`}
            >
              {series.id}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            {series.spokenName}
          </h2>
          <p className="text-amber-400 text-sm font-semibold mt-1">
            {isEn ? `Age: ${series.ageLabelEn}` : `Âge : ${series.ageLabel}`} • {isEn ? series.targetTitleEn : series.targetTitle}
          </p>
        </div>

        {/* The Mandatory ONE Sentence Rule in both languages */}
        <div className="bg-gradient-to-b from-stone-950 to-stone-900 border-2 border-amber-400/80 rounded-2xl p-6 md:p-8 shadow-2xl relative space-y-4">
          <div className="text-[11px] font-black uppercase tracking-widest text-amber-400/90 mb-1 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isEn ? 'Official Rule (ONE Sentence)' : 'Règle Officielle (UNE Seule Phrase)'}</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          <blockquote className="text-lg md:text-xl font-black text-amber-100 leading-snug font-sans tracking-wide">
            🇫🇷 « {series.oneSentenceRule} »
          </blockquote>

          <blockquote className="text-base md:text-lg font-bold text-amber-200/90 leading-snug font-sans tracking-wide">
            🇬🇧 “ {series.oneSentenceRuleEn} ”
          </blockquote>
        </div>

        {/* Greeting quote reminder */}
        <p className="text-xs text-stone-400 italic">
          « {series.greeting} » / “ {series.greetingEn} ”
        </p>

        {/* Navigation buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-stone-700 bg-stone-950 hover:bg-stone-800 text-stone-300 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Change Age / Series' : 'Changer d’âge ou de série'}</span>
          </button>

          <button
            type="button"
            onClick={handleLaunch}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-base shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <Swords className="w-5 h-5" />
            <span>{isEn ? 'Launch Duel & Timer (Step 4) !' : 'Lancer le Duel et le Chrono (Étape 4) !'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
