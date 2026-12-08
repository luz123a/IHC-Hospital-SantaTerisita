import { createContext, FormEvent, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";
import logo from "./assets/hospital-santa-teresita-logo.png";
import {
  clearStoredBiometricCredential,
  enrollBiometric,
  getBiometricSupport,
  getStoredBiometricCredential,
  signInWithPhoneBiometrics,
  type BiometricUser,
} from "./biometricAuth";
import {
  loadAccessibilitySettings,
  matchVoiceCommand,
  playTone,
  saveAccessibilitySettings,
  speakText,
  startSpeechRecognition,
  stopSpeaking,
  triggerHaptic,
  isSpeechRecognitionSupported,
  type AccessibilitySettings,
  type Language,
} from "./accessibilityUtils";

type Screen =
  | "home"
  | "login"
  | "register"
  | "specialty"
  | "schedule"
  | "patient"
  | "payment"
  | "confirmed"
  | "appointments"
  | "voice"
  | "documents"
  | "accessibility";
type IconName =
  | "accessibility"
  | "arrow"
  | "back"
  | "calendar"
  | "camera"
  | "cash"
  | "check"
  | "clock"
  | "document"
  | "download"
  | "fingerprint"
  | "home"
  | "info"
  | "lock"
  | "menu"
  | "mic"
  | "pause"
  | "phone"
  | "play"
  | "qr"
  | "refresh"
  | "search"
  | "settings"
  | "shield"
  | "user"
  | "volume"
  | "warning"
  | "whatsapp"
  | "x";

const paths: Record<IconName, ReactNode> = {
  accessibility: <><circle cx="12" cy="4" r="2"/><path d="M4 8h16M12 6v6m0 0-4 9m4-9 4 9M8 8l4 4 4-4"/></>,
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  back: <><path d="m15 18-6-6 6-6"/><path d="M9 12h10"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4Z"/><circle cx="12" cy="13" r="3"/></>,
  cash: <><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="M7 9H6v1M17 16h1v-1"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  document: <><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></>,
  download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 21h14"/></>,
  fingerprint: <><path d="M8 11a4 4 0 0 1 8 0c0 5-1 8-3 10M5 12a7 7 0 0 1 14-1c0 3-.2 6-1 8M8 15c0 3-.5 5-1 6M12 8a3 3 0 0 0-3 3"/></>,
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></>,
  pause: <path d="M9 6v12M15 6v12"/>,
  phone: <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-1-1 3c-4-1.3-7.7-5-9-9l3-1-1-5Z"/>,
  play: <path d="m8 5 11 7-11 7Z"/>,
  qr: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 13h3"/></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 9a7 7 0 0 1 12-2l2 2M4 15l2 2a7 7 0 0 0 12-2"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19 13.5v-3l-2-.7-.7-1.7.9-2-2.2-2.2-2 .9-1.7-.7-.7-2h-3l-.7 2-1.7.7-2-.9L2 6.1l.9 2-.7 1.7-2 .7v3l2 .7.7 1.7-.9 2 2.2 2.2 2-.9 1.7.7.7 2h3l.7-2 1.7-.7 2 .9 2.2-2.2-.9-2 .7-1.7Z"/></>,
  shield: <><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z"/><path d="m9 12 2 2 4-4"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  volume: <><path d="M4 10v4h4l5 4V6L8 10Z"/><path d="M17 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></>,
  warning: <><path d="M10 4 2 19h20L14 4a2 2 0 0 0-4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  whatsapp: <><path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8c1 4 3 6 7 7"/></>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
};

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const copy = {
  es: {
    home:"Inicio", login:"Iniciar sesión", register:"Registrarse", book:"Reservar una cita", appointments:"Mis citas médicas", info:"Información del hospital",
    heroEyebrow:"Hospital Santa Teresita · Abancay", heroTitle:"Atención médica cercana, segura y accesible", heroText:"Reserve y gestione sus citas de forma sencilla. La asistencia está disponible por voz, lectura y vibración.", voice:"Asistencia por voz", access:"Accesibilidad",
    specialties:"Seleccione una especialidad", specialtyHelp:"Busque una atención y seleccione al profesional de su preferencia.", all:"Todas las especialidades", search:"Buscar especialidad o médico", available:"Disponible esta semana", selectDoctor:"Seleccionar médico", selectedDoctor:"Médico seleccionado", price:"Consulta", continue:"Continuar", back:"Volver",
    schedule:"Seleccione fecha y hora", scheduleHelp:"Los estados también se indican con texto e iconos.", today:"Hoy", selected:"Seleccionado", unavailable:"No disponible", times:"Horarios disponibles", selection:"Su selección",
    data:"Sus datos", patientInfo:"Información del paciente", relative:"¿Está reservando la cita para un familiar?", names:"Nombres", surnames:"Apellidos", birth:"Fecha de nacimiento", phone:"Celular", email:"Correo electrónico", relativeName:"Nombre del familiar responsable", relationship:"Relación con el paciente",
    payment:"Seleccione el método de pago", payNow:"Pagar ahora", yape:"YAPE", plin:"PLIN", cash:"EFECTIVO", cashHelp:"Pago en caja del hospital", qrHelp:"Escanee el código QR con su celular",
    confirmed:"Cita confirmada", confirmedText:"Su reserva se realizó correctamente.", receive:"Recibirá los detalles en su número de celular.", download:"Descargar constancia (PDF)", share:"Compartir por WhatsApp",
    loginTitle:"Bienvenido al sistema", dni:"DNI", password:"Contraseña", remember:"Recordar datos", recover:"Recuperar contraseña", fingerprint:"Ingresar con huella", prototype:"Verificando su huella digital…", fingerprintChecking:"Verificando huella en el dispositivo…", fingerprintCancelled:"Verificación cancelada. Pulse nuevamente para ingresar con huella.", fingerprintSuccess:"Huella verificada correctamente. Bienvenido al sistema.", fingerprintEnrolled:"Huella vinculada y verificada. Bienvenido al sistema.", fingerprintUnlink:"Restablecer huella vinculada", fingerprintLinked:"Huella vinculada en este dispositivo", fingerprintFallbackTitle:"Verificación biométrica", fingerprintFallbackInsecure:"Para activar el sensor físico de huella de su teléfono, abra la app mediante HTTPS o localhost. Mientras tanto, puede completar la verificación biométrica aquí:", fingerprintFallbackUnsupported:"Este navegador no expone un sensor biométrico web. Puede completar la verificación biométrica aquí:", fingerprintScanAction:"Tocar sensor para ingresar", fingerprintScanning:"Leyendo huella…", noAccount:"¿No tiene una cuenta?", create:"Crear cuenta",
    voiceTitle:"Asistente de voz", listening:"Le estoy escuchando", voiceHelp:"Pulse el micrófono y diga un comando, o seleccione una opción.", repeat:"Repetir instrucción", recognized:"Comando reconocido. Procesando solicitud", notRecognized:"No se entendió la instrucción. Por favor, repítala.", voiceDisabled:"Los comandos de voz están desactivados en Accesibilidad.", voiceEnable:"Activar comandos de voz", voiceHeard:"Escuché", voiceFallbackPlaceholder:"O escriba un comando (ej. reservar cita, leer receta, alto contraste)", voiceExecute:"Ejecutar", voiceReadScreen:"Leer pantalla",
    docs:"Mis documentos médicos", capture:"Tomar foto de receta", captureSample:"Usar receta de ejemplo", processing:"Estamos leyendo su documento", listen:"Escuchar documento", pause:"Pausar lectura", resume:"Continuar lectura", repeatRead:"Repetir lectura",
    settings:"Configuración de accesibilidad", save:"Guardar preferencias", highContrast:"Alto contraste", textSize:"Tamaño del texto", voiceAssist:"Asistencia por voz", readAloud:"Lectura de textos en voz alta", voiceCommands:"Comandos de voz", sounds:"Sonidos de confirmación", haptics:"Vibraciones hápticas",
  },
  qu: {
    home:"Qallariy", login:"Yaykuy", register:"Qillqakuy", book:"Hampikuyta wakichiy", appointments:"Hampikuykuna", info:"Hospitalmanta willakuy",
    heroEyebrow:"Santa Teresita Hospital · Abancay", heroTitle:"Qampaq qaylla, allin hinaspa yaykuy atina hampikuy", heroText:"Hampikuykunata mana sasachakuspalla wakichiy. Kunka, ñawinchay hinaspa kuyuchiy yanapakuymi kan.", voice:"Kunkawan yanapakuy", access:"Yaykuy atina",
    specialties:"Hampikuyta akllay", specialtyHelp:"Munakusqayki hampikuyta maskaspa hampiqta akllay.", all:"Llapan hampikuykuna", search:"Hampikuyta utaq hampiqta maskay", available:"Kay simanapi kachkan", selectDoctor:"Hampiqta akllay", selectedDoctor:"Hampiq akllasqa", price:"Hampikuy chanin", continue:"Qatiy", back:"Kutiy",
    schedule:"P'unchawta hinaspa horata akllay", scheduleHelp:"Imayna kasqankunapas qillqawan rikuchisqa.", today:"Kunan", selected:"Akllasqa", unavailable:"Mana kanchu", times:"Kachkan horakuna", selection:"Akllasqayki",
    data:"Willakuyniykikuna", patientInfo:"Onqosqamanta willakuy", relative:"¿Aylluykipaqchu hampikuyta wakichinki?", names:"Sutikuna", surnames:"Ayllu suti", birth:"Paqarisqa p'unchaw", phone:"Celular", email:"Correo electrónico", relativeName:"Ayllu yanapaqpa sutin", relationship:"Onqosqawan imayna",
    payment:"Qullqi quyta akllay", payNow:"Kunan qullqita quy", yape:"YAPE", plin:"PLIN", cash:"EFECTIVO", cashHelp:"Hospitalkunapi qullqi quy", qrHelp:"QR codigota celularwan qaway",
    confirmed:"Hampikuy takyachisqa", confirmedText:"Hampikuyki allinta wakichisqa.", receive:"Celular numeroykipi willakuyta chaskinki.", download:"PDF qillqata uraykachiy", share:"WhatsAppwan apachiy",
    loginTitle:"Allin hamusqanki", dni:"DNI", password:"Pakakusqa rimay", remember:"Willakuyta yuyariy", recover:"Pakakusqa rimayta kutichiy", fingerprint:"Ruk'ana yupinwan yaykuy", prototype:"Ruk'ana yupiykita qhawachkaniku…", fingerprintChecking:"Telefonoykipi ruk'ana yupita qhawachkaniku…", fingerprintCancelled:"Sayachisqa. Yapamanta ruk'ana yupiykiwan yaykuy.", fingerprintSuccess:"Ruk'ana yupi allinta chiqaqchasqa. Allin hamusqanki.", fingerprintEnrolled:"Ruk'ana yupi t'inkisqa hinaspa chiqaqchasqa. Allin hamusqanki.", fingerprintUnlink:"T'inkisqa yupita pichay", fingerprintLinked:"Kay telefonopi ruk'ana yupi t'inkisqa", fingerprintFallbackTitle:"Ruk'ana yupiwan chiqaqchay", fingerprintFallbackInsecure:"Telefonoykipi chiqaq ruk'ana yupita llamk'achinapaqqa HTTPS utaq localhost nisqawan kichay. Kunanqa kaypi chiqaqchayta atinki:", fingerprintFallbackUnsupported:"Kay navegadorqa manam web biométrico nisqata hap'inchu. Kaypi chiqaqchayta atinki:", fingerprintScanAction:"Yaykunapaq ruk'anata llachpay", fingerprintScanning:"Ñawinchachkan…", noAccount:"¿Mana cuenta kanchu?", create:"Cuenta ruway",
    voiceTitle:"Kunkawan yanapakuq", listening:"Uyariykichikmi", voiceHelp:"Microfonota ñit'ispa huk kamachiyta niy utaq hukta akllay.", repeat:"Kamachiyta kutichiy", recognized:"Kamachiy riqsisqa. Ruwachkanmi", notRecognized:"Mana hamut'asqachu. Ama hina kaspa, yapamanta niy.", voiceDisabled:"Kunka kamachiykunaqa yaykuy atinapi wisq'asqam kachkan.", voiceEnable:"Kunka kamachiyta kichariy", voiceHeard:"Uyarirqani", voiceFallbackPlaceholder:"Utaq huk kamachiyta qillqay (ej. reservar cita, inicio)", voiceExecute:"Ruwachiy", voiceReadScreen:"Pantallata ñawinchay",
    docs:"Hampikuy qillqaykuna", capture:"Qillqata fotochay", captureSample:"Rikch'anachina qillqata llamk'achiy", processing:"Qillqaykita ñawinchachkaniku", listen:"Qillqata uyariy", pause:"Sayachiy", resume:"Qatiy", repeatRead:"Yapamanta ñawinchay",
    settings:"Yaykuy atina wakichiy", save:"Munakusqaykita waqaychay", highContrast:"Kallpachasqa contraste", textSize:"Qillqap sayaynin", voiceAssist:"Kunkawan yanapakuy", readAloud:"Qillqakunata rimachiy", voiceCommands:"Kunka kamachiy", sounds:"Taki takyachiy", haptics:"Kuyuchiy",
  },
  en: {
    home:"Home", login:"Sign in", register:"Register", book:"Book an appointment", appointments:"My medical appointments", info:"Hospital information",
    heroEyebrow:"Santa Teresita Hospital · Abancay", heroTitle:"Close, safe and accessible healthcare", heroText:"Book and manage appointments with ease. Voice, reading and haptic assistance are available.", voice:"Voice assistance", access:"Accessibility",
    specialties:"Select a specialty", specialtyHelp:"Search for care and select your preferred professional.", all:"All specialties", search:"Search specialty or doctor", available:"Available this week", selectDoctor:"Select doctor", selectedDoctor:"Doctor selected", price:"Consultation", continue:"Continue", back:"Back",
    schedule:"Select date and time", scheduleHelp:"Statuses are also identified with text and icons.", today:"Today", selected:"Selected", unavailable:"Unavailable", times:"Available times", selection:"Your selection",
    data:"Your information", patientInfo:"Patient information", relative:"Are you booking for a family member?", names:"First names", surnames:"Last names", birth:"Date of birth", phone:"Mobile phone", email:"Email", relativeName:"Responsible family member", relationship:"Relationship to patient",
    payment:"Select payment method", payNow:"Pay now", yape:"YAPE", plin:"PLIN", cash:"CASH", cashHelp:"Pay at the hospital cashier", qrHelp:"Scan the QR code with your phone",
    confirmed:"Appointment confirmed", confirmedText:"Your booking was completed successfully.", receive:"You will receive the details on your mobile phone.", download:"Download receipt (PDF)", share:"Share via WhatsApp",
    loginTitle:"Welcome to the system", dni:"National ID", password:"Password", remember:"Remember information", recover:"Recover password", fingerprint:"Sign in with fingerprint", prototype:"Checking your fingerprint…", fingerprintChecking:"Verifying fingerprint on your device…", fingerprintCancelled:"Verification cancelled. Tap again to sign in with fingerprint.", fingerprintSuccess:"Fingerprint verified successfully. Welcome.", fingerprintEnrolled:"Fingerprint linked and verified. Welcome.", fingerprintUnlink:"Reset linked fingerprint", fingerprintLinked:"Fingerprint linked on this device", fingerprintFallbackTitle:"Biometric verification", fingerprintFallbackInsecure:"To use your phone's real fingerprint sensor, open the app over HTTPS or localhost. Meanwhile, you can complete biometric verification here:", fingerprintFallbackUnsupported:"This browser does not expose a web biometric sensor. You can complete biometric verification here:", fingerprintScanAction:"Touch sensor to sign in", fingerprintScanning:"Scanning fingerprint…", noAccount:"Do not have an account?", create:"Create account",
    voiceTitle:"Voice assistant", listening:"I am listening", voiceHelp:"Tap the microphone and speak a command, or choose one below.", repeat:"Repeat instruction", recognized:"Command recognized. Processing request", notRecognized:"The instruction was not understood. Please repeat it.", voiceDisabled:"Voice commands are disabled in Accessibility settings.", voiceEnable:"Enable voice commands", voiceHeard:"Heard", voiceFallbackPlaceholder:"Or type a command (e.g. book appointment, read prescription, high contrast)", voiceExecute:"Run", voiceReadScreen:"Read screen",
    docs:"My medical documents", capture:"Take photo of prescription", captureSample:"Use sample prescription", processing:"We are reading your document", listen:"Listen to document", pause:"Pause reading", resume:"Resume reading", repeatRead:"Repeat reading",
    settings:"Accessibility settings", save:"Save preferences", highContrast:"High contrast", textSize:"Text size", voiceAssist:"Voice assistance", readAloud:"Read text aloud", voiceCommands:"Voice commands", sounds:"Confirmation sounds", haptics:"Haptic vibrations",
  },
} as const;

const doctors = [
  { id:1, name:"Dra. Andrea Salazar", specialty:{es:"Medicina General",qu:"Hampikuy General",en:"General Medicine"}, image:"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:2, name:"Dr. Carlos Mendoza", specialty:{es:"Cardiología",qu:"Sunqu hampikuy",en:"Cardiology"}, image:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:3, name:"Dra. Lucía Ramírez", specialty:{es:"Pediatría",qu:"Wawa hampikuy",en:"Pediatrics"}, image:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:4, name:"Dra. Valeria Paredes", specialty:{es:"Ginecología",qu:"Warmi hampikuy",en:"Gynecology"}, image:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=320&h=320&q=85" },
];

interface AccessContextValue {
  settings: AccessibilitySettings;
  updateSettings: (next: AccessibilitySettings) => void;
  feedback: {
    success: (spoken?: string) => void;
    error: (spoken?: string) => void;
    tap: (spoken?: string) => void;
  };
  activeScreen: Screen;
  authenticated: boolean;
  logout: () => void;
  readCurrentScreen: () => void;
}

const AccessContext = createContext<AccessContextValue | null>(null);

function useAccess(): AccessContextValue {
  const ctx = useContext(AccessContext);
  if (!ctx) throw new Error("AccessContext missing");
  return ctx;
}

function getScreenNarration(screen: Screen, language: Language, authenticated: boolean) {
  const es: Record<Screen, string> = {
    home: `Bienvenida al Hospital Santa Teresita. En la parte superior se encuentra la barra de navegación. A la derecha están Accesibilidad, el selector de idioma y el botón naranja Agendar cita ahora. En el centro de la pantalla encontrará información sobre la atención del hospital. En la parte inferior se muestran, en cuadros, las especialidades médicas disponibles.`,
    login: `Se encuentra en la pantalla de inicio de sesión. A su izquierda hay una imagen médica con el mensaje: Su salud es nuestra prioridad. A su derecha está el formulario. Primero encontrará el campo DNI de ocho dígitos; después, el campo contraseña. Más abajo están las opciones Recordar datos, Recuperar contraseña, Iniciar sesión e Ingresar con huella.`,
    register: `Se encuentra en la pantalla de registro. En el centro están los campos para ingresar su DNI, nombres, apellidos, celular y contraseña. Al final del formulario se encuentra el botón Crear cuenta.`,
    specialty: `Se encuentra en Registrar nueva cita, paso uno. En la parte superior está el buscador y, a su derecha, el filtro de especialidades. Debajo se muestran las tarjetas de médicos con fotografía, especialidad, disponibilidad y precio. En la parte inferior están los botones Volver y Continuar.`,
    schedule: `Se encuentra en el paso dos, fecha y hora. A su izquierda está el calendario mensual. Las fechas disponibles aparecen identificadas con texto y color. A su derecha están los horarios; los horarios bloqueados muestran un candado y el texto No disponible. Abajo encontrará Volver y Continuar.`,
    patient: `Se encuentra en el paso tres, Sus datos. En la parte superior puede indicar si reserva para un familiar. Debajo están los campos DNI, nombres, apellidos, fecha de nacimiento, celular y correo. En la parte inferior están Volver y Continuar.`,
    payment: `Se encuentra en el paso cuatro, Pago. A su izquierda están las opciones Yape, Plin y efectivo. A su derecha se muestra el resumen con el total de ciento veinte soles y el botón Pagar ahora. En la parte inferior está el botón Volver.`,
    confirmed: `Su cita fue confirmada correctamente. En el centro se encuentra el resumen con paciente, DNI, especialidad, médico, fecha, hora, precio, pago y código de reserva. Debajo puede descargar la constancia, compartir por WhatsApp o ir a Mis citas médicas.`,
    appointments: `Se encuentra en la pantalla principal Mis citas médicas. En la barra superior están Mis citas médicas, Leer receta, el selector de idioma, Agendar nueva cita y su perfil de usuario. En el centro se muestran sus citas. Cada tarjeta incluye especialidad, médico, fecha, hora, estado y código, además de las opciones Reprogramar y Cancelar cita.`,
    voice: `Se encuentra en el asistente de voz. En el centro está el botón grande de micrófono. Debajo aparecen los comandos disponibles. Puede seleccionar un comando o pulsar el micrófono para comenzar.`,
    documents: `Se encuentra en Leer receta. En el centro está el marco de cámara para colocar la receta. Debajo se encuentra la guía táctil y el botón Capturar documento. Después de capturar, podrá escuchar, pausar, continuar o repetir la lectura.`,
    accessibility: `Se encuentra en Configuración de accesibilidad. En el centro aparecen interruptores para asistencia por voz, lectura en voz alta, comandos, sonidos, vibraciones y alto contraste. En la parte inferior está el control para aumentar el tamaño del texto y el botón Guardar preferencias.`,
  };
  const en: Record<Screen, string> = {
    home: `Welcome to Santa Teresita Hospital. The navigation bar is at the top. On the right are Accessibility, the language selector, and the orange Book now button. Medical specialties are displayed in cards near the bottom.`,
    login: `You are on the sign-in screen. On your left is a medical image and a welcome message. On your right is the form, with the national ID field first, followed by password, Remember information, password recovery, Sign in, and fingerprint access.`,
    register: `You are on the registration screen. The central form contains national ID, first name, last name, mobile phone, and password. The Create account button is at the bottom.`,
    specialty: `You are on step one of a new appointment. The search field is at the top and the specialty filter is on its right. Doctor cards appear below. Back and Continue are at the bottom.`,
    schedule: `You are on step two. The monthly calendar is on your left and available times are on your right. Locked times include a lock and an Unavailable label.`,
    patient: `You are on step three. The family-member option is at the top, followed by the patient information fields. Back and Continue are at the bottom.`,
    payment: `You are on step four. Yape, Plin, and cash are on your left. The payment summary and Pay now button are on your right.`,
    confirmed: `Your appointment is confirmed. The central summary shows all booking details. Receipt, WhatsApp sharing, and My appointments actions are below.`,
    appointments: `You are on My medical appointments. The top bar contains My appointments, Read prescription, language, Book new appointment, and your profile. Appointment cards and their actions are in the center.`,
    voice: `You are in the voice assistant. The large microphone is in the center, with available commands below.`,
    documents: `You are in Read prescription. Place the prescription inside the central camera frame, then use the Capture document button below.`,
    accessibility: `You are in Accessibility settings. The options are listed in the center. Text size and Save preferences are at the bottom.`,
  };
  if (language === "en") return en[screen];
  if (language === "qu") return `Santa Teresita Hospitalpa pantallanpi kachkanki. ${es[screen]} Kunka yanapakuqmi maypi kasqankuta hinaspa imayna ruwayta willasunki.`;
  return es[screen] + (authenticated ? " Su sesión está iniciada." : "");
}

const DEFAULT_USER: BiometricUser = { dni: "72845163", name: "María Elena Quispe" };

function readStoredUser(key: string): BiometricUser | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BiometricUser;
    if (!parsed?.dni || !parsed?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getActiveUser(): BiometricUser {
  return readStoredUser("hst-active-user") || readStoredUser("hst-registered-user") || DEFAULT_USER;
}

function resolveUserForDni(dni: string): BiometricUser {
  const registered = readStoredUser("hst-registered-user");
  if (registered && registered.dni === dni) return registered;
  if (dni === DEFAULT_USER.dni) return DEFAULT_USER;
  return { dni, name: `Paciente · ${dni}` };
}

function Button({ children, icon, secondary, disabled, onClick, type="button" }: { children:ReactNode; icon?:IconName; secondary?:boolean; disabled?:boolean; onClick?:()=>void; type?:"button"|"submit" }) {
  return <button type={type} className={`a-btn ${secondary ? "secondary" : ""}`} disabled={disabled} onClick={onClick}>{icon && <Icon name={icon}/>}<span>{children}</span></button>;
}

function AppHeader({ lang, setLang, go, active }: { lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  const t = copy[lang];
  const { authenticated, logout, feedback } = useAccess();
  const [open,setOpen]=useState(false);
  const [profileOpen,setProfileOpen]=useState(false);
  const [hasBio,setHasBio]=useState(()=>Boolean(getStoredBiometricCredential()));
  const [bioMsg,setBioMsg]=useState("");
  const activeUser = getActiveUser();
  const recipeLabel = lang === "en" ? "Read prescription" : lang === "qu" ? "Hampi qillqata ñawinchay" : "Leer receta";
  const handleLogout=()=>{setProfileOpen(false);setOpen(false);logout()};
  const navGo=(s:Screen)=>{feedback.tap();setOpen(false);setProfileOpen(false);go(s)};
  const toggleBiometricLink=async()=>{
    setBioMsg("");
    if(hasBio){
      clearStoredBiometricCredential();
      setHasBio(false);
      feedback.tap();
      return;
    }
    const support=await getBiometricSupport();
    if(!support.isSecureContext||!support.platformAvailable){
      feedback.error();
      setBioMsg(lang==="en"?"Requires HTTPS or localhost on a biometric device.":lang==="qu"?"HTTPS utaq localhost nisqata munan.":"Requiere HTTPS o localhost en un dispositivo con huella.");
      return;
    }
    try{
      await enrollBiometric(activeUser);
      setHasBio(true);
      feedback.success();
    }catch{
      feedback.error();
      setBioMsg(lang==="en"?"Could not link fingerprint.":lang==="qu"?"Mana t'inkiyta atikunchu.":"No se pudo vincular la huella.");
    }
  };
  return <header className="a-header"><button className="a-brand" onClick={()=>navGo("home")}><img src={logo} alt="Hospital Santa Teresita"/><span><b>Hospital Santa Teresita</b><small>Abancay · Apurímac</small></span></button><button className="a-menu" onClick={()=>{feedback.tap();setOpen(!open)}} aria-label="Menú"><Icon name={open?"x":"menu"}/></button><nav className={open?"open":""}>
    <button className={active==="accessibility"?"active":""} onClick={()=>navGo("accessibility")}><Icon name="accessibility" size={18}/>{t.access}</button>
    {authenticated && <button className={active==="appointments"?"active":""} onClick={()=>navGo("appointments")}><Icon name="calendar" size={18}/>{t.appointments}</button>}
    {authenticated && <button className={active==="documents"?"active":""} onClick={()=>navGo("documents")}><Icon name="document" size={18}/>{recipeLabel}</button>}
    <label className="language-select"><span className="sr-only">Idioma</span><select value={lang} onChange={e=>{feedback.tap();setLang(e.target.value as Language)}}><option value="es">Español 🇵🇪</option><option value="qu">Quechua 🇵🇪</option><option value="en">English 🇺🇸</option></select></label>
    <button className="nav-booking" onClick={()=>navGo(authenticated ? "specialty" : "login")}><Icon name="calendar" size={18}/>{authenticated ? (lang === "en" ? "Book new appointment" : lang === "qu" ? "Musuq hampikuyta wakichiy" : "Agendar nueva cita") : (lang === "en" ? "Book now" : lang === "qu" ? "Kunan wakichiy" : "Agendar cita ahora")}</button>
    {authenticated && <div className="user-profile"><button aria-expanded={profileOpen} aria-haspopup="menu" onClick={()=>{feedback.tap();setProfileOpen(!profileOpen)}}><span className="user-avatar"><Icon name="user" size={18}/></span><span>{activeUser.name}</span><Icon name="arrow" size={16}/></button>{profileOpen&&<div className="profile-menu" role="menu"><div><b>{activeUser.name}</b><small>DNI · •••• {activeUser.dni.slice(-4)}</small></div><button className="profile-menu-bio" role="menuitem" onClick={()=>navGo("voice")}><Icon name="mic" size={18}/>{t.voiceTitle}</button><button className="profile-menu-bio" role="menuitem" onClick={toggleBiometricLink}><Icon name="fingerprint" size={18}/>{hasBio ? t.fingerprintUnlink : (lang === "en" ? "Link fingerprint" : lang === "qu" ? "Ruk'ana yupita t'inkiy" : "Vincular huella")}</button>{bioMsg&&<small className="profile-menu-note">{bioMsg}</small>}<button role="menuitem" onClick={handleLogout}><Icon name="back" size={18}/>{lang === "en" ? "Sign out" : lang === "qu" ? "Lluqsiy" : "Cerrar sesión"}</button></div>}</div>}
  </nav></header>;
}

function Shell({ children, lang, setLang, go, active }: { children:ReactNode; lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  const t = copy[lang];
  const { settings, activeScreen, readCurrentScreen, feedback } = useAccess();
  const showFab = activeScreen !== "voice" && (settings.commands || settings.read);
  return <><AppHeader {...{lang,setLang,go,active}}/><main className="a-main">{children}</main>{showFab&&<div className="a-access-fab" role="region" aria-label={t.access}>{settings.read&&<button type="button" className="a-fab-btn secondary" onClick={()=>{feedback.tap();readCurrentScreen()}} aria-label={t.voiceReadScreen}><Icon name="volume" size={20}/><span>{t.voiceReadScreen}</span></button>}{settings.commands&&<button type="button" className="a-fab-btn" onClick={()=>{feedback.tap();go("voice")}} aria-label={t.voice}><Icon name="mic" size={20}/><span>{t.voice}</span></button>}</div>}<footer className="a-footer"><div><b>Hospital Santa Teresita</b><span>Av. Enrique Pelach s/n, Abancay, Apurímac</span></div><div><b>Central de citas</b><span>(083) 32 1108 · Lun. a sáb.</span></div><div><b>Emergencias</b><span>Atención las 24 horas</span></div></footer></>;
}

function Home({ lang,setLang,go }: any) {
  const t=copy[lang as Language];
  return <Shell {...{lang,setLang,go}} active="home"><section className="a-hero home-clean"><div><span className="a-eyebrow">{t.heroEyebrow}</span><h1>{t.heroTitle}</h1><p>{t.heroText}</p><div className="a-home-trust"><span><Icon name="shield"/>Atención segura</span><span><Icon name="clock"/>Reserva disponible las 24 horas</span></div></div><div className="a-hero-photo"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85" alt="Profesional de salud atendiendo a una paciente"/><span><Icon name="shield"/><b>Atención segura</b> · Abancay</span></div></section><section className="a-home-specialties"><header><span className="a-eyebrow">Hospital Santa Teresita</span><h2>{lang === "en" ? "Our medical specialties" : lang === "qu" ? "Hampikuy especialidadkuna" : "Especialidades médicas del hospital"}</h2><p>{lang === "en" ? "Learn about the care available at our hospital." : "Conozca las atenciones disponibles para usted y su familia."}</p></header><div>{doctors.map((doctor)=><article key={doctor.id}><img src={doctor.image} alt=""/><span><Icon name="shield"/><small>Especialidad médica</small><h3>{doctor.specialty[lang as Language]}</h3><p>Atención profesional, cercana y segura.</p></span></article>)}</div></section></Shell>;
}

function Login({ lang,setLang,go,onAuthenticated }: any) {
  const t=copy[lang as Language];
  const { feedback } = useAccess();
  const [dni,setDni]=useState(()=>localStorage.getItem("hst-remember-dni")||"");
  const [pass,setPass]=useState("");
  const [remember,setRemember]=useState(()=>Boolean(localStorage.getItem("hst-remember-dni")));
  const [status,setStatus]=useState("");
  const [statusWarning,setStatusWarning]=useState(false);
  const [biometricBusy,setBiometricBusy]=useState(false);
  const [linkedCred,setLinkedCred]=useState(()=>getStoredBiometricCredential());
  const [fallbackReason,setFallbackReason]=useState<"insecure_context"|"unsupported"|"error"|null>(null);
  const [scanningFallback,setScanningFallback]=useState(false);

  const completeLogin=(user:BiometricUser,message:string)=>{
    localStorage.setItem("hst-active-user",JSON.stringify(user));
    if(remember)localStorage.setItem("hst-remember-dni",user.dni);
    setStatusWarning(false);
    setStatus(message);
    feedback.success(message);
    onAuthenticated();
  };

  const auth=()=>{
    if(dni.length!==8||pass.length<8){
      const m=lang==="en"?"Check your ID and password.":lang==="qu"?"DNI hinaspa pakakusqa rimayniykita qhawariy.":"Verifique su DNI y contraseña.";
      setStatusWarning(true);
      setStatus(m);
      feedback.error(m);
      return;
    }
    if(remember){localStorage.setItem("hst-remember-dni",dni)}else{localStorage.removeItem("hst-remember-dni")}
    const msg=lang==="en"?"Authentication completed successfully. Welcome.":lang==="qu"?"Allinta yaykunki. Allin hamusqanki.":"Autenticación realizada correctamente. Bienvenido al sistema";
    completeLogin(resolveUserForDni(dni),msg);
  };

  const getCandidateUser=():BiometricUser=>{
    if(dni.length===8)return resolveUserForDni(dni);
    if(linkedCred)return {dni:linkedCred.dni,name:linkedCred.name};
    return readStoredUser("hst-registered-user")||DEFAULT_USER;
  };

  const handleBiometricLogin=async()=>{
    if(biometricBusy)return;
    feedback.tap();
    setBiometricBusy(true);
    setStatusWarning(false);
    setStatus(t.fingerprintChecking);
    const candidate=getCandidateUser();
    const result=await signInWithPhoneBiometrics(candidate);
    setBiometricBusy(false);

    if(result.status==="authenticated"){
      setLinkedCred(result.credential);
      const msg=result.method==="webauthn_enrolled"?t.fingerprintEnrolled:t.fingerprintSuccess;
      completeLogin({dni:result.credential.dni,name:result.credential.name},msg);
      return;
    }

    if(result.status==="cancelled"){
      setStatusWarning(true);
      setStatus(t.fingerprintCancelled);
      feedback.error(t.fingerprintCancelled);
      return;
    }

    setStatus("");
    setFallbackReason(result.reason);
  };

  const runFallbackScan=()=>{
    if(scanningFallback)return;
    setScanningFallback(true);
    feedback.tap();
    window.setTimeout(()=>{
      const candidate=getCandidateUser();
      setScanningFallback(false);
      setFallbackReason(null);
      completeLogin(candidate,t.fingerprintSuccess);
    },650);
  };

  const resetLinkedFingerprint=()=>{
    clearStoredBiometricCredential();
    setLinkedCred(null);
    setStatusWarning(false);
    const msg=lang==="en"?"Linked fingerprint removed. Tap Sign in with fingerprint to link again.":lang==="qu"?"T'inkisqa ruk'ana yupi pichasqa.":"Huella vinculada restablecida. Pulse Ingresar con huella para vincular nuevamente.";
    setStatus(msg);
    feedback.tap(msg);
  };

  return <Shell {...{lang,setLang,go}}><section className="a-auth"><aside className="login-photo"><div className="login-photo-message"><h2>Su salud es<br/>nuestra prioridad</h2><p>Atención médica cercana, segura y accesible para usted y su familia.</p></div></aside><form onSubmit={(e)=>{e.preventDefault();auth();}}><span className="a-eyebrow">{t.login}</span><h1>{t.loginTitle}</h1><p>Ingrese sus datos para gestionar sus atenciones.</p>{status&&<div className={`a-status ${statusWarning?"warning":""}`} role="status" aria-live="polite"><Icon name={statusWarning?"warning":"info"}/>{status}</div>}<label>{t.dni}<span><Icon name="user"/><input inputMode="numeric" maxLength={8} value={dni} onChange={e=>setDni(e.target.value.replace(/\D/g,""))} placeholder="Ingrese sus 8 dígitos"/></span></label><label>{t.password}<span><Icon name="lock"/><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Mínimo 8 caracteres"/></span></label><div className="a-form-row"><label className="a-check"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/><span></span>{t.remember}</label><button type="button">{t.recover}</button></div><Button type="submit" icon="arrow">{t.login}</Button><Button secondary icon="fingerprint" disabled={biometricBusy} onClick={handleBiometricLogin}>{biometricBusy?t.fingerprintChecking:t.fingerprint}</Button>{linkedCred&&<div className="biometric-linked"><small><Icon name="check" size={16}/>{t.fingerprintLinked} · DNI •••• {linkedCred.dni.slice(-4)}</small><button type="button" onClick={resetLinkedFingerprint}>{t.fingerprintUnlink}</button></div>}<p className="a-auth-link">{t.noAccount} <button type="button" onClick={()=>go("register")}>{t.create}</button></p></form></section>{fallbackReason&&<div className="a-modal biometric-modal" role="dialog" aria-modal="true" aria-labelledby="biometric-modal-title"><div><Icon name="fingerprint" size={44}/><h2 id="biometric-modal-title">{t.fingerprintFallbackTitle}</h2><p>{fallbackReason==="insecure_context"?t.fingerprintFallbackInsecure:t.fingerprintFallbackUnsupported}</p><button type="button" className={`biometric-pad-btn ${scanningFallback?"scanning":""}`} onClick={runFallbackScan} disabled={scanningFallback}><Icon name="fingerprint" size={38}/><span>{scanningFallback?t.fingerprintScanning:t.fingerprintScanAction}</span></button><div className="biometric-modal-actions"><Button secondary onClick={()=>{setFallbackReason(null);setScanningFallback(false)}}>{t.back}</Button></div></div></div>}</Shell>;
}

function Register({ lang,setLang,go }: any){
  const t=copy[lang as Language];
  const [dni,setDni]=useState("");
  const [names,setNames]=useState("");
  const [surnames,setSurnames]=useState("");
  const [phone,setPhone]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  const submit=()=>{
    if(dni.length!==8||!names.trim()||!surnames.trim()||password.length<8){
      setError(lang==="en"?"Enter an 8-digit ID, full name, and a password of at least 8 characters.":lang==="qu"?"8 yupayniyuq DNI, sutiyki hinaspa 8 qillqamanta aswan pakakusqa rimayta churay.":"Complete su DNI de 8 dígitos, nombres, apellidos y una contraseña de al menos 8 caracteres.");
      return;
    }
    const user:BiometricUser={dni,name:`${names.trim()} ${surnames.trim()}`};
    localStorage.setItem("hst-registered-user",JSON.stringify(user));
    localStorage.setItem("hst-remember-dni",dni);
    go("login");
  };

  return <Shell {...{lang,setLang,go}}><section className="a-simple-card"><Button secondary icon="back" onClick={()=>go("home")}>{t.back}</Button><span className="a-eyebrow block-eyebrow">{t.register}</span><h1>{t.create}</h1><p>Complete sus datos. La futura validación con RENIEC requerirá autorización y no está conectada en este prototipo.</p>{error&&<div className="a-status warning" role="status"><Icon name="warning"/>{error}</div>}<div className="a-field-grid"><Field label={t.dni} placeholder="8 dígitos" value={dni} maxLength={8} inputMode="numeric" onChange={v=>setDni(v.replace(/\D/g,""))}/><Field label={t.names} placeholder="María Elena" value={names} onChange={setNames}/><Field label={t.surnames} placeholder="Quispe Huamán" value={surnames} onChange={setSurnames}/><Field label={t.phone} placeholder="987 654 321" value={phone} onChange={setPhone}/><Field label={t.password} placeholder="Mínimo 8 caracteres" type="password" value={password} onChange={setPassword}/></div><div className="a-end"><Button onClick={submit} icon="arrow">{t.create}</Button></div></section></Shell>;
}

function Field({label,placeholder,type="text",value,onChange,maxLength,inputMode}:{label:string;placeholder:string;type?:string;value?:string;onChange?:(v:string)=>void;maxLength?:number;inputMode?:"text"|"numeric"|"tel"|"email"}){return <label className="a-field">{label}<input type={type} placeholder={placeholder} value={value} maxLength={maxLength} inputMode={inputMode} onChange={onChange?e=>onChange(e.target.value):undefined}/></label>}

function Stepper({step,lang}:{step:number;lang:Language}){const t=copy[lang];const labels=[t.specialties,t.schedule,t.data,t.payment,t.confirmed];return <div className="a-stepper" aria-label={`Paso ${step} de 5`}>{labels.map((l,i)=><div className={i+1<=step?"done":""} key={l}><span>{i+1<step?<Icon name="check" size={16}/>:i+1}</span><b>{l}</b></div>)}</div>}

function Specialty({lang,setLang,go,doctorId,setDoctorId}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [filter,setFilter]=useState("all");const [query,setQuery]=useState("");const filtered=doctors.filter(d=>(filter==="all"||d.specialty[lang as Language]===filter)&&(d.name+" "+d.specialty[lang as Language]).toLowerCase().includes(query.toLowerCase()));const pick=(d:typeof doctors[number])=>{setDoctorId(d.id);feedback.tap(`${t.selectedDoctor}: ${d.name}, ${d.specialty[lang as Language]}`)};return <Shell {...{lang,setLang,go}}><Stepper step={1} lang={lang}/><header className="a-page-head"><span>{lang==="en"?"New appointment":"Registrar nueva cita"}</span><h1>{t.specialties}</h1><p>{t.specialtyHelp}</p></header><section className="a-panel"><div className="a-filter-row"><label className="a-search"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><select value={filter} onChange={e=>{feedback.tap();setFilter(e.target.value)}}><option value="all">{t.all}</option>{doctors.map(d=><option key={d.id}>{d.specialty[lang as Language]}</option>)}</select></div><div className="a-doctors">{filtered.map(d=><article className={doctorId===d.id?"selected":""} key={d.id}><img src={d.image} alt={d.name}/><div><span>{d.specialty[lang as Language]}</span><h2>{d.name}</h2><p><Icon name="calendar" size={18}/>{t.available}</p><strong>{t.price}: S/ 120.00</strong><Button secondary={doctorId!==d.id} icon={doctorId===d.id?"check":"arrow"} onClick={()=>pick(d)}>{doctorId===d.id?t.selectedDoctor:t.selectDoctor}</Button></div></article>)}</div><div className="a-between"><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button><Button disabled={!doctorId} icon="arrow" onClick={()=>{feedback.tap();go("schedule")}}>{t.continue}</Button></div></section></Shell>}

function Schedule({lang,setLang,go,date,setDate,time,setTime}:any){const t=copy[lang as Language];const {feedback}=useAccess();const available=[4,5,8,10,11,12,15,17,18,19,22,24,25,26];const times=["08:00 a. m.","09:00 a. m.","10:30 a. m.","11:30 a. m.","03:00 p. m.","04:30 p. m."];return <Shell {...{lang,setLang,go}}><Stepper step={2} lang={lang}/><header className="a-page-head"><span>Paso 2 de 5</span><h1>{t.schedule}</h1><p>{t.scheduleHelp}</p></header><section className="a-panel a-calendar-layout"><div><div className="a-calendar-head"><button type="button" aria-label="Mes anterior"><Icon name="back"/></button><h2>Agosto 2025</h2><button type="button" aria-label="Mes siguiente"><Icon name="arrow"/></button></div><div className="a-calendar"><b>Lun</b><b>Mar</b><b>Mié</b><b>Jue</b><b>Vie</b><b>Sáb</b><b>Dom</b>{[null,null,null,...Array.from({length:31},(_,i)=>i+1)].map((d,i)=>d?<button key={i} disabled={!available.includes(d)} className={date===d?"selected":available.includes(d)?"available":""} onClick={()=>{setDate(d);feedback.tap(`${d} de agosto`)}}>{d}</button>:<i key={i}/>)}</div><div className="a-legend"><span><i></i>{t.today}</span><span><i className="available"></i>{t.available.split(" ")[0]}</span><span><i className="selected"></i>{t.selected}</span></div></div><div className="a-times"><h2>{t.times}</h2><p>{date?`${date} de agosto de 2025`:t.scheduleHelp}</p>{times.map((v,i)=><button key={v} disabled={!date||i===4} className={time===v?"selected":""} onClick={()=>{setTime(v);feedback.tap(v)}}>{i===4&&<Icon name="lock" size={18}/>}<span>{v}{i===4&&<small>{t.unavailable}</small>}</span></button>)}{date&&time&&<div className="a-selection"><Icon name="check"/><span><b>{t.selection}</b>{date} de agosto · {time}</span></div>}</div><div className="a-between span"><Button secondary icon="back" onClick={()=>{feedback.tap();go("specialty")}}>{t.back}</Button><Button disabled={!date||!time} icon="arrow" onClick={()=>{feedback.tap();go("patient")}}>{t.continue}</Button></div></section></Shell>}

function Patient({lang,setLang,go}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [relative,setRelative]=useState(false);return <Shell {...{lang,setLang,go}}><Stepper step={3} lang={lang}/><header className="a-page-head"><span>Paso 3 de 5</span><h1>{t.data}</h1><p>{t.patientInfo}</p></header><section className="a-panel"><label className="a-relative"><input type="checkbox" checked={relative} onChange={e=>{setRelative(e.target.checked);feedback.tap()}}/><span><Icon name="user"/><b>{t.relative}</b></span></label><div className="a-field-grid three"><Field label={t.dni} placeholder="72845163"/><Field label={t.names} placeholder="María Elena"/><Field label={t.surnames} placeholder="Quispe Huamán"/><Field label={t.birth} placeholder="18/05/1987"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.email} placeholder="maria@correo.pe"/></div>{relative&&<div className="a-relative-fields"><h2>Datos del familiar responsable</h2><div className="a-field-grid three"><Field label={t.relativeName} placeholder="Rosa Quispe"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.relationship} placeholder="Hermana"/></div></div>}<div className="a-between"><Button secondary icon="back" onClick={()=>{feedback.tap();go("schedule")}}>{t.back}</Button><Button icon="arrow" onClick={()=>{feedback.tap();go("payment")}}>{t.continue}</Button></div></section></Shell>}

function Payment({lang,setLang,go,method,setMethod}:any){const t=copy[lang as Language];const {feedback}=useAccess();const methods=[{id:"yape",icon:"qr" as IconName,title:t.yape,text:t.qrHelp},{id:"plin",icon:"phone" as IconName,title:t.plin,text:t.qrHelp},{id:"cash",icon:"cash" as IconName,title:t.cash,text:t.cashHelp}];return <Shell {...{lang,setLang,go}}><Stepper step={4} lang={lang}/><header className="a-page-head"><span>Paso 4 de 5</span><h1>{t.payment}</h1><p>S/ 120.00 · Consulta médica</p></header><section className="a-payment"><div className="a-panel"><div className="a-methods">{methods.map(m=><button className={method===m.id?"selected":""} onClick={()=>{setMethod(m.id);feedback.tap(m.title)}} key={m.id}><span className="a-radio">{method===m.id&&<i/>}</span><span className="a-pay-icon"><Icon name={m.icon}/></span><span><b>{m.title}</b><small>{m.text}</small></span>{m.id!=="cash"&&<span className="mini-qr"><Icon name="qr" size={32}/></span>}</button>)}</div><div className="a-security"><Icon name="shield"/><span><b>Pago seguro</b><small>No almacenamos sus claves financieras.</small></span></div></div><aside><span>Resumen</span><div><small>Consulta médica</small><b>S/ 120.00</b></div><hr/><div><strong>Total</strong><strong>S/ 120.00</strong></div><Button disabled={!method} icon="lock" onClick={()=>{feedback.success();go("confirmed")}}>{t.payNow}</Button></aside><div className="a-between span"><Button secondary icon="back" onClick={()=>{feedback.tap();go("patient")}}>{t.back}</Button></div></section></Shell>}

function Confirmed({lang,setLang,go,doctor,method}:any){const t=copy[lang as Language];const {feedback}=useAccess();const activeUser=getActiveUser();useEffect(()=>{feedback.success(t.confirmedText)},[]);const rows=[[t.names,activeUser.name],[t.dni,activeUser.dni],[lang==="en"?"Specialty":"Especialidad",doctor.specialty[lang]],[lang==="en"?"Doctor":"Médico",doctor.name],[lang==="en"?"Date":"Fecha","12 de agosto de 2025"],[lang==="en"?"Time":"Hora","10:30 a. m."],[t.price,"S/ 120.00"],[t.payment,(method||"yape").toUpperCase()],["Código de reserva","ST-250812-0842"]];const download=()=>{feedback.tap();const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["HOSPITAL SANTA TERESITA\n"+rows.map(r=>r.join(": ")).join("\n")],{type:"application/pdf"}));a.download="constancia-ST-250812-0842.pdf";a.click()};return <Shell {...{lang,setLang,go}}><Stepper step={5} lang={lang}/><section className="a-confirmed"><div className="a-success"><Icon name="check" size={42}/></div><span className="a-eyebrow">Reserva completada</span><h1>{t.confirmed}</h1><p>{t.confirmedText}</p><div className="a-confirm-grid">{rows.map(([l,v])=><div key={l}><small>{l}</small><b>{v}</b></div>)}</div><div className="a-status"><Icon name="phone"/>{t.receive}</div><div className="a-confirm-actions"><Button secondary icon="download" onClick={download}>{t.download}</Button><Button icon="whatsapp" onClick={()=>{feedback.tap();window.open(`https://wa.me/?text=${encodeURIComponent("Cita Hospital Santa Teresita · ST-250812-0842")}`,"_blank")}}>{t.share}</Button><Button secondary icon="calendar" onClick={()=>{feedback.tap();go("appointments")}}>{t.appointments}</Button></div></section></Shell>}

