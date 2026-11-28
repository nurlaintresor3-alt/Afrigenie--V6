/**
 * Web Audio API synthesizer & Web Speech API TTS for Tonton Génie
 * Voix d'HOMME grave, pitch 0.6
 * Prononciation officielle : "Afri Génie" en 2 mots séparés (JAMAIS "afrigenie" collé ni "a-f-r-i-g-e-n-i-e")
 * Beaux noms sans codes : "afri génie découverte", "cal culo", "conjugueur", "alfa valeur", "léjendo"
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play official referee double whistle
export function playRefereeWhistle() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [0, 0.18].forEach((offset) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2600, now + offset);
    osc.frequency.exponentialRampToValueAtTime(2950, now + offset + 0.05);
    osc.frequency.exponentialRampToValueAtTime(2700, now + offset + 0.12);

    gain.gain.setValueAtTime(0, now + offset);
    gain.gain.linearRampToValueAtTime(0.35, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + offset);
    osc.stop(now + offset + 0.14);
  });
}

// Play traditional Djembe drum resonance
export function playDjembeBeat() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Bass resonance
  const oscBass = ctx.createOscillator();
  const gainBass = ctx.createGain();
  oscBass.type = 'triangle';
  oscBass.frequency.setValueAtTime(140, now);
  oscBass.frequency.exponentialRampToValueAtTime(55, now + 0.25);

  gainBass.gain.setValueAtTime(0.7, now);
  gainBass.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  oscBass.connect(gainBass);
  gainBass.connect(ctx.destination);
  oscBass.start(now);
  oscBass.stop(now + 0.36);

  // Slap tone
  const oscSlap = ctx.createOscillator();
  const gainSlap = ctx.createGain();
  oscSlap.type = 'sine';
  oscSlap.frequency.setValueAtTime(420, now);
  oscSlap.frequency.exponentialRampToValueAtTime(220, now + 0.08);

  gainSlap.gain.setValueAtTime(0.35, now);
  gainSlap.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  oscSlap.connect(gainSlap);
  gainSlap.connect(ctx.destination);
  oscSlap.start(now);
  oscSlap.stop(now + 0.11);
}

// Play soft chronometer tick
export function playChronoTick() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1050, now);
  osc.frequency.exponentialRampToValueAtTime(600, now + 0.03);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.04);
}

// Play victory / success chime
export function playSuccessChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    gain.gain.setValueAtTime(0, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.28, now + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.36);
  });
}

// Play Mission Siren fanfare
export function playAlertSiren() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const startT = now + i * 0.25;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(580, startT);
    osc.frequency.linearRampToValueAtTime(940, startT + 0.12);
    osc.frequency.linearRampToValueAtTime(620, startT + 0.24);

    gain.gain.setValueAtTime(0.2, startT);
    gain.gain.exponentialRampToValueAtTime(0.01, startT + 0.24);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startT);
    osc.stop(startT + 0.25);
  }
}

// ==================== Text Pre-Processing for Tonton Génie TTS ====================
/**
 * RÈGLES CRUCIALES DE PRONONCIATION DE TONTON GÉNIE :
 * 1. La clé du jeu, c'est le mot AFRIGENIE.
 *    Ne dis JAMAIS "afrigenie" collé, ni "a-f-r-i-g-e-n-i-e".
 *    Dis TOUJOURS "afri génie", en 2 mots séparés : "afri" puis "génie".
 * 2. Avant de parler, remplace toujours "afrigenie" par "afri génie" et mets tout en minuscules.
 * 3. Ne lis JAMAIS les codes techniques (MPK-..., D|31, etc.), lis seulement les beaux noms :
 *    - afrigenie decouverte = "afri génie découverte"
 *    - calculo = "cal culo"
 *    - conjugueur = "conjugueur"
 *    - alfavaleur = "alfa valeur"
 *    - legendo = "léjendo"
 */
