import { Language } from '../types';
import { registerTontonVoiceOverride, stripTontonVoiceMarkup } from './audio';

export interface TontonAppContext {
  playerName: string;
  age: number;
  collection: string;
  language: Language;
  cardName?: string;
}

export interface TontonChatTurn {
  role: 'user' | 'model';
  text: string;
}

export interface TontonGenieResponse {
  reply: string;
  speech: string;
}

export async function askTontonGenieWithVoice(params: {
  message?: string;
  history?: TontonChatTurn[];
  context: TontonAppContext;
  mode?: 'chat' | 'raconte';
}): Promise<TontonGenieResponse> {
  const response = await fetch('/api/tonton/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error || `Erreur serveur (${response.status})`);
  }
  if (!data?.reply) {
    throw new Error('Réponse vide de Tonton Génie.');
  }

  const rawReply = String(data.reply);
  const inlineVoix = rawReply.match(/<voix>([\s\S]*?)<\/voix>/i);
  const cleanReply = stripTontonVoiceMarkup(rawReply);
  const speech =
    (typeof data.speech === 'string' && data.speech.trim()) ||
    (inlineVoix ? inlineVoix[1].trim() : '') ||
    cleanReply;

  registerTontonVoiceOverride(cleanReply, speech);

  return {
    reply: cleanReply,
    speech,
  };
}

export async function askTontonGenie(params: {
  message?: string;
  history?: TontonChatTurn[];
  context: TontonAppContext;
  mode?: 'chat' | 'raconte';
}): Promise<string> {
  const result = await askTontonGenieWithVoice(params);
  return result.reply;
}