function Appointments({lang,setLang,go}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [cancel,setCancel]=useState<number|null>(null);const [cancelled,setCancelled]=useState<number[]>([]);return <Shell {...{lang,setLang,go}} active="appointments"><header className="a-page-head left appointments-main"><span>Área del paciente</span><h1>{t.appointments}</h1><p>Consulte y gestione sus próximas atenciones.</p></header><section className="a-appointment-list">{doctors.slice(0,2).map((d,i)=><article className={cancelled.includes(i)?"cancelled":""} key={d.id}><div className="a-date"><b>{i?28:12}</b><span>AGO</span><small>2025</small></div><img src={d.image} alt={d.name}/><div><span className="a-pill">{cancelled.includes(i)?"Cancelada":"Confirmada"}</span><h2>{d.specialty[lang as Language]}</h2><p>{d.name}</p><small><Icon name="clock" size={18}/>{i?"04:30 p. m.":"10:30 a. m."} · Código ST-2508-{i?"1560":"0842"}</small></div>{!cancelled.includes(i)&&<aside><Button secondary onClick={()=>{feedback.tap();go("schedule")}}>Reprogramar</Button><button className="a-cancel" onClick={()=>{feedback.tap();setCancel(i)}}>Cancelar cita</button></aside>}</article>)}</section>{cancel!==null&&<div className="a-modal" role="dialog" aria-modal="true"><div><Icon name="warning" size={36}/><h2>¿Desea cancelar esta cita?</h2><p>El horario quedará disponible para otro paciente. Esta acción requiere su confirmación.</p><Button secondary onClick={()=>{feedback.tap();setCancel(null)}}>Volver</Button><Button onClick={()=>{setCancelled([...cancelled,cancel]);setCancel(null);feedback.success(lang==="en"?"Appointment cancelled.":"Cita cancelada correctamente.")}}>Sí, cancelar cita</Button></div></div>}</Shell>}