const CHAPTER_15_FR_PRONUNCIATION: Array<[RegExp, string]> = [
  [/\bPatrice\s+Lumumba\b/gi, 'patriss loumoumba'],
  [/\bLumumba\b/gi, 'loumoumba'],
  [/\bSimon\s+Kimbangu\b/gi, 'simon kimbangou'],
  [/\bKimbangu\b/gi, 'kimbangou'],
  [/\bThomas\s+Sankara\b/gi, 'tomass sankara'],
  [/\bDenis\s+Mukwege\b/gi, 'deni moukwégué'],
  [/\bMukwege\b/gi, 'moukwégué'],
  [/\bNelson\s+Mandela\b/gi, 'nèlsonne mandéla'],
  [/\bMandela\b/gi, 'mandéla'],
  [/\bLeymah\s+Gbowee\b/gi, 'lémah gbowi'],
  [/\bGbowee\b/gi, 'gbowi'],
  [/\bAliko\s+Dangote\b/gi, 'aliko dangoté'],
  [/\bDangote\b/gi, 'dangoté'],
  [/\bKwame\s+Nkrumah\b/gi, 'kouamé enkrouma'],
  [/\bNkrumah\b/gi, 'enkrouma'],
  [/\bSamuel\s+Eto['’]o\b/gi, 'samuel éto-o'],
  [/\bEto['’]o\b/gi, 'éto-o'],
  [/\bDidier\s+Drogba\b/gi, 'didié drogba'],
  [/\bF[eé]lix\s+Tshisekedi\b/gi, 'félix tchisékédi'],
  [/\bTshisekedi\b/gi, 'tchisékédi'],
  [/\bMiriam\s+Makeba\b/gi, 'miriame makéba'],
  [/\bMakeba\b/gi, 'makéba'],
  [/\bWangari\s+Maathai\b/gi, 'ouangari maataï'],
  [/\bMaathai\b/gi, 'maataï'],
  [/\bOusmane\s+Semb[eè]ne\b/gi, 'ousmane semmbène'],
  [/\bSemb[eè]ne\b/gi, 'semmbène'],
  [/\bYaa\s+Asantewaa\b/gi, 'yaa asantéwaa'],
  [/\bAsantewaa\b/gi, 'asantéwaa'],
  [/\bSalif\s+Keita\b/gi, 'salif kéïta'],
  [/\bJohn\s+Magufuli\b/gi, 'djonne magoufouli'],
  [/\bMagufuli\b/gi, 'magoufouli'],
  [/\bAlbert\s+Luthuli\b/gi, 'albère loutouli'],
  [/\bLuthuli\b/gi, 'loutouli'],
  [/\bR\.?D\.?C\.?\b/g, 'république démocratique du congo'],
  [/\bKinshasa\b/gi, 'kinchassa'],
  [/\bBurkina\s+Faso\b/gi, 'bourkina fasso'],
  [/\bPretoria\b/gi, 'prétoria'],
  [/\bLiberia\b/gi, 'libéria'],
  [/\bNigeria\b/gi, 'nijéria'],
  [/\bAbuja\b/gi, 'abouja'],
  [/\bConakry\b/gi, 'konakri'],
  [/\bGhana\b/gi, 'gana'],
  [/\bAccra\b/gi, 'akra'],
  [/\bKenya\b/gi, 'kénya'],
  [/\bNairobi\b/gi, 'naïrobi'],
];

export function stripTontonVoiceMarkup(text: string): string {
  if (!text) return '';
  return text
    .replace(/<voix\b[^>]*>[\s\S]*?<\/voix>/gi, '')
    .replace(/<voix\b[^>]*>[\s\S]*$/gi, '')
    .replace(/<\/voix>/gi, '')
    .replace(/<\/?(en|fr)\b[^>]*>/gi, '')
    .trim();
}

const voiceOverrideCache = new Map<string, string>();

export function registerTontonVoiceOverride(displayText: string, voiceSpeech: string) {
  const cleanKey = stripTontonVoiceMarkup(displayText).trim();
  const cleanVal = (voiceSpeech || '').trim();
  if (!cleanKey || !cleanVal) return;
  if (voiceOverrideCache.size >= 60) {
    const firstKey = voiceOverrideCache.keys().next().value;
    if (firstKey) voiceOverrideCache.delete(firstKey);
  }
  voiceOverrideCache.set(cleanKey, cleanVal);
}

export function resolveTontonVoiceText(rawText: string): string {
  if (!rawText) return '';
  const inlineVoix = rawText.match(/<voix\b[^>]*>([\s\S]*?)<\/voix>/i);
  if (inlineVoix && inlineVoix[1].trim()) {
    return inlineVoix[1].trim();
  }
  const stripped = stripTontonVoiceMarkup(rawText);
  return voiceOverrideCache.get(stripped) || stripped;
}

export function prepareTontonSpeechText(rawText: string, lang: 'fr' | 'en' = 'fr'): string {
  if (!rawText) return '';
  let text = rawText;

  // 0. Remove any leftover XML voice markup and markdown formatting
  text = text.replace(/<\/?(voix|en|fr)\b[^>]*>/gi, ' ');
  text = text.replace(/\*\*/g, '');
  text = text.replace(/[#*_\n\r\t]/g, ' ');

  // 1. Remove all MPK technical codes completely (e.g. MPK-DEC-001, MPK-CAL-002, etc.)
  text = text.replace(/MPK-[A-Z0-9-]+/gi, ' ');

  // 2. Remove isolated card codes like S1-01, S2-03, etc.
  text = text.replace(/\bS[1-5]-[0-9]+\b/gi, ' ');

  // 3. Format perturbation codes like D|31, C|30, G|28 to natural words
  text = text.replace(/\b([A-Z])\|([0-9]+)\b/g, '$1 $2');

  // 4. Series names normalization with beautiful requested phonetics:
  text = text.replace(/\bafrigenie\s+d[eé]couverte\b/gi, 'afri génie découverte');
  text = text.replace(/\bd[eé]couverte\b/gi, 'découverte');
  text = text.replace(/\bcalculo\b/gi, 'cal culo');
  text = text.replace(/\balfavaleur\b/gi, 'alfa valeur');
  text = text.replace(/\blegendo\b/gi, 'léjendo');

  // Replace shorthand S1 to S5 with beautiful spoken equivalents
  text = text.replace(/\bS1\b/g, 'série un, afri génie découverte,');
  text = text.replace(/\bS2\b/g, 'série deux, cal culo,');
  text = text.replace(/\bS3\b/g, 'série trois, conjugueur,');
  text = text.replace(/\bS4\b/g, 'série quatre, alfa valeur,');
  text = text.replace(/\bS5\b/g, 'série cinq, léjendo,');

  // 5. Replace any remaining instance of afrigenie (separated letters, dash-separated, or joined)
  text = text.replace(/a-f-r-i-g-e-n-i-e/gi, 'afri génie');
  text = text.replace(/a\s+f\s+r\s+i\s+g\s+e\s+n\s+i\s+e/gi, 'afri génie');
  text = text.replace(/afrigenie/gi, 'afri génie');
  text = text.replace(/afri-génie/gi, 'afri génie');
  text = text.replace(/afrigénie/gi, 'afri génie');

  // 5b. Apply Chapter 15 African names & places pronunciation guide when speaking French
  if (lang === 'fr') {
    for (const [pattern, replacement] of CHAPTER_15_FR_PRONUNCIATION) {
      text = text.replace(pattern, replacement);
    }
  }

  // 6. Clean emojis, punctuation & special symbols that cause strange speech pauses
  text = text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}\u{200D}]/gu, ' ');
  text = text.replace(/[•★✓✗✔✖⇄↔→➔—–|«»“…◆●►▸~^@#\\[\]{}]/g, ' ');
  text = text.replace(/\(\s*([^)]+)\s*\)/g, ' $1 '); // unwrap parentheses
  text = text.replace(/\s+/g, ' ').trim();

  // 7. Mettre TOUT en minuscules comme demandé explicitement
  text = text.toLowerCase();

  // Final assurance: strictly replace any lingering "afrigenie" in lowercase with "afri génie"
  text = text.replace(/afrigenie/g, 'afri génie');

  return text;
}

// ===== TONTON BILINGUE - BONNE PRONONCIATION =====
// 1. On cherche les 2 meilleures voix dans l'appareil (Français + Anglais)
export let voixFrancaise: SpeechSynthesisVoice | null = null;
export let voixAnglaise: SpeechSynthesisVoice | null = null;

export function chargerLesVoix() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voix = window.speechSynthesis.getVoices();

  // Voix française (priorité aux voix masculines naturelles)
  const frVoices = voix.filter((v) => v.lang.toLowerCase().startsWith('fr'));
  const maleNamesFR = ['thomas', 'nicolas', 'henri', 'paul', 'mathieu', 'antoine', 'male', 'homme', 'guy', 'claude', 'bernard', 'french male'];
  voixFrancaise =
    frVoices.find((v) => maleNamesFR.some((m) => v.name.toLowerCase().includes(m))) ||
    frVoices.find(
      (v) =>
        !['amelie', 'amélie', 'celine', 'céline', 'hortense', 'marie', 'female', 'femme', 'virginie', 'denise', 'julie', 'chantal', 'audrey'].some((f) =>
          v.name.toLowerCase().includes(f)
        )
    ) ||
    frVoices[0] ||
    null;

  // Voix anglaise (priorité aux voix américaines en-US naturelles/masculines, claires pour les enfants)
  const enVoices = voix.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const maleNamesEN = ['david', 'alex', 'george', 'daniel', 'fred', 'oliver', 'aaron', 'male', 'natural', 'guy', 'english male'];
  voixAnglaise =
    enVoices.find((v) => v.lang.toLowerCase() === 'en-us' && maleNamesEN.some((m) => v.name.toLowerCase().includes(m))) ||
    enVoices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    enVoices.find((v) => maleNamesEN.some((m) => v.name.toLowerCase().includes(m))) ||
    enVoices[0] ||
    null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = chargerLesVoix;
  chargerLesVoix();
}

let currentUtterance: SpeechSynthesisUtterance | null = null;
let dispatchTimer: ReturnType<typeof setTimeout> | null = null;
let activePlaybackId = 0;

// ============================================
// TONTON GÉNIE - IL PARLE TOUJOURS
// AFRIGENIE V6 - Contrôle audio global
// ============================================
export let sonCoupe = false;

export function couperSonTonton(valeur: boolean) {
  sonCoupe = valeur;
  if (valeur) {
    stopSpeaking();
  }
}

export function stopSpeaking() {
  activePlaybackId += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (dispatchTimer) {
      clearTimeout(dispatchTimer);
      dispatchTimer = null;
    }
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

export interface VoiceSegment {
  text: string;
  lang: 'fr' | 'en';
}

export function parseVoiceSegments(rawText: string, baseLang: 'fr' | 'en' = 'fr'): VoiceSegment[] {
  const resolved = resolveTontonVoiceText(rawText);
  if (!resolved) return [];

  const parts = resolved.split(/(<en\b[^>]*>[\s\S]*?<\/en>|<fr\b[^>]*>[\s\S]*?<\/fr>)/gi);
  const segments: VoiceSegment[] = [];

  for (const part of parts) {
    if (!part) continue;
    const enMatch = part.match(/^<en\b[^>]*>([\s\S]*?)<\/en>$/i);
    const frMatch = part.match(/^<fr\b[^>]*>([\s\S]*?)<\/fr>$/i);
    const segLang: 'fr' | 'en' = enMatch ? 'en' : frMatch ? 'fr' : baseLang;
    const inner = enMatch ? enMatch[1] : frMatch ? frMatch[1] : part;
    const clean = prepareTontonSpeechText(inner, segLang);
    if (clean) {
      segments.push({ text: clean, lang: segLang });
    }
  }

  return segments;
}

function speakVoiceSegments(
  segments: VoiceSegment[],
  options?: {
    onEnd?: () => void;
  }
) {
  if (sonCoupe || segments.length === 0) {
    options?.onEnd?.();
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  activePlaybackId += 1;
  const playbackId = activePlaybackId;

  if (dispatchTimer) {
    clearTimeout(dispatchTimer);
    dispatchTimer = null;
  }

  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (err) {
    console.warn('speechSynthesis cancel error:', err);
  }

  if (!voixFrancaise || !voixAnglaise) {
    chargerLesVoix();
  }

  const speakIndex = (idx: number) => {
    if (playbackId !== activePlaybackId || sonCoupe) return;
    if (idx >= segments.length) {
      currentUtterance = null;
      options?.onEnd?.();
      return;
    }

    const seg = segments[idx];
    const utter = new SpeechSynthesisUtterance(seg.text);
    currentUtterance = utter;
    utter.volume = 1;
    utter.pitch = 0.6; // Voix d'homme un peu grave de Tonton Génie
    utter.rate = 0.9; // Vitesse par défaut 0.9

    if (seg.lang === 'en') {
      utter.lang = 'en-US';
      if (voixAnglaise) utter.voice = voixAnglaise;
    } else {
      utter.lang = 'fr-FR';
      if (voixFrancaise) utter.voice = voixFrancaise;
    }

    utter.onend = () => {
      if (playbackId !== activePlaybackId) return;
      speakIndex(idx + 1);
    };
    utter.onerror = (e) => {
      console.warn('Utterance error:', e);
      if (playbackId !== activePlaybackId) return;
      speakIndex(idx + 1);
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.warn('speakVoiceSegments error:', err);
      if (playbackId === activePlaybackId) {
        currentUtterance = null;
        options?.onEnd?.();
      }
    }
  };

  dispatchTimer = setTimeout(() => {
    speakIndex(0);
  }, 25);
}

// 2. Tonton parle avec la BONNE langue (FR ou EN) et supporte <voix>/<en>/<fr>
export function parlerTonton(
  texte: string,
  langue: 'fr' | 'en' = 'fr',
  options?: {
    onEnd?: () => void;
  }
) {
  const segments = parseVoiceSegments(texte, langue);
  speakVoiceSegments(segments, options);
}

// 3. NOUVEAU : Tonton lit la question en BILINGUE avec la vraie prononciation native de chaque langue
// Il dit d'abord en français (avec voix française), puis en anglais (avec voix anglaise)
export function lireQuestionBilingue(
  questionFR: string,
  questionEN: string,
  options?: {
    onEnd?: () => void;
  }
) {
  if (sonCoupe) {
    options?.onEnd?.();
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  if (dispatchTimer) {
    clearTimeout(dispatchTimer);
    dispatchTimer = null;
  }

  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (err) {
    console.warn('cancel error:', err);
  }

  if (!voixFrancaise || !voixAnglaise) {
    chargerLesVoix();
  }

  const cleanFR = prepareTontonSpeechText(questionFR, 'fr');
  const cleanEN = prepareTontonSpeechText(questionEN, 'en');

  // Étape 1 : Français avec voix française native
  const voixFR = new SpeechSynthesisUtterance("Écoute bien. En français : " + cleanFR);
  voixFR.lang = 'fr-FR';
  voixFR.rate = 0.9;
  voixFR.pitch = 0.6;
  if (voixFrancaise) voixFR.voice = voixFrancaise;

  // Étape 2 : Anglais, après le français, avec voix américaine native
  const voixEN = new SpeechSynthesisUtterance("In English : " + cleanEN);
  voixEN.lang = 'en-US';
  voixEN.rate = 0.85;
  voixEN.pitch = 0.6;
  if (voixAnglaise) voixEN.voice = voixAnglaise;

  voixEN.onend = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };

  voixEN.onerror = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };

  dispatchTimer = setTimeout(() => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      // On enchaîne : FR puis EN
      window.speechSynthesis.speak(voixFR);
      window.speechSynthesis.speak(voixEN);
    } catch (err) {
      console.warn('lireQuestionBilingue speak error:', err);
      options?.onEnd?.();
    }
  }, 35);
}

// 4. Félicitation BILINGUE avec la bonne prononciation
export function feliciterTontonBilingue(options?: {
  onEnd?: () => void;
}) {
  speakBilingualTonton(
    "Bravo champion ! C'est la bonne réponse !",
    "Great job champion ! Excellent !",
    options
  );
}

// Chaine deux segments : FR avec voix française puis EN avec voix anglaise
export function speakBilingualTonton(
  frPart: string,
  enPart: string,
  options?: {
    onEnd?: () => void;
  }
) {
  if (sonCoupe) {
    options?.onEnd?.();
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  if (dispatchTimer) {
    clearTimeout(dispatchTimer);
    dispatchTimer = null;
  }

  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (err) {
    console.warn('cancel error:', err);
  }

  if (!voixFrancaise || !voixAnglaise) {
    chargerLesVoix();
  }

  const cleanFR = prepareTontonSpeechText(frPart, 'fr');
  const cleanEN = prepareTontonSpeechText(enPart, 'en');

  // Étape 1 : Français
  const v1 = new SpeechSynthesisUtterance(cleanFR);
  v1.lang = 'fr-FR';
  v1.rate = 0.9;
  v1.pitch = 0.6;
  if (voixFrancaise) v1.voice = voixFrancaise;

  // Étape 2 : Anglais
  const v2 = new SpeechSynthesisUtterance(cleanEN);
  v2.lang = 'en-US';
  v2.rate = 0.85;
  v2.pitch = 0.6;
  if (voixAnglaise) v2.voice = voixAnglaise;

  v2.onend = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };
  v2.onerror = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };

  dispatchTimer = setTimeout(() => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(v1);
      window.speechSynthesis.speak(v2);
    } catch (err) {
      console.warn('speakBilingualTonton error:', err);
      options?.onEnd?.();
    }
  }, 35);
}

