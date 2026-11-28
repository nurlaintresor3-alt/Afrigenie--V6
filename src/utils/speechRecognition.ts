// Web Speech Recognition wrapper supporting French & English speech input

export interface SpeechRecognitionResultPayload {
  transcript: string;
  isEnglish: boolean;
}

// Window declaration for cross-browser speech recognition
declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export class TontonVoiceListener {
  private recognition: any = null;
  private isListening = false;
  private onResultCallback?: (result: SpeechRecognitionResultPayload) => void;
  private onErrorCallback?: (err: string) => void;
  private onEndCallback?: () => void;

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognitionClass) {
        this.recognition = new SpeechRecognitionClass();
        this.recognition.continuous = false;
        this.recognition.interimResults = true; // Affiche en direct pendant que l'enfant parle
        this.recognition.lang = 'fr-FR'; // will also detect english phrases
      }
    }
  }

  public start(
    preferredLang: 'fr' | 'en' = 'fr',
    onResult: (result: SpeechRecognitionResultPayload) => void,
    onError?: (err: string) => void,
    onEnd?: () => void
  ) {
    if (!this.recognition) {
      onError?.("La reconnaissance vocale n'est pas supportée sur ce navigateur.");
      return;
    }

    this.onResultCallback = onResult;
    this.onErrorCallback = onError;
    this.onEndCallback = onEnd;

    this.recognition.lang = preferredLang === 'en' ? 'en-US' : 'fr-FR';

    this.recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      // Basic language detection on transcript
      const englishWordMatches = transcript.match(/\b(hello|help|dog|apple|book|pen|house|please|who|what|where|how|one|two|three|four|five|six|seven|eight|nine|ten)\b/i);
      const isEnglish = Boolean(englishWordMatches || preferredLang === 'en');

      this.onResultCallback?.({
        transcript: transcript.trim(),
        isEnglish,
      });
    };

    this.recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      this.onErrorCallback?.(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.onEndCallback?.();
    };

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (e) {
      console.warn('Recognition start error:', e);
    }
  }

  public stop() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn('Recognition stop error:', e);
      }
      this.isListening = false;
    }
  }

  public getIsListening(): boolean {
    return this.isListening;
  }
}

export const tontonListener = new TontonVoiceListener();