const voiceCommands=["Consultar mi próxima cita","Revisar mis datos personales","Reservar una cita","Regresar al inicio","Consultar mis citas médicas","Leer mis documentos médicos","Activar alto contraste","Aumentar texto"];

function Voice({lang,setLang,go}:any){
  const t=copy[lang as Language];
  const { settings, updateSettings, feedback, logout, readCurrentScreen } = useAccess();
  const [listening,setListening]=useState(false);
  const [message,setMessage]=useState<string>(t.voiceHelp);
  const [statusWarning,setStatusWarning]=useState(false);
  const [typedCommand,setTypedCommand]=useState("");
  const abortRef=useRef<(() => void) | null>(null);
  const speechAvailable = isSpeechRecognitionSupported();

  useEffect(()=>()=>{abortRef.current?.()},[]);

  const executePhrase=(phrase:string)=>{
    const action=matchVoiceCommand(phrase);
    if(!action){
      setStatusWarning(true);
      const errMsg=`${t.notRecognized} (“${phrase}”)`;
      setMessage(errMsg);
      feedback.error(t.notRecognized);
      return;
    }

    setStatusWarning(false);
    const okMsg=`${t.recognized}: “${phrase}”`;
    setMessage(okMsg);
    feedback.success(okMsg);

    window.setTimeout(()=>{
      if(action.type==="navigate"){go(action.screen)}
      else if(action.type==="logout"){logout()}
      else if(action.type==="toggle_contrast"){
        const nextContrast = action.value ?? !settings.contrast;
        updateSettings({...settings,contrast:nextContrast});
      }
      else if(action.type==="text_size"){
        const nextSize = Math.min(2,Math.max(0,settings.size + action.delta));
        updateSettings({...settings,size:nextSize});
      }
      else if(action.type==="read_screen"){
        readCurrentScreen();
      }
    },450);
  };

  const toggleMic=()=>{
    if(!settings.commands){
      setStatusWarning(true);
      setMessage(t.voiceDisabled);
      feedback.error(t.voiceDisabled);
      return;
    }
    if(listening){
      abortRef.current?.();
      abortRef.current=null;
      setListening(false);
      return;
    }
    if(!speechAvailable){
      setStatusWarning(true);
      const msg=lang==="en"?"Microphone speech recognition is not supported in this browser. Select or type a command below.":lang==="qu"?"Kay navegadorqa manam microfonota hap'inchu. Urapi akllay.":"Su navegador no soporta dictado por voz. Seleccione o escriba un comando abajo.";
      setMessage(msg);
      feedback.error(msg);
      return;
    }
    feedback.tap();
    setStatusWarning(false);
    setListening(true);
    setMessage(t.listening);
    abortRef.current = startSpeechRecognition(lang,{
      onResult:(transcript)=>{
        setListening(false);
        abortRef.current=null;
        if(!transcript){
          setStatusWarning(true);
          setMessage(t.notRecognized);
          feedback.error(t.notRecognized);
          return;
        }
        executePhrase(transcript);
      },
      onError:()=>{
        setListening(false);
        abortRef.current=null;
        setStatusWarning(true);
        setMessage(t.notRecognized);
        feedback.error(t.notRecognized);
      },
    });
  };

  return <Shell {...{lang,setLang,go}} active="voice"><div className="a-page-back"><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button></div><section className="a-voice"><span className="a-eyebrow">{t.voice}</span><h1>{t.voiceTitle}</h1><p>{t.voiceHelp}</p>{!settings.commands?<div className="a-status warning" role="status"><Icon name="warning"/><span>{t.voiceDisabled}</span><Button secondary onClick={()=>{updateSettings({...settings,commands:true});feedback.success()}}>{t.voiceEnable}</Button></div>:<><button className={listening?"a-mic listening":"a-mic"} onClick={toggleMic} aria-label={t.voice} aria-pressed={listening}><Icon name="mic" size={48}/></button><div className="a-wave"><i/><i/><i/><i/><i/></div><div className={`a-status ${statusWarning?"warning":""}`} role="status" aria-live="polite"><Icon name={statusWarning?"warning":"info"}/>{message}</div><form className="a-voice-form" onSubmit={(e:FormEvent)=>{e.preventDefault();if(typedCommand.trim()){executePhrase(typedCommand.trim());setTypedCommand("")}}}><input value={typedCommand} onChange={e=>setTypedCommand(e.target.value)} placeholder={t.voiceFallbackPlaceholder} aria-label={t.voiceFallbackPlaceholder}/><Button type="submit" icon="arrow">{t.voiceExecute}</Button></form><div className="a-command-list">{voiceCommands.map(c=><button onClick={()=>executePhrase(c)} key={c}><Icon name="volume"/>{c}<Icon name="arrow"/></button>)}</div><Button secondary icon="refresh" onClick={toggleMic}>{t.repeat}</Button></>}</section></Shell>;
}