/**
 * TONTON GÉNIE - IL PARLE TOUJOURS
 * AFRIGENIE V6 - Fonction unifiée et globale
 * - Extrait le bloc <voix>…</voix> (ou l'override enregistré) si présent
 * - Alterne voix française et voix anglaise sur les balises <en>…</en>, <fr>…</fr>, ou " / "
 */
export function faireParlerTonton(
  texte: string,
  langue: string = 'fr-FR',
  options?: {
    isGentleS1?: boolean;
    onEnd?: () => void;
  }
) {
  if (sonCoupe) {
    options?.onEnd?.();
    return;
  }
  if (!texte || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const langCode: 'fr' | 'en' = langue.toLowerCase().startsWith('en') ? 'en' : 'fr';
  const resolved = resolveTontonVoiceText(texte);

  // Si balises <en> / <fr> explicites dans le texte ou bloc <voix>, lecture segmentée multilingue
  if (/<(en|fr)\b[^>]*>/i.test(resolved)) {
    const segments = parseVoiceSegments(resolved, langCode);
    speakVoiceSegments(segments, options);
    return;
  }

  // Si le texte contient un slash de bilinguisme "FR / EN"
  if (resolved.includes(' / ')) {
    const parts = resolved.split(' / ');
    if (parts.length >= 2 && parts[0].trim() && parts[1].trim()) {
      speakBilingualTonton(parts[0].trim(), parts[1].trim(), options);
      return;
    }
  }

  parlerTonton(resolved, langCode, options);
}

// Fonction principale : compatible avec tous les modules du jeu
export function speakTonton(
  rawText: string,
  options?: {
    isGentleS1?: boolean;
    onEnd?: () => void;
  }
) {
  faireParlerTonton(rawText, 'fr-FR', options);
}
