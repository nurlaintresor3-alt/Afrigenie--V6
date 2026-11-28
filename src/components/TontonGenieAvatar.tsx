import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Megaphone, Disc, Mic, MicOff, Smile, MessageCircle } from 'lucide-react';
import { faireParlerTonton, couperSonTonton, stopSpeaking, playRefereeWhistle, playDjembeBeat, stripTontonVoiceMarkup } from '../utils/audio';
import { TontonPhoto } from './TontonPhoto';
import { tontonListener, isSpeechRecognitionSupported } from '../utils/speechRecognition';
import { Language } from '../types';
import { VoiceRecordingModal } from './VoiceRecordingModal';
import { TontonChatModal } from './TontonChatModal';
import { TontonAppContext } from '../utils/tontonClient';

interface TontonGenieAvatarProps {
  speechText: string;
  isGentleVoice?: boolean;
  isSmiling?: boolean;
  currentLanguage?: Language;
  onStoryRequest?: () => void;
  showStoryButton?: boolean;
  storyButtonLabel?: string;
  onChildSpoke?: (transcript: string, isEnglish: boolean) => void;
  appContext?: TontonAppContext;
  onTontonSpeechChange?: (text: string) => void;
}

export const TontonGenieAvatar: React.FC<TontonGenieAvatarProps> = ({
  speechText,
  isGentleVoice = false,
  isSmiling = false,
  currentLanguage = 'fr',
  onStoryRequest,
  showStoryButton = false,
  storyButtonLabel = 'Raconte Tonton !',
  onChildSpoke,
  appContext,
  onTontonSpeechChange,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [chatInitialMode, setChatInitialMode] = useState<'chat' | 'raconte'>('chat');

  useEffect(() => {
    setVoiceSupported(isSpeechRecognitionSupported());
  }, []);

  // Auto-speak on speechText change if sound is enabled (skip while chat modal handles playback)
  useEffect(() => {
    if (soundEnabled && speechText && !isChatModalOpen) {
      setIsSpeaking(true);
      faireParlerTonton(speechText, currentLanguage === 'en' ? 'en-US' : 'fr-FR', {
        isGentleS1: isGentleVoice,
        onEnd: () => setIsSpeaking(false),
      });
    }
  }, [speechText, soundEnabled, isGentleVoice, currentLanguage, isChatModalOpen]);

  const handleManualSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      couperSonTonton(false);
      setSoundEnabled(true);
      setIsSpeaking(true);
      faireParlerTonton(speechText, currentLanguage === 'en' ? 'en-US' : 'fr-FR', {
        isGentleS1: isGentleVoice,
        onEnd: () => setIsSpeaking(false),
      });
    }
  };

  const toggleSound = () => {
    if (soundEnabled) {
      couperSonTonton(true);
      setIsSpeaking(false);
      setSoundEnabled(false);
    } else {
      couperSonTonton(false);
      setSoundEnabled(true);
      setIsSpeaking(true);
      faireParlerTonton(speechText, currentLanguage === 'en' ? 'en-US' : 'fr-FR', {
        isGentleS1: isGentleVoice,
        onEnd: () => setIsSpeaking(false),
      });
    }
  };

  // Microphone: ouvre l'écran audio 'Tonton t'écoute' avec les 3 gros boutons permanents
  const handleToggleMic = () => {
    stopSpeaking();
    setIsSpeaking(false);
    playDjembeBeat();
    setIsAudioModalOpen(true);
  };

  return (
    <div
      className={`border-2 rounded-2xl p-4 shadow-xl text-amber-50 relative overflow-hidden backdrop-blur-sm transition-all duration-500 ${
        isSmiling
          ? 'bg-gradient-to-r from-amber-900/90 via-stone-900 to-amber-900/90 border-amber-400 ring-4 ring-amber-400/40 shadow-amber-500/20'
          : 'bg-gradient-to-r from-amber-950/90 via-stone-900 to-amber-950/90 border-amber-500/50'
      }`}
    >
      {/* Decorative Golden Pattern Accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-4 relative z-10">
        {/* Mascot Photo with Gold Border and Stars Badge - Never Disappears */}
        <div className="relative group shrink-0">
          <div
            className={`w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-3 ${
              isSmiling
                ? 'border-amber-300 ring-4 ring-amber-400/80 animate-pulse'
                : isSpeaking
                ? 'border-amber-400 ring-4 ring-amber-400/50 animate-pulse'
                : 'border-amber-500/80 shadow-xl'
            } bg-stone-950 transition-all duration-300 relative`}
          >
            <TontonPhoto
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
              alt="Tonton Génie Arbitre Officiel Afri Génie"
              isSmiling={isSmiling}
            />
          </div>

          {/* Golden Badge of 5 Stars (representing S1 to S5) */}
          <div className="absolute -bottom-2 -right-1 bg-black/95 text-amber-400 border border-amber-400/80 rounded-full px-2 py-0.5 text-[10px] font-black tracking-wider flex items-center gap-0.5 shadow-lg">
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>

          {/* Speaking Waves Indicator */}
          {isSpeaking && (
            <div className="absolute -top-1 -right-1 flex gap-0.5 items-end h-4 px-1.5 py-0.5 bg-amber-500 rounded-full shadow">
              <span className="w-0.5 h-2 bg-stone-950 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-0.5 h-3 bg-stone-950 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-0.5 h-2 bg-stone-950 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          )}

          {/* Listening Mic Indicator */}
          {isListeningMic && (
            <div className="absolute -top-2 -left-1 flex items-center gap-1 bg-red-600 text-white px-2 py-0.5 rounded-full text-[10px] font-black animate-pulse shadow-lg">
              <Mic className="w-2.5 h-2.5" />
              <span>Écoute...</span>
            </div>
          )}
        </div>

        {/* Speech Bubble and Dialogue */}
        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-extrabold tracking-wide uppercase text-sm flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Tonton Génie
              </span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                Arbitre Officiel Afri Génie
              </span>
              {isSmiling && (
                <span className="bg-amber-400 text-stone-950 font-black text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow animate-bounce">
                  <Smile className="w-3 h-3" />
                  <span>Sourire ! Smiling !</span>
                </span>
              )}
            </div>

            {/* Quick Interactive Referee Sound & Voice Bar */}
            <div className="flex items-center gap-1.5">
              {/* GROS BOUTON MICRO : L'enfant parle à Tonton Génie */}
              <button
                type="button"
                onClick={handleToggleMic}
                title={isListeningMic ? "Arrêter l'écoute" : "Parler à Tonton Génie (Microphone)"}
                className={`px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all shadow-lg active:scale-95 ${
                  isListeningMic
                    ? 'bg-red-600 text-white animate-pulse ring-4 ring-red-400/50'
                    : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white'
                }`}
              >
                {isListeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span className="font-extrabold">
                  {isListeningMic ? 'J’écoute... / Listening...' : 'Micro : Parle à Tonton !'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setChatInitialMode('chat');
                  setIsChatModalOpen(true);
                }}
                title={
                  currentLanguage === 'en'
                    ? 'Open Tonton Genie Assistant (Referee / Storyteller / Tutor)'
                    : 'Ouvrir Tonton Génie (Parler / Arbitre / Conteur)'
                }
                className="px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{currentLanguage === 'en' ? 'Chat / Referee / Story' : 'Parler / Arbitre / Conteur'}</span>
              </button>

              <button
                type="button"
                onClick={() => playRefereeWhistle()}
                title="Coup de sifflet d'arbitre"
                className="px-2 py-1 bg-amber-900/60 hover:bg-amber-800 text-amber-300 border border-amber-500/30 rounded text-xs flex items-center gap-1 transition-colors"
              >
                <Megaphone className="w-3 h-3" />
                <span className="hidden sm:inline">Sifflet</span>
              </button>

              <button
                type="button"
                onClick={() => playDjembeBeat()}
                title="Rythme de Tam-tam / Djembé"
                className="px-2 py-1 bg-amber-900/60 hover:bg-amber-800 text-amber-300 border border-amber-500/30 rounded text-xs flex items-center gap-1 transition-colors"
              >
                <Disc className="w-3 h-3" />
                <span className="hidden sm:inline">Djembé</span>
              </button>

              <button
                type="button"
                onClick={handleManualSpeak}
                title={isSpeaking ? 'Arrêter la voix' : 'Écouter la voix de Tonton Génie'}
                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded text-xs flex items-center gap-1.5 transition-colors shadow"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isSpeaking ? 'Pause' : 'Parler'}</span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Couper la voix automatique' : 'Activer la voix automatique'}
                className="p-1 rounded bg-stone-800 hover:bg-stone-700 text-amber-200 transition-colors"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-stone-400" />}
              </button>
            </div>
          </div>

          {/* Speech Text Content */}
          <div className="bg-stone-950/80 border border-amber-500/30 rounded-xl p-3 text-sm md:text-base text-amber-100 font-medium leading-relaxed relative shadow-inner">
            <span className="text-amber-400 text-lg mr-1 font-serif">“</span>
            {stripTontonVoiceMarkup(speechText)}
            <span className="text-amber-400 text-lg ml-1 font-serif">”</span>

            {/* Optional Storyteller Button */}
            {showStoryButton && (
              <div className="mt-2.5 pt-2 border-t border-amber-500/20 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (onStoryRequest) {
                      onStoryRequest();
                    } else {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setChatInitialMode('raconte');
                      setIsChatModalOpen(true);
                    }
                  }}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black px-3 py-1 rounded-lg text-xs flex items-center gap-1.5 shadow transition-transform active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {storyButtonLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Écran audio 'Tonton t'écoute' avec les 3 gros boutons permanents */}
      <VoiceRecordingModal
        isOpen={isAudioModalOpen}
        onClose={() => setIsAudioModalOpen(false)}
        onBackToGame={() => setIsAudioModalOpen(false)}
        onSendTranscript={(transcript, isEnglish) => {
          onChildSpoke?.(transcript, isEnglish);
        }}
        currentLanguage={currentLanguage}
        tontonSpeechText={speechText}
      />

      {/* Assistant complet Tonton Génie (5 rôles + [RACONTE]) */}
      <TontonChatModal
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
        context={
          appContext || {
            playerName: 'Petit Génie',
            age: 8,
            collection: 'S2 Cal Culo',
            language: currentLanguage,
          }
        }
        initialMode={chatInitialMode}
        onTontonReply={(reply) => {
          onTontonSpeechChange?.(reply);
        }}
      />
    </div>
  );
};