function Documents({lang,setLang,go}:any){
  const t=copy[lang as Language];
  const { feedback } = useAccess();
  const activeUser = getActiveUser();
  const [state,setState]=useState<"capture"|"processing"|"read">("capture");
  const [capturedImage,setCapturedImage]=useState<string | null>(null);
  const [readingState,setReadingState]=useState<"idle"|"playing"|"paused">("idle");
  const [cameraActive,setCameraActive]=useState(false);
  const videoRef=useRef<HTMLVideoElement | null>(null);
  const streamRef=useRef<MediaStream | null>(null);
  const fileInputRef=useRef<HTMLInputElement | null>(null);

  const text=`Receta médica. Paciente: ${activeUser.name}. Indicaciones: tomar el medicamento después de los alimentos durante cinco días. Control médico en una semana.`;
  const title=lang==="en"?"Read prescription":lang==="qu"?"Hampi qillqata ñawinchay":"Leer receta";

  const stopCamera=()=>{
    streamRef.current?.getTracks().forEach(track=>track.stop());
    streamRef.current=null;
    setCameraActive(false);
  };

  useEffect(()=>()=>{stopCamera();stopSpeaking()},[]);

  const startLiveCamera=async()=>{
    if(!navigator.mediaDevices?.getUserMedia)return;
    try{
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
      streamRef.current=stream;
      setCameraActive(true);
      window.setTimeout(()=>{
        if(videoRef.current){
          videoRef.current.srcObject=stream;
          videoRef.current.play().catch(()=>{});
        }
      },50);
    }catch{
      setCameraActive(false);
    }
  };

  const processCaptured=(imageDataUrl:string | null)=>{
    stopCamera();
    setCapturedImage(imageDataUrl);
    setState("processing");
    feedback.tap();
    window.setTimeout(()=>{
      setState("read");
      feedback.success();
    },900);
  };

  const captureFromVideo=()=>{
    if(videoRef.current && cameraActive && videoRef.current.videoWidth > 0){
      const canvas=document.createElement("canvas");
      canvas.width=videoRef.current.videoWidth;
      canvas.height=videoRef.current.videoHeight;
      const ctx=canvas.getContext("2d");
      if(ctx){
        ctx.drawImage(videoRef.current,0,0);
        processCaptured(canvas.toDataURL("image/jpeg",0.85));
        return;
      }
    }
    fileInputRef.current?.click();
  };

  const onFileSelected=(file?:File)=>{
    if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{
      processCaptured(typeof reader.result==="string"?reader.result:null);
    };
    reader.readAsDataURL(file);
  };

  const listenDoc=()=>{
    setReadingState("playing");
    speakText(text,lang,{onEnd:()=>setReadingState("idle")});
  };
  const pauseDoc=()=>{
    if("speechSynthesis" in window){
      window.speechSynthesis.pause();
      setReadingState("paused");
    }
  };
  const resumeDoc=()=>{
    if("speechSynthesis" in window){
      window.speechSynthesis.resume();
      setReadingState("playing");
    }
  };

  return <Shell {...{lang,setLang,go}} active="documents"><div className="a-page-back"><Button secondary icon="back" onClick={()=>{stopCamera();stopSpeaking();feedback.tap();go("home")}}>{t.back}</Button></div><header className="a-page-head"><span>OCR · Prototipo asistido</span><h1>{title}</h1><p>Escanee su receta con la cámara de su teléfono o utilice una receta de ejemplo para escucharla.</p></header>{state==="capture"&&<section className="a-doc-camera"><div className="a-doc-frame">{cameraActive?<video ref={videoRef} playsInline muted className="a-doc-video"/>:<><span></span><div><Icon name="document" size={55}/><p>Coloque la receta dentro del marco</p></div></>}</div><div className="a-tactile-guide"><i/><i/><i/><span>Guía táctil de referencia</span></div><input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="sr-only" onChange={e=>onFileSelected(e.target.files?.[0])}/><div className="a-doc-actions">{!cameraActive&&Boolean(navigator.mediaDevices?.getUserMedia)&&<Button secondary icon="camera" onClick={startLiveCamera}>{lang==="en"?"Open live camera":lang==="qu"?"Camarata kichariy":"Activar cámara en vivo"}</Button>}<Button icon="camera" onClick={captureFromVideo}>{t.capture}</Button><Button secondary icon="document" onClick={()=>processCaptured(null)}>{t.captureSample}</Button></div></section>}{state==="processing"&&<section className="a-processing"><div className="a-spinner"><Icon name="search" size={42}/></div><h2>{t.processing}</h2><p>Reconocimiento de texto OCR en proceso…</p></section>}{state==="read"&&<section className="a-doc-read"><div className="a-status"><Icon name="check"/>Receta capturada correctamente</div>{capturedImage&&<img src={capturedImage} alt="Receta capturada" className="a-doc-preview"/>}<h2>Texto reconocido</h2><p>{text}</p><div className="a-status warning"><Icon name="warning"/>Revise nombres y dosis: una parte de la receta podría no haberse reconocido correctamente.</div><div className="a-confirm-actions"><Button icon="volume" onClick={listenDoc}>{t.listen}</Button>{readingState==="playing"&&<Button secondary icon="pause" onClick={pauseDoc}>{t.pause}</Button>}{readingState==="paused"&&<Button secondary icon="play" onClick={resumeDoc}>{t.resume}</Button>}<Button secondary icon="refresh" onClick={listenDoc}>{t.repeatRead}</Button><Button secondary icon="camera" onClick={()=>{stopSpeaking();setReadingState("idle");setState("capture")}}>{lang==="en"?"Scan another":lang==="qu"?"Wakmanta fotochay":"Escanear otra"}</Button></div></section>}</Shell>;
}

