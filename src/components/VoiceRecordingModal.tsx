import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, X, Volume2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { playDjembeBeat, playSuccessChime, faireParlerTonton, stopSpeaking, stripTontonVoiceMarkup } from '../utils/audio';
import { TontonPhoto } from './TontonPhoto';

export interface VoiceRecordingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToGame?: () => void;
  onSendTranscript: (transcript: string, isEnglish: boolean) => void;
  currentLanguage: Language;
  suggestedChips?: string[];
  contextHint?: string;
  tontonSpeechText?: string;
}

// ============================================
// ÉCRAN AUDIO "TONTON T'ÉCOUTE"
// 3 GROS BOUTONS PERMANENTS EN BAS :
// 1. ▶ Écouter Tonton / Listen to Tonton
// 2. 🎤 Parler encore / Speak again
// 3. ⬅ Retour au jeu / Back to game
// + CROIX 'X' PROÉMINENTE EN HAUT À DROITE
// ============================================
export const VoiceRecordingModal: React.FC<VoiceRecordingModalProps> = ({
  isOpen,
  onClose,
  onBackToGame,
  onSendTranscript,
  currentLanguage,
  suggestedChips = [],
  contextHint,
  tontonSpeechText,
}) => {
  const [texteEnfant, setTexteEnfant] = useState<string>('');
  const [reponseTonton, setReponseTonton] = useState<string>('');
  const [statut, setStatut] = useState<'pret' | 'ecoute' | 'compris' | 'repondu' | 'pas-entendu'>('pret');

  const [isSpeakingTonton, setIsSpeakingTonton] = useState(false);
  const [hasFinishedSpeaking, setHasFinishedSpeaking] = useState(false);

  const recognitionRef = useRef<any>(null);
  const texteEnfantRef = useRef<string>('');
  const lastSpokenRef = useRef<string>('');
  const isEnglishDetectedRef = useRef<boolean>(false);

  const isEn = currentLanguage === 'en';

  // Synchronisation avec texte Tonton externe
  useEffect(() => {
    if (tontonSpeechText && tontonSpeechText !== reponseTonton) {
      setReponseTonton(tontonSpeechText);
    }
  }, [tontonSpeechText]);

  // Réinitialisation et démarrage automatique à l'ouverture du modal
  useEffect(() => {
    if (isOpen) {
      setTexteEnfant('');
      texteEnfantRef.current = '';
      setReponseTonton(tontonSpeechText || '');
      setStatut('pret');
      setHasFinishedSpeaking(false);
      demarrerMicro();
    } else {
      arreterMicro();
      stopSpeaking();
      setIsSpeakingTonton(false);
    }

    return () => {
      arreterMicro();
    };
  }, [isOpen]);

  // Démarrer la reconnaissance vocale en direct
  function demarrerMicro() {
    if (typeof window === 'undefined') return;

    arreterMicro();
    stopSpeaking();
    setIsSpeakingTonton(false);
    playDjembeBeat();

    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      console.warn("SpeechRecognition non supporté sur ce navigateur.");
      setStatut('pret');
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = isEn ? 'en-US' : 'fr-FR';
      recognition.interimResults = true;
      recognition.continuous = false;

      recognitionRef.current = recognition;
      setStatut('ecoute');
      setTexteEnfant('');
      texteEnfantRef.current = '';
      setReponseTonton('');

      recognition.onresult = (event: any) => {
        let texte = '';
        for (let i = 0; i < event.results.length; i++) {
          texte += event.results[i][0].transcript;
        }

        texteEnfantRef.current = texte;
        setTexteEnfant(texte);

        const isEnWords = Boolean(
          texte.match(/\b(hello|help|dog|apple|book|pen|house|please|who|what|where|how|one|two|three|four|five|six|seven|eight|nine|ten)\b/i)
        );
        isEnglishDetectedRef.current = isEnWords || isEn;
      };

      recognition.onerror = (event: any) => {
        console.warn('Micro recognition notice:', event?.error);
      };

      recognition.onend = () => {
        const spoken = texteEnfantRef.current.trim();

        if (!spoken || spoken === '') {
          const msg = isEn
            ? "I didn't hear clearly, speak louder my champion, I am listening to you!"
            : "Je n'ai pas bien entendu, parle plus fort mon champion, je t'écoute !";
          setReponseTonton(msg);
          lastSpokenRef.current = msg;
          setIsSpeakingTonton(true);
          setHasFinishedSpeaking(false);
          faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR', {
            onEnd: () => {
              setIsSpeakingTonton(false);
              setHasFinishedSpeaking(true);
            },
          });
          setStatut('pas-entendu');
        } else {
          playSuccessChime();
          onSendTranscript(spoken, isEnglishDetectedRef.current || isEn);

          const msg =
            tontonSpeechText ||
            (isEn
              ? `I heard: "${spoken}". Great job! You spoke well, I am proud of you!`
              : `J'ai bien entendu : « ${spoken} ». Bravo ! Tu as bien parlé, je suis fier de toi !`);

          setReponseTonton(msg);
          lastSpokenRef.current = msg;
          setIsSpeakingTonton(true);
          setHasFinishedSpeaking(false);
          setStatut('repondu');

          setTimeout(() => {
            faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR', {
              onEnd: () => {
                setIsSpeakingTonton(false);
                setHasFinishedSpeaking(true);
              },
            });
          }, 100);
        }
      };

      recognition.start();
    } catch (err) {
      console.warn("Erreur démarrage micro:", err);
      setStatut('pret');
    }
  }

  function arreterMicro() {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignorer si déjà arrêté
      }
      recognitionRef.current = null;
    }
  }

  const handleToggleMic = () => {
    if (statut === 'ecoute') {
      arreterMicro();
      setStatut('compris');
    } else {
      demarrerMicro();
    }
  };

  const handleChipClick = (chip: string) => {
    arreterMicro();
    playDjembeBeat();
    texteEnfantRef.current = chip;
    setTexteEnfant(chip);

    onSendTranscript(chip, isEn);
    const msg = isEn
      ? `I heard: "${chip}". Great job! You spoke well!`
      : `J'ai bien entendu : « ${chip} ». Bravo ! Tu as bien parlé, je suis fier de toi !`;
    setReponseTonton(msg);
    setIsSpeakingTonton(true);
    setHasFinishedSpeaking(false);
    setStatut('repondu');

    faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR', {
      onEnd: () => {
        setIsSpeakingTonton(false);
        setHasFinishedSpeaking(true);
      },
    });
  };

  const handleSendManual = () => {
    const textToSend = (texteEnfantRef.current || texteEnfant).trim();
    if (!textToSend) return;

    arreterMicro();
    playSuccessChime();
    onSendTranscript(textToSend, isEnglishDetectedRef.current || isEn);

    const msg =
      tontonSpeechText ||
      (isEn
        ? `I heard: "${textToSend}". Great job!`
        : `J'ai bien entendu : « ${textToSend} ». Bravo ! Tu as bien parlé, je suis fier de toi !`);

    setReponseTonton(msg);
    lastSpokenRef.current = msg;
    setIsSpeakingTonton(true);
    setHasFinishedSpeaking(false);
    setStatut('repondu');

    faireParlerTonton(msg, isEn ? 'en-US' : 'fr-FR', {
      onEnd: () => {
        setIsSpeakingTonton(false);
        setHasFinishedSpeaking(true);
      },
    });
  };

  // ============================================
  // LES 3 ACTIONS PERMANENTES
  // ============================================

  // 1. ▶ Écouter Tonton / Listen to Tonton
  const handlePlayTontonSpeech = () => {
    const text =
      reponseTonton ||
      tontonSpeechText ||
      (isEn ? 'I heard your message, little genius!' : "J'ai bien entendu ton message, petit génie !");
    setIsSpeakingTonton(true);
    setHasFinishedSpeaking(false);
    lastSpokenRef.current = text;
    faireParlerTonton(text, isEn ? 'en-US' : 'fr-FR', {
      onEnd: () => {
        setIsSpeakingTonton(false);
        setHasFinishedSpeaking(true);
      },
    });
  };

  // 2. 🎤 Parler encore / Speak again
  const handleSpeakAgain = () => {
    stopSpeaking();
    setIsSpeakingTonton(false);
    setHasFinishedSpeaking(false);
    demarrerMicro();
  };

  // 3. ⬅ Retour au jeu / Back to game (callback préservant l'état du jeu et la même carte)
  const handleBackToGame = () => {
    arreterMicro();
    stopSpeaking();
    setIsSpeakingTonton(false);
    if (onBackToGame) {
      onBackToGame();
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Fenêtre modale avec en-tête fixe et pied de page permanent */}
      <div className="bg-gradient-to-b from-stone-900 via-stone-950 to-black border-2 border-amber-500 rounded-3xl max-w-lg w-full shadow-2xl text-white relative flex flex-col max-h-[92vh] overflow-hidden">
        
        {/* ================= HEADER (PINNED) ================= */}
        <div className="shrink-0 p-4 sm:p-5 border-b border-amber-500/30 flex items-center justify-between gap-3 bg-stone-950/90 relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden shrink-0 bg-black shadow-md">
              <TontonPhoto
                className="w-full h-full object-cover object-top"
                isSmiling={isSpeakingTonton || statut === 'repondu'}
              />
            </div>
            <div>
              <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/40 inline-flex items-center gap-1.5 shadow-sm">
                🎙️ {isEn ? "Tonton is listening / Tonton t'écoute" : "Tonton t'écoute / Tonton is listening"}
              </span>
              <h3 className="text-base sm:text-lg font-black text-white mt-1 leading-tight">
                {statut === 'ecoute'
                  ? isEn
                    ? 'Tonton is listening... Speak with your voice !'
                    : 'Tonton t’écoute... Parle avec ta voix !'
                  : statut === 'repondu'
                  ? isEn
                    ? 'Tonton Genie Answers You !'
                    : 'Tonton Génie te répond !'
                  : statut === 'pas-entendu'
                  ? isEn
                    ? 'Speak louder, little champion !'
                    : 'Parle plus fort, petit champion !'
                  : isEn
                  ? "Tonton is listening : Tap mic to speak !"
                  : "Tonton t'écoute : Touche le micro pour parler !"}
              </h3>
            </div>
          </div>

          {/* CROIX 'X' PROÉMINENTE EN HAUT À DROITE - RETOUR AU JEU IMMÉDIAT SANS INTERROMPRE LE FLUX */}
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

        {/* ================= CORPS SCROLLABLE AVEC LES 2 BULLES ================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          
          {/* ZONE CENTRALE MICRO AVEC ONDES */}
          <div className="bg-stone-950 border border-stone-800 rounded-2xl p-4 text-center space-y-3.5 shadow-inner">
            
            {/* Grand bouton micro interactif */}
            <div className="flex flex-col items-center justify-center pt-1">
              <button
                type="button"
                onClick={handleToggleMic}
                className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all cursor-pointer ${
                  statut === 'ecoute'
                    ? 'bg-red-600 text-white animate-pulse ring-8 ring-red-500/30 scale-105'
                    : 'bg-gradient-to-tr from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 hover:scale-105'
                }`}
                title={statut === 'ecoute' ? 'Arrêter le micro' : 'Allumer le micro'}
              >
                {statut === 'ecoute' ? (
                  <Mic className="w-10 h-10 text-white" />
                ) : (
                  <MicOff className="w-10 h-10" />
                )}
              </button>

              <div className="text-xs sm:text-sm font-bold text-amber-300 mt-2">
                {statut === 'ecoute'
                  ? isEn
                    ? '● Recording in real time... Speak now !'
                    : '● Enregistrement en direct... Parle maintenant !'
                  : statut === 'pas-entendu'
                  ? isEn
                    ? '⚠️ Speak a bit louder, tap to retry !'
                    : '⚠️ Parle un peu plus fort, touche pour réessayer !'
                  : isEn
                  ? 'Tap mic to start or stop'
                  : 'Touche le micro pour parler'}
              </div>
            </div>

            {/* Ondes sonores animées pendant l'écoute */}
            {statut === 'ecoute' && (
              <div className="flex items-center justify-center gap-1.5 h-6">
                <span className="w-1.5 h-3 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-6 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-4 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.45s]"></span>
                <span className="w-1.5 h-6 bg-red-400 rounded-full animate-bounce [animation-delay:-0.2s]"></span>
                <span className="w-1.5 h-3 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.35s]"></span>
              </div>
            )}

            {contextHint && (
              <p className="text-[11px] text-amber-300/80 font-medium italic">{contextHint}</p>
            )}

            {/* Suggestions rapides (chips) */}
            {suggestedChips.length > 0 && (
              <div className="text-left pt-1">
                <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-1.5">
                  {isEn ? 'Or tap what you want to say:' : 'Ou touche ce que tu veux dire :'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedChips.map((chip, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                        texteEnfant === chip
                          ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md scale-105'
                          : 'bg-stone-900 hover:bg-stone-850 text-stone-200 border-stone-700'
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* BULLE 1 : "Tu as dit" (fond blanc) */}
          {texteEnfant && (
            <div
              style={{ background: 'white', padding: 12, borderRadius: 12 }}
              className="text-stone-950 shadow-xl border-2 border-amber-300 animate-fadeIn"
            >
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-stone-600 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">🎤</span>
                  <b className="text-stone-900">Tu as dit :</b>
                  <span className="text-[10px] text-stone-500 font-normal">/ You said :</span>
                </div>
                {statut === 'ecoute' && (
                  <span className="text-[10px] bg-red-600 text-white font-black px-2 py-0.5 rounded-full animate-pulse">
                    En direct...
                  </span>
                )}
              </div>
              <div className="text-base sm:text-lg font-black text-stone-950 leading-snug">
                « {texteEnfant} »
              </div>
            </div>
          )}

          {/* BULLE 2 : "Tonton répond" (fond or #FFD700) */}
          {reponseTonton && (
            <div
              style={{ background: '#FFD700', padding: 12, borderRadius: 12 }}
              className="text-stone-950 shadow-2xl border-2 border-amber-500 animate-fadeIn"
            >
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-stone-900 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">🧔</span>
                  <b>Tonton Génie répond :</b>
                  <span className="text-[10px] text-stone-800 font-normal">/ Tonton Genie answers :</span>
                </div>
                {isSpeakingTonton ? (
                  <span className="text-[10px] bg-stone-950 text-amber-300 font-black px-2.5 py-0.5 rounded-full animate-pulse flex items-center gap-1 shadow">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Tonton parle...</span>
                  </span>
                ) : hasFinishedSpeaking ? (
                  <span className="text-[10px] bg-emerald-700 text-white font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Écouté</span>
                  </span>
                ) : null}
              </div>
              <div className="text-sm sm:text-base font-black text-stone-950 leading-relaxed">
                “ {stripTontonVoiceMarkup(reponseTonton)} ”
              </div>
            </div>
          )}

          {/* Bouton d'envoi si texte saisi mais pas encore validé */}
          {statut !== 'repondu' && texteEnfant.trim() && (
            <button
              type="button"
              onClick={handleSendManual}
              className="w-full py-3.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 active:scale-95 animate-pulse cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {isEn ? 'Validate message with Tonton' : 'Valider ce message avec Tonton'}
              </span>
            </button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* STICKY FOOTER : LES 3 GROS BOUTONS PERMANENTS DEMANDÉS EN BAS            */}
        {/* '▶ Écouter Tonton / Listen to Tonton'                                    */}
        {/* '🎤 Parler encore / Speak again'                                         */}
        {/* '⬅ Retour au jeu / Back to game'                                         */}
        {/* ========================================================================= */}
        <div className="shrink-0 p-3 sm:p-4 bg-stone-950 border-t-2 border-amber-500 shadow-2xl sticky bottom-0 z-30">
          <div className="flex flex-col sm:flex-row gap-2.5 w-full">
            
            {/* BOUTON 1 : ▶ Écouter Tonton / Listen to Tonton */}
            <button
              type="button"
              onClick={handlePlayTontonSpeech}
              className="flex-1 min-h-[58px] py-3 px-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-stone-950 font-black shadow-lg shadow-amber-950/40 active:scale-[0.97] transition-all cursor-pointer flex flex-col items-center justify-center text-center border-2 border-amber-200 select-none touch-manipulation hover:shadow-amber-400/20"
              title="▶ Écouter Tonton / Listen to Tonton"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black leading-tight">
                <Volume2 className="w-4 h-4 shrink-0 text-stone-950" />
                <span>▶ Écouter Tonton / Listen to Tonton</span>
              </div>
              <span className="text-[10px] font-bold text-stone-900/90 mt-0.5">
                {isSpeakingTonton ? '🔊 Tonton parle...' : 'Écouter la voix de Tonton'}
              </span>
            </button>

            {/* BOUTON 2 : 🎤 Parler encore / Speak again */}
            <button
              type="button"
              onClick={handleSpeakAgain}
              className="flex-1 min-h-[58px] py-3 px-3 rounded-2xl bg-stone-900 hover:bg-stone-850 text-white border-2 border-red-500 hover:border-red-400 font-black shadow-lg shadow-black/50 active:scale-[0.97] transition-all cursor-pointer flex flex-col items-center justify-center text-center select-none touch-manipulation hover:shadow-red-500/10"
              title="🎤 Parler encore / Speak again"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black text-amber-300 leading-tight">
                <Mic className="w-4 h-4 shrink-0 text-red-400 animate-pulse" />
                <span>🎤 Parler encore / Speak again</span>
              </div>
              <span className="text-[10px] font-bold text-stone-300 mt-0.5">
                {statut === 'ecoute' ? '🔴 En direct : je t’écoute...' : 'Réenregistrer un nouvel audio'}
              </span>
            </button>

            {/* BOUTON 3 : ⬅ Retour au jeu / Back to game */}
            <button
              type="button"
              onClick={handleBackToGame}
              className="flex-1 min-h-[58px] py-3 px-3 rounded-2xl font-black shadow-xl active:scale-[0.97] transition-all cursor-pointer flex flex-col items-center justify-center text-center border-2 border-emerald-300 select-none touch-manipulation bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-white"
              title="⬅ Retour au jeu / Back to game (sur la même carte)"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black leading-tight">
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>⬅ Retour au jeu / Back to game</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-100 mt-0.5">
                Même carte / Exact same card
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export const EcranAudio = VoiceRecordingModal;
export default VoiceRecordingModal;
