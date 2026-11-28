import React, { useState } from 'react';
import { Volume2, HelpCircle, Mic, MicOff, Sparkles, BookOpen } from 'lucide-react';
import { TontonPhoto } from './TontonPhoto';
import { Language } from '../types';
import { tontonListener } from '../utils/speechRecognition';
import { playDjembeBeat, playSuccessChime } from '../utils/audio';

import { VoiceRecordingModal } from './VoiceRecordingModal';

interface TontonAudioAssistBarProps {
  currentLanguage: Language;
  onAskTontonHint: () => void;
  onAskTontonAnswer: () => void;
  onReadWholeCard: () => void;
  onChildSpokeText?: (transcript: string, isEnglish: boolean) => void;
  hintStep: 0 | 1 | 2; // 0 = never asked, 1 = hint given, 2 = answer given
  suggestedChips?: string[];
  contextHint?: string;
  tontonSpeechText?: string;
}

export const TontonAudioAssistBar: React.FC<TontonAudioAssistBarProps> = ({
  currentLanguage,
  onAskTontonHint,
  onAskTontonAnswer,
  onReadWholeCard,
  onChildSpokeText,
  hintStep,
  suggestedChips = [],
  contextHint,
  tontonSpeechText,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isEn = currentLanguage === 'en';

  const handleAskClick = () => {
    if (hintStep === 0) {
      onAskTontonHint();
    } else {
      onAskTontonAnswer();
    }
  };

  const handleOpenMic = () => {
    playDjembeBeat();
    setIsModalOpen(true);
  };

  const handleSendRecordedAudio = (transcript: string, isEnglish: boolean) => {
    onChildSpokeText?.(transcript, isEnglish);
  };

  return (
    <div className="bg-gradient-to-r from-amber-950/80 via-stone-900 to-amber-950/80 border-2 border-amber-500/40 rounded-2xl p-3 shadow-xl flex flex-wrap items-center justify-between gap-3">
      {/* GROS BOUTON 1 : Demander à Tonton Génie (AVEC PHOTO + HAUT-PARLEUR) */}
      <button
        type="button"
        onClick={handleAskClick}
        className="flex-1 min-w-[200px] bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black p-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition-transform"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-stone-950 shrink-0 bg-stone-950">
          <TontonPhoto className="w-full h-full object-cover object-top" />
        </div>
        <Volume2 className="w-5 h-5 text-stone-950 shrink-0" />
        <div className="text-left">
          <div className="leading-tight">
            {hintStep === 0
              ? isEn
                ? 'Ask Tonton Genie (Hint)'
                : 'Demander à Tonton Génie (Indice)'
              : isEn
              ? 'Ask Tonton Genie (Answer)'
              : 'Demander à Tonton Génie (Réponse)'}
          </div>
          <div className="text-[10px] text-stone-900/90 font-bold uppercase">
            {hintStep === 0 ? '1er clic : Indice / Hint' : '2ème clic : Réponse / Answer'}
          </div>
        </div>
      </button>

      {/* GROS BOUTON 2 : Lire toute la carte à voix haute */}
      <button
        type="button"
        onClick={onReadWholeCard}
        className="bg-stone-950 hover:bg-stone-850 text-amber-300 border border-amber-500/40 font-bold px-3 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow transition-all active:scale-95"
      >
        <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="font-extrabold">
          {isEn ? 'Read Whole Card' : 'Écouter toute la carte'}
        </span>
      </button>

      {/* GROS BOUTON 3 : Micro - L'enfant parle avec sa bouche et envoie l'audio */}
      <button
        type="button"
        onClick={handleOpenMic}
        className="px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 bg-stone-950 hover:bg-stone-850 text-white border-2 border-red-500/80 hover:border-red-400 group cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-red-600/30 flex items-center justify-center group-hover:bg-red-600/50">
          <Mic className="w-3.5 h-3.5 text-red-400 animate-pulse" />
        </span>
        <span>{isEn ? 'Micro : Speak !' : 'Micro : Parle !'}</span>
      </button>

      {/* Voice Recording Interactive Modal */}
      <VoiceRecordingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBackToGame={() => setIsModalOpen(false)}
        onSendTranscript={handleSendRecordedAudio}
        currentLanguage={currentLanguage}
        suggestedChips={suggestedChips}
        contextHint={contextHint}
        tontonSpeechText={tontonSpeechText}
      />
    </div>
  );
};