function Accessibility({lang,setLang,go}:any){
  const t=copy[lang as Language];
  const { settings, updateSettings, feedback } = useAccess();
  const [saved,setSaved]=useState(false);
  const savedText=lang==="en"?"Preferences saved successfully. Your changes are now active.":lang==="qu"?"Munakusqaykikuna allinta waqaychasqa. Kunan llamk'achkan.":"Preferencias guardadas correctamente. Sus cambios ya están activos.";
  const options:[keyof AccessibilitySettings, IconName, string, string][]=[
    ["voice","volume",t.voiceAssist,"Orientación hablada durante la navegación."],
    ["read","document",t.readAloud,"Lee títulos, instrucciones y resultados."],
    ["commands","mic",t.voiceCommands,"Permite navegar con instrucciones habladas."],
    ["sounds","volume",t.sounds,"Tonos breves para éxito y error."],
    ["haptics","phone",t.haptics,"Patrones de vibración moderados."],
    ["contrast","accessibility",t.highContrast,"Aumenta la diferencia entre texto y fondo."],
  ];
  const toggle=(key:keyof AccessibilitySettings,enabled:boolean,title:string)=>{
    const next={...settings,[key]:enabled};
    updateSettings(next);
    setSaved(false);
    playTone("tap",Boolean(next.sounds));
    triggerHaptic(45,Boolean(next.haptics));
    if(key==="read"){
      if(enabled)speakText(`${title} activada. La aplicación leerá en voz alta el contenido principal de cada pantalla.`,lang);
      else stopSpeaking();
    }else if(key==="voice"){
      if(enabled)speakText(`${title} activada.`,lang);
      else stopSpeaking();
    }
  };
  const save=()=>{
    saveAccessibilitySettings(settings);
    setSaved(true);
    feedback.success(savedText);
    window.setTimeout(()=>setSaved(false),4000);
  };
  return <Shell {...{lang,setLang,go}} active="accessibility"><div className="a-page-back"><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button></div><header className="a-page-head"><span>{t.access}</span><h1>{t.settings}</h1><p>Personalice la experiencia según sus necesidades.</p></header><section className="a-settings">{options.map(([key,icon,title,desc])=><label key={key}><span className="a-setting-icon"><Icon name={icon}/></span><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={Boolean(settings[key])} onChange={e=>toggle(key,e.target.checked,title)}/><i className="a-switch"></i></label>)}<div className="a-size-setting"><span><Icon name="settings"/><b>{t.textSize}</b></span><input type="range" min="0" max="2" value={settings.size} onChange={e=>{const next={...settings,size:Number(e.target.value)};updateSettings(next);playTone("tap",settings.sounds);triggerHaptic(35,settings.haptics);setSaved(false)}}/><output aria-live="polite">{["100%","115%","130%"][settings.size]}</output></div>{saved&&<div className="a-status accessibility-saved" role="status" aria-live="polite"><Icon name="check"/>{savedText}</div>}<Button icon="check" onClick={save}>{saved?(lang==="en"?"Preferences saved":lang==="qu"?"Waqaychasqa":"Preferencias guardadas"):t.save}</Button></section></Shell>;
}

