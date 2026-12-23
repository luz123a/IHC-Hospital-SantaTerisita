export type Language = "es" | "qu" | "en";

export interface AccessibilitySettings {
  voice: boolean;
  read: boolean;
  commands: boolean;
  sounds: boolean;
  haptics: boolean;
  contrast: boolean;
  size: number;
}

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
  voice: true,
  read: false,
  commands: true,
  sounds: true,
  haptics: true,
  contrast: false,
  size: 0,
};

const ACCESSIBILITY_STORAGE_KEY = "hst-access";

export function loadAccessibilitySettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCESSIBILITY_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      ...DEFAULT_ACCESSIBILITY_SETTINGS,
      ...parsed,
      size: typeof parsed.size === "number" ? Math.min(2, Math.max(0, parsed.size)) : 0,
    };
  } catch {
    return DEFAULT_ACCESSIBILITY_SETTINGS;
  }
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(settings));
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Plays subtle confirmation or alert tones via the Web Audio API
 * when confirmation sounds are enabled.
 */
export function playTone(kind: "success" | "error" | "tap", enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes =
    kind === "success"
      ? [
          { freq: 523.25, start: 0, dur: 0.09, gain: 0.09 },
          { freq: 659.25, start: 0.09, dur: 0.14, gain: 0.1 },
        ]
      : kind === "error"
        ? [
            { freq: 329.63, start: 0, dur: 0.11, gain: 0.09 },
            { freq: 246.94, start: 0.12, dur: 0.16, gain: 0.09 },
          ]
        : [{ freq: 440, start: 0, dur: 0.05, gain: 0.05 }];

  for (const note of notes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(note.freq, now + note.start);
    gain.gain.setValueAtTime(0.0001, now + note.start);
    gain.gain.exponentialRampToValueAtTime(note.gain, now + note.start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + note.start);
    osc.stop(now + note.start + note.dur + 0.02);
  }
}

/**
 * Triggers device vibration only when haptic feedback is enabled.
 */
export function triggerHaptic(pattern: number | number[], enabled: boolean): void {
  if (!enabled) return;
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate(pattern);
  }
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  language: Language,
  options?: { onEnd?: () => void },
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window) || !text.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language === "en" ? "en-US" : language === "qu" ? "qu-PE" : "es-PE";
  utterance.rate = 0.94;
  utterance.pitch = 1.02;
  utterance.volume = 1;

  const preferredLanguage = language === "en" ? "en" : language === "qu" ? "qu" : "es";
  const voices = window.speechSynthesis.getVoices();
  utterance.voice =
    voices.find(
      (voice) =>
        voice.lang.toLowerCase().startsWith(preferredLanguage) &&
        /google|microsoft|natural|premium/i.test(voice.name),
    ) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith(preferredLanguage)) ||
    null;

  if (options?.onEnd) {
    utterance.onend = options.onEnd;
    utterance.onerror = options.onEnd;
  }
  window.speechSynthesis.speak(utterance);
}

export type VoiceAction =
  | { type: "navigate"; screen: "home" | "login" | "specialty" | "patient" | "appointments" | "documents" | "accessibility" }
  | { type: "logout" }
  | { type: "toggle_contrast"; value?: boolean }
  | { type: "text_size"; delta: 1 | -1 }
  | { type: "read_screen" };

function normalizeSpeech(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Maps a spoken or selected phrase (ES / QU / EN) into a concrete app action.
 */
export function matchVoiceCommand(rawCommand: string): VoiceAction | null {
  const text = normalizeSpeech(rawCommand);
  if (!text) return null;

  if (/(cerrar sesion|salir|desconectar|lluqsiy|sign out|log out)/.test(text)) {
    return { type: "logout" };
  }
  if (/(iniciar sesion|entrar|huella|login|sign in|yaykuy)/.test(text)) {
    return { type: "navigate", screen: "login" };
  }
  if (/(alto contraste|high contrast|contraste)/.test(text)) {
    const off = /(desactivar|quitar|apagar|off|disable)/.test(text);
    const on = /(activar|prender|encender|on|enable)/.test(text);
    return { type: "toggle_contrast", value: off ? false : on ? true : undefined };
  }
  if (/(aumentar texto|mas grande|subir texto|agrandar|larger text|increase text)/.test(text)) {
    return { type: "text_size", delta: 1 };
  }
  if (/(reducir texto|mas pequeno|bajar texto|achicar|smaller text|decrease text)/.test(text)) {
    return { type: "text_size", delta: -1 };
  }
  if (/(leer pantalla|lee la pantalla|leer pagina|read screen)/.test(text)) {
    return { type: "read_screen" };
  }
  if (/(documento|receta|ocr|hampi qillqa|prescription|read document)/.test(text)) {
    return { type: "navigate", screen: "documents" };
  }
  if (/(accesibilidad|configuracion|ajustes|yaykuy atina|accessibility|settings)/.test(text)) {
    return { type: "navigate", screen: "accessibility" };
  }
  if (/(datos personales|mis datos|perfil|paciente|willakuyniy|personal data|profile)/.test(text)) {
    return { type: "navigate", screen: "patient" };
  }
  if (/(reservar|agendar|nueva cita|especialidad|medico|doctor|hampikuyta wakichiy|book|appointment)/.test(text)) {
    if (/(mis citas|proxima cita|consultar|ver citas|my appointments|next appointment)/.test(text)) {
      return { type: "navigate", screen: "appointments" };
    }
    return { type: "navigate", screen: "specialty" };
  }
  if (/(cita|citas|hampikuykuna|appointments)/.test(text)) {
    return { type: "navigate", screen: "appointments" };
  }
  if (/(inicio|home|principal|qallariy|volver al inicio)/.test(text)) {
    return { type: "navigate", screen: "home" };
  }

  return null;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function startSpeechRecognition(
  language: Language,
  handlers: {
    onResult: (transcript: string) => void;
    onError: (reason: string) => void;
    onEnd?: () => void;
  },
): (() => void) | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = language === "en" ? "en-US" : "es-PE";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  let settled = false;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim() || "";
    settled = true;
    handlers.onResult(transcript);
  };

  recognition.onerror = (event) => {
    settled = true;
    handlers.onError(event.error || "unknown");
  };

  recognition.onend = () => {
    if (!settled) {
      handlers.onError("no-speech");
    }
    handlers.onEnd?.();
  };

  recognition.start();
  return () => {
    try {
      recognition.abort();
    } catch {
      // Ignore abort errors if recognition already stopped.
    }
  };
}
