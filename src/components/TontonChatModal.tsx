import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  BookOpen,
  Scale,
  Trophy,
  GraduationCap,
  Sparkles,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { TontonPhoto } from './TontonPhoto';
import { TontonAppContext, TontonChatTurn, askTontonGenieWithVoice } from '../utils/tontonClient';
import { faireParlerTonton, stopSpeaking, playDjembeBeat, stripTontonVoiceMarkup } from '../utils/audio';
import { tontonListener, isSpeechRecognitionSupported } from '../utils/speechRecognition';

interface TontonChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: TontonAppContext;
  initialMode?: 'chat' | 'raconte';
  initialMessage?: string;
  onTontonReply?: (reply: string) => void;
}

interface ChatMessage extends TontonChatTurn {
  id: string;
  mode?: 'chat' | 'raconte';
  speech?: string;
}

export const TontonChatModal: React.FC<TontonChatModalProps> = ({
  isOpen,
  onClose,
  context,
  initialMode = 'chat',
  initialMessage,
  onTontonReply,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const scrollBottomRef = useRef<HTMLDivElement | null>(null);
  const autoTriggeredRef = useRef(false);

  const isEn = context.language === 'en';

  useEffect(() => {
    setVoiceSupported(isSpeechRecognitionSupported());
  }, []);

  useEffect(() => {
    scrollBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, errorMsg]);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      tontonListener.stop();
      setIsListening(false);
      setSpeakingMessageId(null);
      autoTriggeredRef.current = false;
      return;
    }

    if (initialMode === 'raconte' && !autoTriggeredRef.current) {
      autoTriggeredRef.current = true;
      void handleSend(
        initialMessage ||
          (isEn
            ? 'Tell me a true story about this card!'
            : 'Raconte-moi une histoire vraie sur cette carte !'),
        'raconte'
      );
    } else if (initialMessage && !autoTriggeredRef.current) {
      autoTriggeredRef.current = true;
      void handleSend(initialMessage, 'chat');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialMode, initialMessage]);

  const speakReply = (id: string, text: string) => {
    if (speakingMessageId === id) {
      stopSpeaking();
      setSpeakingMessageId(null);
      return;
    }
    setSpeakingMessageId(id);
    faireParlerTonton(text, context.language === 'en' ? 'en-US' : 'fr-FR', {
      isGentleS1: context.collection.startsWith('S1'),
      onEnd: () => setSpeakingMessageId(null),
    });
  };

  const handleSend = async (customText?: string, mode: 'chat' | 'raconte' = 'chat') => {
    const trimmed = (customText ?? inputText).trim();
    if (!trimmed && mode !== 'raconte') return;
    if (isLoading) return;

    const displayPrompt =
      trimmed ||
      (isEn ? 'Tell me a story!' : 'Raconte-moi une histoire !');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: displayPrompt,
      mode,
    };

    const historyTurns: TontonChatTurn[] = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText('');
    setErrorMsg(null);
    setIsLoading(true);
    playDjembeBeat();

    try {
      const { reply, speech } = await askTontonGenieWithVoice({
        message: trimmed,
        history: historyTurns,
        context,
        mode,
      });

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: reply,
        speech,
        mode,
      };
      setMessages((prev) => [...prev, modelMsg]);
      onTontonReply?.(reply);
      speakReply(modelMsg.id, speech || reply);
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          (isEn
            ? 'Unable to reach Tonton Genie right now.'
            : 'Impossible de joindre Tonton Génie pour le moment.')
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      tontonListener.stop();
      setIsListening(false);
      return;
    }

    stopSpeaking();
    setSpeakingMessageId(null);
    setErrorMsg(null);
    setIsListening(true);

    tontonListener.start(
      context.language,
      (res) => {
        setInputText(res.transcript);
      },
      (err) => {
        setIsListening(false);
        setErrorMsg(
          isEn
            ? `Microphone notice: ${err}`
            : `Note micro : ${err}`
        );
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleClose = () => {
    stopSpeaking();
    tontonListener.stop();
    setIsListening(false);
    setSpeakingMessageId(null);
    onClose();
  };

  if (!isOpen) return null;

  const quickActions: Array<{
    label: string;
    icon: React.ReactNode;
    mode: 'chat' | 'raconte';
    prompt: string;
    accent: string;
  }> = [
    {
      label: isEn ? 'Tell me a story' : 'Raconte-moi une histoire',
      icon: <BookOpen className="w-3.5 h-3.5" />,
      mode: 'raconte',
      prompt: context.cardName
        ? isEn
          ? `Tell me the story of ${context.cardName}.`
          : `Raconte-moi l'histoire de ${context.cardName}.`
        : isEn
        ? 'Tell me a story from this collection!'
        : 'Raconte-moi une histoire de cette collection !',
      accent: 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30',
    },
    {
      label: isEn ? 'Referee a dispute' : 'Arbitrer un litige',
      icon: <Scale className="w-3.5 h-3.5" />,
      mode: 'chat',
      prompt: isEn
        ? 'We have a rule question in our duel. Can you referee for us?'
        : 'Nous avons un litige sur une règle du jeu. Peux-tu arbitrer ?',
      accent: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30',
    },
    {
      label: isEn ? 'Judge Légendo' : 'Juger Légendo',
      icon: <Trophy className="w-3.5 h-3.5" />,
      mode: 'chat',
      prompt: isEn
        ? 'Judge our S5 Légendo comparison using accuracy, true difference, nuance, and clarity.'
        : 'Juge notre duel S5 Légendo selon exactitude, vraie différence, nuance et clarté.',
      accent: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40 hover:bg-yellow-500/30',
    },
    {
      label: isEn ? 'Tutor hint' : 'Indice Répétiteur',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      mode: 'chat',
      prompt: isEn
        ? 'Give me a first gentle hint without giving away the answer.'
        : 'Donne-moi un premier indice sans me donner la réponse tout de suite.',
      accent: 'bg-sky-500/20 text-sky-300 border-sky-500/40 hover:bg-sky-500/30',
    },
    {
      label: isEn ? 'Explain this card' : 'Expliquer cette carte',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      mode: 'chat',
      prompt: context.cardName
        ? isEn
          ? `Explain the card "${context.cardName}" in simple words.`
          : `Explique-moi la carte « ${context.cardName} » simplement.`
        : isEn
        ? 'Explain how the cards in this collection work.'
        : 'Explique-moi les cartes de cette collection.',
      accent: 'bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-stone-950 border-2 border-amber-500 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl text-white overflow-hidden">
        {/* Header */}
        <div className="shrink-0 p-4 border-b border-amber-500/30 bg-gradient-to-r from-amber-950 via-stone-950 to-amber-950 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden bg-black shrink-0">
              <TontonPhoto
                className="w-full h-full object-cover object-top"
                alt="Tonton Génie"
                isSmiling={!isLoading && messages.some((m) => m.role === 'model')}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-black text-amber-300 truncate">
                Tonton Génie — {isEn ? 'Official Referee & Storyteller' : 'Arbitre, Conteur & Répétiteur'}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-300 mt-0.5">
                <span className="bg-stone-900 border border-stone-700 px-2 py-0.5 rounded font-bold text-white">
                  {context.playerName} ({context.age} {isEn ? 'yrs' : 'ans'})
                </span>
                <span className="bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 rounded font-bold text-amber-300">
                  {context.collection}
                </span>
                <span className="bg-stone-900 border border-stone-700 px-2 py-0.5 rounded font-black text-emerald-300">
                  {context.language.toUpperCase()}
                </span>
                {context.cardName && (
                  <span className="bg-stone-900 border border-stone-700 px-2 py-0.5 rounded font-semibold text-stone-200 truncate max-w-[180px]">
                    🃏 {context.cardName}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={isEn ? 'Close' : 'Fermer'}
            className="w-11 h-11 rounded-full bg-red-600 hover:bg-red-500 text-white border-2 border-white flex items-center justify-center shrink-0 shadow-lg transition-transform active:scale-90 cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Quick Action Chips */}
        <div className="shrink-0 px-4 py-2.5 bg-stone-900/90 border-b border-stone-800 flex flex-wrap gap-1.5">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isLoading}
              onClick={() => void handleSend(action.prompt, action.mode)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 ${action.accent}`}
            >
              {action.icon}
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {/* Conversation Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-950/60">
          {messages.length === 0 && !isLoading && (
            <div className="bg-stone-900/80 border border-amber-500/30 rounded-2xl p-4 text-center space-y-2">
              <p className="text-sm font-bold text-amber-200">
                {isEn
                  ? `Hello ${context.playerName}! Ask Tonton Genie about rules, a Légendo duel, a hint, or tap "Tell me a story".`
                  : `Bonjour ${context.playerName} ! Pose une question à Tonton Génie, demande un arbitrage, un indice ou une histoire.`}
              </p>
              <p className="text-xs text-stone-400">
                {isEn
                  ? 'Grounded strictly in the official AfriGénie rulebook (S1 to S5).'
                  : 'Basé strictement sur les règles officielles Afri Génie (S1 à S5).'}
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md ${
                  msg.role === 'user'
                    ? 'bg-amber-500 text-stone-950 font-bold rounded-br-sm'
                    : 'bg-stone-900 border border-amber-500/40 text-amber-50 rounded-bl-sm'
                }`}
              >
                <div className="whitespace-pre-wrap">{stripTontonVoiceMarkup(msg.text)}</div>

                {msg.role === 'model' && (
                  <div className="mt-2 pt-2 border-t border-stone-800 flex justify-end">
                    <button
                      type="button"
                      onClick={() => speakReply(msg.id, msg.speech || msg.text)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {speakingMessageId === msg.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Stop' : 'Arrêter'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Listen' : 'Écouter'}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-stone-900 border border-amber-500/40 rounded-2xl px-4 py-3 text-xs font-bold text-amber-300 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isEn ? 'Tonton Génie is thinking...' : 'Tonton Génie réfléchit...'}</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-950/80 border border-red-500/60 rounded-xl p-3 text-xs text-red-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={scrollBottomRef} />
        </div>

        {/* Input & Bottom Controls */}
        <div className="shrink-0 p-3 sm:p-4 border-t border-stone-800 bg-stone-950 space-y-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-2"
          >
            {voiceSupported && (
              <button
                type="button"
                onClick={handleToggleMic}
                title={isEn ? 'Speak to Tonton' : 'Parler au micro'}
                className={`p-3 rounded-xl border font-bold transition-all cursor-pointer shrink-0 ${
                  isListening
                    ? 'bg-red-600 border-red-400 text-white animate-pulse'
                    : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-amber-300'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              placeholder={
                isEn
                  ? 'Ask Tonton a question, explain an answer, or ask for a story...'
                  : 'Pose une question à Tonton, explique ta réponse ou demande une histoire...'
              }
              className="flex-1 bg-stone-900 border border-stone-700 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-400 focus:outline-none"
            />

            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 disabled:text-stone-500 text-stone-950 font-black text-sm flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{isEn ? 'Send' : 'Envoyer'}</span>
            </button>
          </form>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 shadow cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Back to game' : 'Retour au jeu'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TontonChatModal;