export default function AccessibleApp(){
  const [lang,setLangState]=useState<Language>(()=>(localStorage.getItem("hst-language") as Language)||"es");
  const [authenticated,setAuthenticated]=useState(()=>localStorage.getItem("hst-auth")==="true");
  const [screen,setScreen]=useState<Screen>("home"); const [doctorId,setDoctorId]=useState(1); const [date,setDate]=useState<number|null>(12); const [time,setTime]=useState("10:30 a. m."); const [method,setMethod]=useState("");
  const [settings,setSettings]=useState<AccessibilitySettings>(loadAccessibilitySettings);
  const setLang=(l:Language)=>{setLangState(l);localStorage.setItem("hst-language",l)};
  const updateSettings=(next:AccessibilitySettings)=>{setSettings(next);saveAccessibilitySettings(next)};
  useEffect(()=>{document.documentElement.classList.toggle("high-contrast",!!settings.contrast);document.documentElement.dataset.textSize=String(settings.size);document.body.style.zoom=["1","1.15","1.3"][settings.size]||"1"},[settings.contrast,settings.size]);
  const readCurrentScreen=()=>speakText(getScreenNarration(screen,lang,authenticated),lang);
  useEffect(()=>{if(!settings.read){stopSpeaking();return}const timer=window.setTimeout(()=>speakText(getScreenNarration(screen,lang,authenticated),lang),300);return()=>window.clearTimeout(timer)},[screen,settings.read,lang,authenticated]);
  const logout=()=>{localStorage.removeItem("hst-auth");localStorage.removeItem("hst-active-user");setAuthenticated(false);setScreen("home")};
  useEffect(()=>{const onLogout=()=>setAuthenticated(false);window.addEventListener("hst-logout",onLogout);return()=>window.removeEventListener("hst-logout",onLogout)},[]);
  const go=(s:Screen)=>{if((s==="appointments"||s==="documents")&&!authenticated){setScreen("login")}else{setScreen(s)}window.scrollTo({top:0,behavior:"smooth"})};
  const feedback=useMemo(()=>({
    success:(spoken?:string)=>{playTone("success",settings.sounds);triggerHaptic(180,settings.haptics);if(spoken&&settings.voice)speakText(spoken,lang)},
    error:(spoken?:string)=>{playTone("error",settings.sounds);triggerHaptic([180,120,180],settings.haptics);if(spoken&&settings.voice)speakText(spoken,lang)},
    tap:(spoken?:string)=>{playTone("tap",settings.sounds);triggerHaptic(45,settings.haptics);if(spoken&&settings.voice)speakText(spoken,lang)},
  }),[settings.sounds,settings.haptics,settings.voice,lang]);
  const props={lang,setLang,go}; const doctor=useMemo(()=>doctors.find(d=>d.id===doctorId)||doctors[0],[doctorId]);
  const onAuthenticated=()=>{localStorage.setItem("hst-auth","true");setAuthenticated(true);setTimeout(()=>setScreen("appointments"),650)};

  const renderScreen=()=>{
    if(screen==="login")return <Login {...props} onAuthenticated={onAuthenticated}/>;
    if(screen==="register")return <Register {...props}/>;
    if(screen==="specialty")return <Specialty {...props} {...{doctorId,setDoctorId}}/>;
    if(screen==="schedule")return <Schedule {...props} {...{date,setDate,time,setTime}}/>;
    if(screen==="patient")return <Patient {...props}/>;
    if(screen==="payment")return <Payment {...props} {...{method,setMethod}}/>;
    if(screen==="confirmed")return <Confirmed {...props} {...{doctor,method}}/>;
    if(screen==="appointments")return <Appointments {...props}/>;
    if(screen==="voice")return <Voice {...props}/>;
    if(screen==="documents")return <Documents {...props}/>;
    if(screen==="accessibility")return <Accessibility {...props}/>;
    return <Home {...props}/>;
  };

  return <AccessContext.Provider value={{settings,updateSettings,feedback,activeScreen:screen,authenticated,logout,readCurrentScreen}}>{renderScreen()}</AccessContext.Provider>;
}
