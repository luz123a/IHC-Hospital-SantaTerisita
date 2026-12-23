import { createContext, FormEvent, ReactNode, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import logo from "./assets/hospital-santa-teresita-logo.png";

type Language = "es" | "qu" | "en";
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
  | "ai"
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

import { Accessibility as IAccessibility, ArrowLeft, ArrowRight, Banknote, CalendarDays, Camera, Check, ChevronDown, Clock, Download, FileText, Fingerprint, House, Info, Lock, Menu as IMenu, MessageCircle, Mic, Pause, Play, QrCode, RotateCw, Search, Settings, ShieldCheck, Smartphone, TriangleAlert, User, Volume2, X, type LucideIcon } from "lucide-react";
import { Button as UIButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { leerReceta, explicarReceta, sugerirEspecialidad, type Sugerencia } from "@/lib/ia";
import { Sparkles } from "lucide-react";

const iconMap: Record<IconName, LucideIcon> = {
  accessibility: IAccessibility, ai: Sparkles, arrow: ArrowRight, back: ArrowLeft, calendar: CalendarDays, camera: Camera, cash: Banknote,
  check: Check, clock: Clock, document: FileText, download: Download, fingerprint: Fingerprint, home: House, info: Info,
  lock: Lock, menu: IMenu, mic: Mic, pause: Pause, phone: Smartphone, play: Play, qr: QrCode, refresh: RotateCw,
  search: Search, settings: Settings, shield: ShieldCheck, user: User, volume: Volume2, warning: TriangleAlert,
  whatsapp: MessageCircle, x: X,
};

function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  const Cmp = iconMap[name];
  return <Cmp size={size} strokeWidth={1.9} aria-hidden="true" className={cn("shrink-0", className)} />;
}

/* ---- Bloques de maquetación reutilizables (rejilla de 12 columnas, base 8 px) ---- */
const container = "mx-auto w-full max-w-[1200px] px-4 md:px-6";
const eyebrow = "text-sm font-extrabold tracking-wide text-primary uppercase";
const h1Class = "font-heading text-[2rem] leading-10 font-extrabold text-brand-dark md:text-[2.5rem] md:leading-[3rem]";

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn(eyebrow, className)}>{children}</span>;
}
function PageHead({ eyebrow: e, title, text, className }: { eyebrow: ReactNode; title: ReactNode; text?: ReactNode; className?: string }) {
  return <header className={cn(container, "flex flex-col gap-2 pb-6", className)}><Eyebrow>{e}</Eyebrow><h1 className={h1Class}>{title}</h1>{text&&<p className="max-w-3xl text-lg leading-7 text-muted-foreground">{text}</p>}</header>;
}
function StatusAlert({ warning, children, className, role = "status" }: { warning?: boolean; children: ReactNode; className?: string; role?: "status" | "alert" }) {
  return <Alert role={role} variant={warning ? "warning" : "info"} aria-live={role === "status" ? "polite" : undefined} className={className}><Icon name={warning ? "warning" : "info"} /><div className="min-w-0 flex-1">{children}</div></Alert>;
}
function NavBar({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">{children}</div>;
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
    loginTitle:"Bienvenido al sistema", dni:"DNI", password:"Contraseña", remember:"Recordar datos", recover:"Recuperar contraseña", fingerprint:"Ingresar con huella", prototype:"Función de prototipo: requiere un dispositivo compatible y una integración segura.", noAccount:"¿No tiene una cuenta?", create:"Crear cuenta",
    voiceTitle:"Asistente de voz", listening:"Le estoy escuchando", voiceHelp:"Diga uno de los comandos disponibles.", repeat:"Repetir instrucción", recognized:"Comando reconocido. Procesando solicitud", notRecognized:"No se entendió la instrucción. Por favor, repítala.",
    docs:"Mis documentos médicos", capture:"Capturar documento", processing:"Estamos leyendo su documento", listen:"Escuchar documento", pause:"Pausar lectura", resume:"Continuar lectura", repeatRead:"Repetir lectura",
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
    loginTitle:"Allin hamusqanki", dni:"DNI", password:"Pakakusqa rimay", remember:"Willakuyta yuyariy", recover:"Pakakusqa rimayta kutichiy", fingerprint:"Ruk'ana yupinwan yaykuy", prototype:"Kayqa rikuchinallapaqmi: allin dispositivota hinaspa waqaychasqa tinkichiyta munan.", noAccount:"¿Mana cuenta kanchu?", create:"Cuenta ruway",
    voiceTitle:"Kunkawan yanapakuq", listening:"Uyariykichikmi", voiceHelp:"Kay kamachiykunamanta hukta niy.", repeat:"Kamachiyta kutichiy", recognized:"Kamachiy riqsisqa. Ruwachkanmi", notRecognized:"Mana hamut'asqachu. Ama hina kaspa, yapamanta niy.",
    docs:"Hampikuy qillqaykuna", capture:"Qillqata fotochay", processing:"Qillqaykita ñawinchachkaniku", listen:"Qillqata uyariy", pause:"Sayachiy", resume:"Qatiy", repeatRead:"Yapamanta ñawinchay",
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
    loginTitle:"Welcome to the system", dni:"National ID", password:"Password", remember:"Remember information", recover:"Recover password", fingerprint:"Sign in with fingerprint", prototype:"Prototype feature: requires a compatible device and secure integration.", noAccount:"Do not have an account?", create:"Create account",
    voiceTitle:"Voice assistant", listening:"I am listening", voiceHelp:"Say one of the available commands.", repeat:"Repeat instruction", recognized:"Command recognized. Processing request", notRecognized:"The instruction was not understood. Please repeat it.",
    docs:"My medical documents", capture:"Capture document", processing:"We are reading your document", listen:"Listen to document", pause:"Pause reading", resume:"Resume reading", repeatRead:"Repeat reading",
    settings:"Accessibility settings", save:"Save preferences", highContrast:"High contrast", textSize:"Text size", voiceAssist:"Voice assistance", readAloud:"Read text aloud", voiceCommands:"Voice commands", sounds:"Confirmation sounds", haptics:"Haptic vibrations",
  },
} as const;

const doctors = [
  { id:1, name:"Dra. Andrea Salazar", specialty:{es:"Medicina General",qu:"Hampikuy General",en:"General Medicine"}, image:"https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:2, name:"Dr. Carlos Mendoza", specialty:{es:"Cardiología",qu:"Sunqu hampikuy",en:"Cardiology"}, image:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:3, name:"Dra. Lucía Ramírez", specialty:{es:"Pediatría",qu:"Wawa hampikuy",en:"Pediatrics"}, image:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=320&h=320&q=85" },
  { id:4, name:"Dra. Valeria Paredes", specialty:{es:"Ginecología",qu:"Warmi hampikuy",en:"Gynecology"}, image:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=320&h=320&q=85" },
];

function speak(text: string, language: Language) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language === "en" ? "en-US" : language === "qu" ? "qu-PE" : "es-PE";
  window.speechSynthesis.speak(utterance);
}

function Button({ children, icon, secondary, disabled, onClick, type="button", block, className }: { children:ReactNode; icon?:IconName; secondary?:boolean; disabled?:boolean; onClick?:()=>void; type?:"button"|"submit"; block?:boolean; className?:string }) {
  return <UIButton type={type} variant={secondary ? "secondary" : "default"} block={block} className={className} disabled={disabled} onClick={onClick}>{icon && <Icon name={icon}/>}<span>{children}</span></UIButton>;
}



function AppHeader({ lang, setLang, go, active }: { lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  const t = copy[lang];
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
  const navBtn = (isActive:boolean) => cn("inline-flex min-h-11 w-full items-center justify-start gap-2 rounded-lg px-2.5 whitespace-nowrap text-base font-bold text-brand-dark hover:bg-brand-soft xl:w-auto", isActive && "bg-brand-soft");
  const bookingLabel = authenticated ? (lang === "en" ? "Book new appointment" : lang === "qu" ? "Musuq hampikuyta wakichiy" : "Agendar nueva cita") : (lang === "en" ? "Book now" : lang === "qu" ? "Kunan wakichiy" : "Agendar cita ahora");
  const navItems = (inSheet:boolean) => <>
    <button type="button" aria-current={active==="accessibility"?"page":undefined} className={navBtn(active==="accessibility")} onClick={()=>navGo("accessibility")}><Icon name="accessibility" size={18}/>{t.access}</button>
    {authenticated && <button type="button" aria-current={active==="appointments"?"page":undefined} className={navBtn(active==="appointments")} onClick={()=>navGo("appointments")}><Icon name="calendar" size={18}/>{t.appointments}</button>}
    {authenticated && <button type="button" aria-current={active==="documents"?"page":undefined} className={navBtn(active==="documents")} onClick={()=>navGo("documents")}><Icon name="document" size={18}/>{recipeLabel}</button>}
    <div className="w-full xl:w-auto"><Label className="sr-only" htmlFor={inSheet?"lang-sheet":"lang-desktop"}>Idioma</Label><NativeSelect id={inSheet?"lang-sheet":"lang-desktop"} className="h-11 xl:w-32" value={lang} onChange={e=>{feedback.tap();setLang(e.target.value as Language)}}><option value="es">Español 🇵🇪</option><option value="qu">Quechua 🇵🇪</option><option value="en">English 🇺🇸</option></NativeSelect></div>
    <UIButton size="sm" className="px-3" block={inSheet} onClick={()=>navGo(authenticated ? "specialty" : "login")}><Icon name="calendar" size={18}/>{bookingLabel}</UIButton>
    {authenticated && <div className="relative w-full xl:w-auto">
      <button type="button" aria-label={activeUser.name} className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-border bg-card px-2 pr-3 font-bold text-brand-dark hover:bg-brand-soft" aria-expanded={profileOpen} aria-haspopup="menu" onClick={()=>{feedback.tap();setProfileOpen(!profileOpen)}}><span className="grid size-8 place-items-center rounded-full bg-brand text-white"><Icon name="user" size={18}/></span><span className="max-w-32 flex-1 truncate text-left xl:hidden 2xl:inline">{activeUser.name}</span><ChevronDown size={16} aria-hidden="true"/></button>
      {profileOpen&&<div role="menu" className="mt-2 flex flex-col gap-1 rounded-xl border border-border bg-card p-2 shadow-raised xl:absolute xl:top-full xl:right-0 xl:z-50 xl:mt-2 xl:w-72">
        <div className="flex flex-col px-3 py-2"><b>{activeUser.name}</b><small className="text-muted-foreground">DNI · •••• {activeUser.dni.slice(-4)}</small></div>
        <Separator/>
        <button type="button" role="menuitem" className={navBtn(false)} onClick={()=>navGo("voice")}><Icon name="mic" size={18}/>{t.voiceTitle}</button>
        <button type="button" role="menuitem" className={navBtn(false)} onClick={toggleBiometricLink}><Icon name="fingerprint" size={18}/>{hasBio ? t.fingerprintUnlink : (lang === "en" ? "Link fingerprint" : lang === "qu" ? "Ruk'ana yupita t'inkiy" : "Vincular huella")}</button>
        {bioMsg&&<small className="px-3 pb-1 text-warning-fg" role="alert">{bioMsg}</small>}
        <button type="button" role="menuitem" className={navBtn(false)} onClick={handleLogout}><Icon name="back" size={18}/>{lang === "en" ? "Sign out" : lang === "qu" ? "Lluqsiy" : "Cerrar sesión"}</button>
      </div>}
    </div>}
  </>;
  return <header className="sticky top-0 z-40 border-b border-border bg-card"><div className={cn(container, "max-w-[1280px] flex h-[72px] items-center justify-between gap-4 xl:h-[84px]")}>
    <button type="button" className="flex min-h-11 shrink-0 items-center gap-3 text-left whitespace-nowrap" onClick={()=>navGo("home")}><img className="size-11 object-contain xl:size-[52px]" src={logo} alt="Hospital Santa Teresita"/><span className="flex flex-col leading-tight"><b className="font-heading text-[0.95rem] text-brand-dark xl:text-lg">Hospital Santa Teresita</b><small className="text-xs text-muted-foreground xl:text-sm">Abancay · Apurímac</small></span></button>
    {/* Escritorio (≥1024 px): enlaces completos */}
    <nav aria-label="Principal" className="hidden items-center gap-1.5 xl:flex">{navItems(false)}</nav>
    {/* Móvil y tableta: menú hamburguesa (Sheet) */}
    <Sheet open={open} onOpenChange={(v)=>{if(v)feedback.tap();setOpen(v);if(!v)setProfileOpen(false)}}>
      <SheetTrigger asChild><UIButton variant="secondary" size="icon" className="xl:hidden" aria-label="Menú"><IMenu aria-hidden="true"/></UIButton></SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle className="mb-2 font-heading text-lg font-bold text-brand-dark">Menú</SheetTitle>
        <nav aria-label="Principal móvil" className="flex flex-col gap-2">{navItems(true)}</nav>
      </SheetContent>
    </Sheet>
  </div></header>;
}








function Shell({ children, lang, setLang, go, active }: { children:ReactNode; lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  const t = copy[lang];
  const { settings, activeScreen, readCurrentScreen, feedback } = useAccess();
  const showFab = activeScreen !== "voice" && (settings.commands || settings.read);
  return <div className="flex min-h-screen flex-col"><AppHeader {...{lang,setLang,go,active}}/><main className="flex-1 pt-8 pb-12 md:pt-12">{children}</main>{showFab&&<div className="fixed right-4 bottom-4 z-30 flex flex-col gap-2 sm:flex-row" role="region" aria-label={t.access}>{settings.read&&<UIButton type="button" variant="secondary" size="sm" className="shadow-raised" onClick={()=>{feedback.tap();readCurrentScreen()}} aria-label={t.voiceReadScreen}><Icon name="volume" size={20}/><span className="hidden sm:inline">{t.voiceReadScreen}</span></UIButton>}{settings.commands&&<UIButton type="button" size="sm" className="shadow-raised" onClick={()=>{feedback.tap();go("voice")}} aria-label={t.voice}><Icon name="mic" size={20}/><span className="hidden sm:inline">{t.voice}</span></UIButton>}</div>}<footer className="bg-brand-dark text-white"><div className={cn(container, "grid gap-6 py-10 md:grid-cols-3")}><div className="flex flex-col gap-1"><b>Hospital Santa Teresita</b><span className="text-[#d6e8de]">Av. Enrique Pelach s/n, Abancay, Apurímac</span></div><div className="flex flex-col gap-1"><b>Central de citas</b><span className="text-[#d6e8de]">(083) 32 1108 · Lun. a sáb.</span></div><div className="flex flex-col gap-1"><b>Emergencias</b><span className="text-[#d6e8de]">Atención las 24 horas</span></div></div></footer></div>;
}

function Home({ lang,setLang,go }: any) {
  const t=copy[lang as Language];
  return <Shell {...{lang,setLang,go}} active="home">
    <section className={cn(container, "grid items-center gap-8 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16")}>
      <div className="flex flex-col gap-4 lg:col-span-6">
        <Eyebrow>{t.heroEyebrow}</Eyebrow>
        <h1 className="font-heading text-[2.5rem] leading-[3rem] font-extrabold tracking-tight text-brand-dark md:text-[3.5rem] md:leading-[4rem] xl:text-[4rem] xl:leading-[4.5rem]">{t.heroTitle}</h1>
        <p className="max-w-xl text-lg leading-7 text-muted-foreground">{t.heroText}</p>
        <div className="flex flex-col gap-2 font-bold text-brand-dark sm:flex-row sm:gap-6"><span className="flex items-center gap-2"><Icon name="shield" className="text-brand"/>Atención segura</span><span className="flex items-center gap-2"><Icon name="clock" className="text-brand"/>Reserva disponible las 24 horas</span></div>
      </div>
      <div className="relative lg:col-span-6"><img className="h-[320px] w-full rounded-[24px_24px_64px_24px] object-cover shadow-raised md:h-[420px] lg:h-[480px]" src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85" alt="Profesional de salud atendiendo a una paciente"/><span className="absolute bottom-5 left-5 flex items-center gap-2 rounded-lg bg-card px-4 py-3 text-sm text-brand-dark shadow-raised"><Icon name="shield" size={18}/><b>Atención segura</b> · Abancay</span></div>
    </section>
    <section className={cn(container, "flex flex-col gap-6")}>
      <header className="flex flex-col gap-2"><Eyebrow>Hospital Santa Teresita</Eyebrow><h2 className="font-heading text-2xl leading-8 font-bold text-brand-dark md:text-4xl md:leading-[3rem]">{lang === "en" ? "Our medical specialties" : lang === "qu" ? "Hampikuy especialidadkuna" : "Especialidades médicas del hospital"}</h2><p className="text-lg text-muted-foreground">{lang === "en" ? "Learn about the care available at our hospital." : "Conozca las atenciones disponibles para usted y su familia."}</p></header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{doctors.map((doctor)=><Card key={doctor.id} className="overflow-hidden"><img className="h-44 w-full object-cover" src={doctor.image} alt=""/><CardContent className="flex flex-col gap-2 p-5 md:p-5"><Icon name="shield" className="text-brand"/><small className="text-sm font-bold text-muted-foreground">Especialidad médica</small><h3 className="font-heading text-xl leading-7 font-bold text-brand-dark">{doctor.specialty[lang as Language]}</h3><p className="text-muted-foreground">Atención profesional, cercana y segura.</p></CardContent></Card>)}</div>
    </section>
  </Shell>;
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

  return <Shell {...{lang,setLang,go}}><section className={cn(container, "grid gap-6 lg:grid-cols-12")}>
    <aside className="hidden flex-col justify-center rounded-xl bg-gradient-to-br from-[#075534] to-[#032f20] p-10 text-white lg:col-span-5 lg:flex"><h2 className="font-heading text-[2.5rem] leading-[3rem] font-extrabold">Su salud es<br/>nuestra prioridad</h2><p className="mt-4 text-lg text-[#d6e8de]">Atención médica cercana, segura y accesible para usted y su familia.</p></aside>
    <Card className="lg:col-span-7"><CardContent><form className="mx-auto flex max-w-xl flex-col gap-4" onSubmit={(e)=>{e.preventDefault();auth();}}>
      <div className="flex flex-col gap-2"><Eyebrow>{t.login}</Eyebrow><h1 className={h1Class}>{t.loginTitle}</h1><p className="text-lg text-muted-foreground">Ingrese sus datos para gestionar sus atenciones.</p></div>
      {status&&<StatusAlert warning={statusWarning}>{status}</StatusAlert>}
      <div className="flex flex-col gap-2"><Label htmlFor="login-dni">{t.dni}</Label><div className="relative"><Icon name="user" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"/><Input id="login-dni" className="pl-11" inputMode="numeric" maxLength={8} value={dni} onChange={e=>setDni(e.target.value.replace(/\D/g,""))} placeholder="Ingrese sus 8 dígitos"/></div></div>
      <div className="flex flex-col gap-2"><Label htmlFor="login-pass">{t.password}</Label><div className="relative"><Icon name="lock" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"/><Input id="login-pass" className="pl-11" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Mínimo 8 caracteres"/></div></div>
      <div className="flex flex-wrap items-center justify-between gap-3"><Label className="min-h-11 font-semibold"><Checkbox checked={remember} onCheckedChange={v=>setRemember(v===true)}/>{t.remember}</Label><UIButton type="button" variant="link">{t.recover}</UIButton></div>
      <Button type="submit" icon="arrow" block>{t.login}</Button>
      <Button secondary block icon="fingerprint" disabled={biometricBusy} onClick={handleBiometricLogin}>{biometricBusy?t.fingerprintChecking:t.fingerprint}</Button>
      {linkedCred&&<div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-brand-soft p-3 text-sm text-brand-dark"><small className="flex items-center gap-2 font-semibold"><Icon name="check" size={16}/>{t.fingerprintLinked} · DNI •••• {linkedCred.dni.slice(-4)}</small><UIButton type="button" variant="link" className="text-sm" onClick={resetLinkedFingerprint}>{t.fingerprintUnlink}</UIButton></div>}
      <p className="text-center">{t.noAccount} <UIButton type="button" variant="link" onClick={()=>go("register")}>{t.create}</UIButton></p>
    </form></CardContent></Card>
  </section>
  <Dialog open={Boolean(fallbackReason)} onOpenChange={(v)=>{if(!v){setFallbackReason(null);setScanningFallback(false)}}}><DialogContent closeLabel={t.back}>
    <Icon name="fingerprint" size={44} className="mx-auto text-brand"/><DialogTitle>{t.fingerprintFallbackTitle}</DialogTitle><DialogDescription>{fallbackReason==="insecure_context"?t.fingerprintFallbackInsecure:t.fingerprintFallbackUnsupported}</DialogDescription>
    <button type="button" className={cn("mx-auto grid size-32 place-items-center rounded-full border-2 border-brand bg-brand-soft font-bold text-brand-dark", scanningFallback && "animate-pulse")} onClick={runFallbackScan} disabled={scanningFallback}><span className="flex flex-col items-center gap-1 px-2 text-sm"><Icon name="fingerprint" size={38}/>{scanningFallback?t.fingerprintScanning:t.fingerprintScanAction}</span></button>
    <Button secondary block onClick={()=>{setFallbackReason(null);setScanningFallback(false)}}>{t.back}</Button>
  </DialogContent></Dialog></Shell>;
}

function Register({ lang,setLang,go }: any){const t=copy[lang as Language];return <Shell {...{lang,setLang,go}}><section className="a-simple-card"><span className="a-eyebrow">{t.register}</span><h1>{t.create}</h1><p>Complete sus datos. La futura validación con RENIEC requerirá autorización y no está conectada en este prototipo.</p><div className="a-field-grid"><Field label={t.dni} placeholder="8 dígitos"/><Field label={t.names} placeholder="María Elena"/><Field label={t.surnames} placeholder="Quispe Huamán"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.password} placeholder="Mínimo 8 caracteres" type="password"/></div><div className="a-end"><Button onClick={()=>go("login")} icon="arrow">{t.create}</Button></div></section></Shell>}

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

  return <Shell {...{lang,setLang,go}}><section className={container}><Card className="mx-auto max-w-4xl"><CardContent className="flex flex-col gap-6">
    <div><Button secondary icon="back" onClick={()=>go("home")}>{t.back}</Button></div>
    <div className="flex flex-col gap-2"><Eyebrow>{t.register}</Eyebrow><h1 className={h1Class}>{t.create}</h1><p className="text-lg text-muted-foreground">Complete sus datos. La futura validación con RENIEC requerirá autorización y no está conectada en este prototipo.</p></div>
    {error&&<StatusAlert warning>{error}</StatusAlert>}
    <div className="grid gap-4 md:grid-cols-2"><Field label={t.dni} placeholder="8 dígitos" value={dni} maxLength={8} inputMode="numeric" onChange={v=>setDni(v.replace(/\D/g,""))}/><Field label={t.names} placeholder="María Elena" value={names} onChange={setNames}/><Field label={t.surnames} placeholder="Quispe Huamán" value={surnames} onChange={setSurnames}/><Field label={t.phone} placeholder="987 654 321" value={phone} onChange={setPhone}/><Field label={t.password} placeholder="Mínimo 8 caracteres" type="password" value={password} onChange={setPassword}/></div>
    <div className="flex justify-end"><Button onClick={submit} icon="arrow" className="w-full sm:w-auto">{t.create}</Button></div>
  </CardContent></Card></section></Shell>;
}

function Field({label,placeholder,type="text",value,onChange,maxLength,inputMode}:{label:string;placeholder:string;type?:string;value?:string;onChange?:(v:string)=>void;maxLength?:number;inputMode?:"text"|"numeric"|"tel"|"email"}){const id=useId();return <div className="flex flex-col gap-2"><Label htmlFor={id}>{label}</Label><Input id={id} type={type} placeholder={placeholder} value={value} maxLength={maxLength} inputMode={inputMode} onChange={onChange?e=>onChange(e.target.value):undefined}/></div>}

function Stepper({step,lang}:{step:number;lang:Language}){const t=copy[lang];const labels=[t.specialties,t.schedule,t.data,t.payment,t.confirmed];return <ol className={cn(container, "mb-8 flex items-start justify-between")} aria-label={`Paso ${step} de 5`}>{labels.map((l,i)=>{const done=i+1<=step;return <li key={l} aria-current={i+1===step?"step":undefined} className="relative flex flex-1 flex-col items-center gap-2 text-center text-sm font-bold">{i>0&&<span aria-hidden="true" className={cn("absolute top-5 right-1/2 h-0.5 w-full -translate-y-1/2", done?"bg-brand":"bg-border")}/>}<span className={cn("relative z-10 grid size-10 place-items-center rounded-full border-2", done?"border-brand bg-brand text-white":"border-input bg-card text-muted-foreground")}>{i+1<step?<Icon name="check" size={16}/>:i+1}</span><b className={cn("hidden md:block", done?"text-brand-dark":"text-muted-foreground")}>{l}</b></li>})}</ol>}

function Specialty({lang,setLang,go,doctorId,setDoctorId}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [filter,setFilter]=useState("all");const [query,setQuery]=useState("");const [symptoms,setSymptoms]=useState("");const [sug,setSug]=useState<Sugerencia|null>(null);const [sugBusy,setSugBusy]=useState(false);const [sugErr,setSugErr]=useState("");const suggest=async()=>{setSugBusy(true);setSugErr("");setSug(null);try{const r=await sugerirEspecialidad(symptoms,doctors.map(d=>d.specialty[lang as Language]),lang as Language);setSug(r);setFilter(r.especialidad);feedback.success(r.motivo)}catch(e){setSugErr((e as Error).message);feedback.error()}finally{setSugBusy(false)}};const filtered=doctors.filter(d=>(filter==="all"||d.specialty[lang as Language]===filter)&&(d.name+" "+d.specialty[lang as Language]).toLowerCase().includes(query.toLowerCase()));const pick=(d:typeof doctors[number])=>{setDoctorId(d.id);feedback.tap(`${t.selectedDoctor}: ${d.name}, ${d.specialty[lang as Language]}`)};return <Shell {...{lang,setLang,go}}><Stepper step={1} lang={lang}/><PageHead eyebrow={lang==="en"?"New appointment":"Registrar nueva cita"} title={t.specialties} text={t.specialtyHelp}/><section className={container}><Card><CardContent className="flex flex-col gap-6"><div className="flex flex-col gap-3 rounded-xl border border-border bg-brand-soft/50 p-4"><Label htmlFor="sp-sym"><Icon name="ai" className="text-brand"/>¿No sabe qué especialidad elegir? Cuéntenos qué siente</Label><div className="flex flex-col gap-2 sm:flex-row"><Input id="sp-sym" value={symptoms} maxLength={500} onChange={e=>setSymptoms(e.target.value)} placeholder="Ej.: dolor de oído y fiebre en mi hijo de 4 años"/><Button secondary disabled={sugBusy||symptoms.trim().length<5} icon="ai" onClick={suggest}>{sugBusy?"Analizando…":"Sugerir con IA"}</Button></div>{sugErr&&<StatusAlert warning role="alert">{sugErr}</StatusAlert>}{sug&&<Alert variant={sug.urgencia==="emergencia"?"destructive":"success"} aria-live="polite"><Icon name={sug.urgencia==="emergencia"?"warning":"ai"}/><div><b>{sug.urgencia==="emergencia"?"Acuda a Emergencias ahora (24 horas). ":""}Sugerencia: {sug.especialidad}</b><p>{sug.motivo}</p><small className="text-muted-foreground">{sug.aviso}</small></div></Alert>}</div><div className="grid gap-4 md:grid-cols-[1fr_280px]"><div className="relative"><Label className="sr-only" htmlFor="sp-search">{t.search}</Label><Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"/><Input id="sp-search" className="pl-11" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div><div><Label className="sr-only" htmlFor="sp-filter">{t.all}</Label><NativeSelect id="sp-filter" value={filter} onChange={e=>{feedback.tap();setFilter(e.target.value)}}><option value="all">{t.all}</option>{doctors.map(d=><option key={d.id}>{d.specialty[lang as Language]}</option>)}</NativeSelect></div></div><div className="grid gap-4 md:grid-cols-2">{filtered.map(d=><article key={d.id} className={cn("flex flex-col gap-4 rounded-xl border-2 bg-card p-4 sm:flex-row", doctorId===d.id?"border-brand bg-brand-soft/50":"border-border")}><img className="h-52 w-full rounded-lg object-cover sm:h-auto sm:w-32" src={d.image} alt={d.name}/><div className="flex flex-1 flex-col items-start gap-1"><span className="text-sm font-extrabold text-brand">{d.specialty[lang as Language]}</span><h2 className="font-heading text-xl leading-7 font-bold">{d.name}</h2><p className="flex items-center gap-2 text-muted-foreground"><Icon name="calendar" size={18}/>{t.available}</p><strong className="my-1 text-lg text-primary-hover">{t.price}: S/ 120.00</strong><Button block className="mt-auto" secondary={doctorId!==d.id} icon={doctorId===d.id?"check":"arrow"} onClick={()=>pick(d)}>{doctorId===d.id?t.selectedDoctor:t.selectDoctor}</Button></div></article>)}</div><NavBar><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button><Button disabled={!doctorId} icon="arrow" onClick={()=>{feedback.tap();go("schedule")}}>{t.continue}</Button></NavBar></CardContent></Card></section></Shell>}

function Schedule({lang,setLang,go,date,setDate,time,setTime}:any){const t=copy[lang as Language];const {feedback}=useAccess();const available=[4,5,8,10,11,12,15,17,18,19,22,24,25,26];const times=["08:00 a. m.","09:00 a. m.","10:30 a. m.","11:30 a. m.","03:00 p. m.","04:30 p. m."];return <Shell {...{lang,setLang,go}}><Stepper step={2} lang={lang}/><PageHead eyebrow="Paso 2 de 5" title={t.schedule} text={t.scheduleHelp}/><section className={container}><Card><CardContent className="p-4 md:p-8"><div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-0"><div className="lg:pr-8"><div className="mb-4 flex items-center justify-between"><UIButton type="button" variant="secondary" size="icon" aria-label="Mes anterior"><Icon name="back"/></UIButton><h2 className="font-heading text-xl font-bold">Agosto 2025</h2><UIButton type="button" variant="secondary" size="icon" aria-label="Mes siguiente"><Icon name="arrow"/></UIButton></div><div className="grid grid-cols-7 gap-0.5 text-center sm:gap-2">{["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(w=><b key={w} className="py-1 text-sm text-muted-foreground">{w}</b>)}{[null,null,null,...Array.from({length:31},(_,i)=>i+1)].map((d,i)=>d?<button type="button" key={i} disabled={!available.includes(d)} aria-pressed={date===d} className={cn("h-11 w-full min-w-0 rounded-lg border-2 text-base font-bold", date===d?"border-primary bg-primary text-primary-foreground":available.includes(d)?"border-success-border bg-success-bg text-brand-dark hover:border-brand":"border-transparent text-[#6b7a73] line-through")} onClick={()=>{setDate(d);feedback.tap(`${d} de agosto`)}}>{d}</button>:<i key={i}/>)}</div><div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground"><span className="flex items-center gap-2"><i className="size-4 rounded border-2 border-border"/>{t.today}</span><span className="flex items-center gap-2"><i className="size-4 rounded border-2 border-success-border bg-success-bg"/>{t.available.split(" ")[0]}</span><span className="flex items-center gap-2"><i className="size-4 rounded bg-primary"/>{t.selected}</span></div></div><div className="flex flex-col gap-2 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"><h2 className="font-heading text-xl font-bold">{t.times}</h2><p className="mb-2 text-muted-foreground">{date?`${date} de agosto de 2025`:t.scheduleHelp}</p>{times.map((v,i)=><button type="button" key={v} disabled={!date||i===4} aria-pressed={time===v} className={cn("flex min-h-12 items-center gap-2 rounded-lg border-2 px-4 text-left font-bold", time===v?"border-brand bg-brand-soft text-brand-dark":"border-border bg-card hover:border-brand disabled:bg-muted disabled:text-muted-foreground")} onClick={()=>{setTime(v);feedback.tap(v)}}>{i===4&&<Icon name="lock" size={18}/>}<span>{v}{i===4&&<small className="ml-2 font-normal">{t.unavailable}</small>}</span></button>)}{date&&time&&<Alert variant="success" className="mt-2"><Icon name="check"/><span><b className="block">{t.selection}</b>{date} de agosto · {time}</span></Alert>}</div></div><NavBar><Button secondary icon="back" onClick={()=>{feedback.tap();go("specialty")}}>{t.back}</Button><Button disabled={!date||!time} icon="arrow" onClick={()=>{feedback.tap();go("patient")}}>{t.continue}</Button></NavBar></CardContent></Card></section></Shell>}

function Patient({lang,setLang,go}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [relative,setRelative]=useState(false);return <Shell {...{lang,setLang,go}}><Stepper step={3} lang={lang}/><PageHead eyebrow="Paso 3 de 5" title={t.data} text={t.patientInfo}/><section className={container}><Card><CardContent className="flex flex-col gap-6"><Label className="min-h-12 rounded-lg border border-border bg-brand-soft/60 p-3"><Checkbox checked={relative} onCheckedChange={v=>{setRelative(v===true);feedback.tap()}}/><Icon name="user" className="text-brand"/><b>{t.relative}</b></Label><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><Field label={t.dni} placeholder="72845163"/><Field label={t.names} placeholder="María Elena"/><Field label={t.surnames} placeholder="Quispe Huamán"/><Field label={t.birth} placeholder="18/05/1987"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.email} placeholder="maria@correo.pe"/></div>{relative&&<div className="flex flex-col gap-4 border-t border-border pt-6"><h2 className="font-heading text-xl font-bold">Datos del familiar responsable</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><Field label={t.relativeName} placeholder="Rosa Quispe"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.relationship} placeholder="Hermana"/></div></div>}<NavBar><Button secondary icon="back" onClick={()=>{feedback.tap();go("schedule")}}>{t.back}</Button><Button icon="arrow" onClick={()=>{feedback.tap();go("payment")}}>{t.continue}</Button></NavBar></CardContent></Card></section></Shell>}

function Payment({lang,setLang,go,method,setMethod}:any){const t=copy[lang as Language];const {feedback}=useAccess();const methods=[{id:"yape",icon:"qr" as IconName,title:t.yape,text:t.qrHelp},{id:"plin",icon:"phone" as IconName,title:t.plin,text:t.qrHelp},{id:"cash",icon:"cash" as IconName,title:t.cash,text:t.cashHelp}];return <Shell {...{lang,setLang,go}}><Stepper step={4} lang={lang}/><PageHead eyebrow="Paso 4 de 5" title={t.payment} text="S/ 120.00 · Consulta médica"/><section className={cn(container, "grid gap-4 lg:grid-cols-12")}><Card className="lg:col-span-8"><CardContent className="flex flex-col gap-3" ><div role="radiogroup" aria-label={t.payment} className="flex flex-col gap-3">{methods.map(m=><button type="button" role="radio" aria-checked={method===m.id} key={m.id} className={cn("flex min-h-[84px] items-center gap-4 rounded-xl border-2 p-3 text-left sm:px-4", method===m.id?"border-brand bg-brand-soft/60":"border-border bg-card hover:border-brand")} onClick={()=>{setMethod(m.id);feedback.tap(m.title)}}><span className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-brand">{method===m.id&&<i className="size-3 rounded-full bg-brand"/>}</span><span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name={m.icon}/></span><span className="flex flex-1 flex-col"><b className="text-lg">{m.title}</b><small className="text-base text-muted-foreground">{m.text}</small></span>{m.id!=="cash"&&<Icon name="qr" size={32} className="hidden text-brand sm:block"/>}</button>)}</div><Alert variant="success" className="mt-2"><Icon name="shield"/><span className="flex flex-col"><b>Pago seguro</b><small>No almacenamos sus claves financieras.</small></span></Alert></CardContent></Card><aside className="flex h-max flex-col gap-4 rounded-xl bg-brand-dark p-6 text-white lg:col-span-4"><span className="font-heading text-xl font-extrabold">Resumen</span><div className="flex justify-between"><small className="text-base">Consulta médica</small><b>S/ 120.00</b></div><Separator className="border-[#547263]"/><div className="flex justify-between text-lg"><strong>Total</strong><strong>S/ 120.00</strong></div><Button block disabled={!method} icon="lock" onClick={()=>{feedback.success();go("confirmed")}}>{t.payNow}</Button></aside><div className="lg:col-span-12"><Button secondary icon="back" onClick={()=>{feedback.tap();go("patient")}}>{t.back}</Button></div></section></Shell>}

function Confirmed({lang,setLang,go,doctor,method}:any){const t=copy[lang as Language];const {feedback}=useAccess();const activeUser=getActiveUser();useEffect(()=>{feedback.success(t.confirmedText)},[]);const rows=[[t.names,activeUser.name],[t.dni,activeUser.dni],[lang==="en"?"Specialty":"Especialidad",doctor.specialty[lang]],[lang==="en"?"Doctor":"Médico",doctor.name],[lang==="en"?"Date":"Fecha","12 de agosto de 2025"],[lang==="en"?"Time":"Hora","10:30 a. m."],[t.price,"S/ 120.00"],[t.payment,(method||"yape").toUpperCase()],["Código de reserva","ST-250812-0842"]];const download=()=>{feedback.tap();const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["HOSPITAL SANTA TERESITA\n"+rows.map(r=>r.join(": ")).join("\n")],{type:"application/pdf"}));a.download="constancia-ST-250812-0842.pdf";a.click()};return <Shell {...{lang,setLang,go}}><Stepper step={5} lang={lang}/><section className={container}><Card className="mx-auto max-w-4xl"><CardContent className="flex flex-col items-center gap-4 text-center"><div className="grid size-20 place-items-center rounded-full bg-brand text-white"><Icon name="check" size={42}/></div><Eyebrow>Reserva completada</Eyebrow><h1 className={h1Class}>{t.confirmed}</h1><p className="text-lg text-muted-foreground">{t.confirmedText}</p><div className="grid w-full gap-px overflow-hidden rounded-xl border border-border bg-border text-left sm:grid-cols-2 lg:grid-cols-3">{rows.map(([l,v])=><div key={l} className="flex flex-col gap-1 bg-card p-4"><small className="text-muted-foreground">{l}</small><b>{v}</b></div>)}</div><StatusAlert className="w-full text-left"><span className="flex items-center gap-2"><Icon name="phone"/>{t.receive}</span></StatusAlert><div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center"><Button secondary icon="download" onClick={download}>{t.download}</Button><Button icon="whatsapp" onClick={()=>{feedback.tap();window.open(`https://wa.me/?text=${encodeURIComponent("Cita Hospital Santa Teresita · ST-250812-0842")}`,"_blank")}}>{t.share}</Button><Button secondary icon="calendar" onClick={()=>{feedback.tap();go("appointments")}}>{t.appointments}</Button></div></CardContent></Card></section></Shell>}

function Appointments({lang,setLang,go}:any){const t=copy[lang as Language];const {feedback}=useAccess();const [cancel,setCancel]=useState<number|null>(null);const [cancelled,setCancelled]=useState<number[]>([]);return <Shell {...{lang,setLang,go}} active="appointments"><PageHead eyebrow="Área del paciente" title={t.appointments} text="Consulte y gestione sus próximas atenciones."/><section className={cn(container, "flex flex-col gap-4")}>{doctors.slice(0,2).map((d,i)=><Card key={d.id} className={cn(cancelled.includes(i)&&"opacity-60")}><CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center md:p-6"><div className="flex h-24 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-soft text-brand-dark"><b className="font-heading text-3xl leading-8">{i?28:12}</b><span className="font-bold">AGO</span><small>2025</small></div><img className="hidden size-24 rounded-lg object-cover md:block" src={d.image} alt={d.name}/><div className="flex flex-1 flex-col items-start gap-1"><Badge variant={cancelled.includes(i)?"muted":"default"}>{cancelled.includes(i)?"Cancelada":"Confirmada"}</Badge><h2 className="font-heading text-xl font-bold">{d.specialty[lang as Language]}</h2><p>{d.name}</p><small className="flex items-center gap-2 text-muted-foreground"><Icon name="clock" size={18}/>{i?"04:30 p. m.":"10:30 a. m."} · Código ST-2508-{i?"1560":"0842"}</small></div>{!cancelled.includes(i)&&<div className="flex w-full flex-col gap-2 sm:w-auto"><Button secondary block onClick={()=>{feedback.tap();go("schedule")}}>Reprogramar</Button><UIButton variant="ghost" className="text-destructive" onClick={()=>{feedback.tap();setCancel(i)}}>Cancelar cita</UIButton></div>}</CardContent></Card>)}</section><Dialog open={cancel!==null} onOpenChange={(v)=>{if(!v)setCancel(null)}}><DialogContent closeLabel="Volver"><Icon name="warning" size={36} className="mx-auto text-primary"/><DialogTitle>¿Desea cancelar esta cita?</DialogTitle><DialogDescription>El horario quedará disponible para otro paciente. Esta acción requiere su confirmación.</DialogDescription><div className="flex flex-col gap-2"><Button secondary block onClick={()=>{feedback.tap();setCancel(null)}}>Volver</Button><UIButton variant="destructive" onClick={()=>{if(cancel!==null)setCancelled([...cancelled,cancel]);setCancel(null);feedback.success(lang==="en"?"Appointment cancelled.":"Cita cancelada correctamente.")}}>Sí, cancelar cita</UIButton></div></DialogContent></Dialog></Shell>}

const voiceCommands=["Consultar mi próxima cita","Revisar mis datos personales","Reservar una cita","Regresar al inicio","Consultar mis citas médicas","Leer mis documentos médicos"];
function Voice({lang,setLang,go}:any){const t=copy[lang as Language];const [listening,setListening]=useState(false);const [message,setMessage]=useState(t.voiceHelp);const run=(command?:string)=>{setListening(true);setMessage(t.listening);setTimeout(()=>{setListening(false);if(command){setMessage(`${t.recognized}: “${command}”`);navigator.vibrate?.(200);speak(t.recognized,lang);}else{setMessage(t.notRecognized);navigator.vibrate?.([200,150,200]);speak(t.notRecognized,lang)}},900)};return <Shell {...{lang,setLang,go}}><section className="a-voice"><span className="a-eyebrow">{t.voice}</span><h1>{t.voiceTitle}</h1><p>{t.voiceHelp}</p><button className={listening?"a-mic listening":"a-mic"} onClick={()=>run()} aria-label={t.voice}><Icon name="mic" size={48}/></button><div className="a-wave"><i/><i/><i/><i/><i/></div><div className="a-status" role="status">{message}</div><div className="a-command-list">{voiceCommands.map(c=><button onClick={()=>run(c)} key={c}><Icon name="volume"/>{c}<Icon name="arrow"/></button>)}</div><Button secondary icon="refresh" onClick={()=>run()}>{t.repeat}</Button></section></Shell>}

function Documents({lang,setLang,go}:any){const t=copy[lang as Language];const [state,setState]=useState<"capture"|"processing"|"read">("capture");const text="Receta médica. Paciente: María Elena Quispe. Indicaciones: tomar el medicamento después de los alimentos durante cinco días. Control médico en una semana.";const capture=()=>{setState("processing");navigator.vibrate?.(200);setTimeout(()=>setState("read"),1200)};return <Shell {...{lang,setLang,go}}><header className="a-page-head"><span>OCR · Prototipo asistido</span><h1>{t.docs}</h1><p>Escanee recetas u órdenes. El reconocimiento real requiere permiso de cámara y un servicio OCR seguro.</p></header>{state==="capture"&&<section className="a-doc-camera"><div className="a-doc-frame"><span></span><div><Icon name="document" size={55}/><p>Coloque el documento dentro del marco</p></div></div><div className="a-tactile-guide"><i/><i/><i/><span>Guía táctil de referencia</span></div><Button icon="camera" onClick={capture}>{t.capture}</Button></section>}{state==="processing"&&<section className="a-processing"><div className="a-spinner"><Icon name="search" size={42}/></div><h2>{t.processing}</h2><p>Reconocimiento de texto OCR en proceso…</p></section>}{state==="read"&&<section className="a-doc-read"><div className="a-status"><Icon name="check"/>Documento capturado correctamente</div><h2>Texto reconocido</h2><p>{text}</p><div className="a-status warning"><Icon name="warning"/>Revise nombres y dosis: una parte del documento podría no haberse reconocido correctamente.</div><div className="a-confirm-actions"><Button icon="volume" onClick={()=>speak(text,lang)}>{t.listen}</Button><Button secondary icon="pause" onClick={()=>window.speechSynthesis?.pause()}>{t.pause}</Button><Button secondary icon="play" onClick={()=>window.speechSynthesis?.resume()}>{t.resume}</Button><Button secondary icon="refresh" onClick={()=>speak(text,lang)}>{t.repeatRead}</Button></div></section>}</Shell>}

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

  return <Shell {...{lang,setLang,go}} active="voice"><div className={cn(container, "pb-4")}><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button></div><section className={container}><Card className="mx-auto max-w-3xl"><CardContent className="flex flex-col items-center gap-4 text-center"><Eyebrow>{t.voice}</Eyebrow><h1 className={h1Class}>{t.voiceTitle}</h1><p className="text-lg text-muted-foreground">{t.voiceHelp}</p>{!settings.commands?<StatusAlert warning className="w-full text-left"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><span>{t.voiceDisabled}</span><Button secondary onClick={()=>{updateSettings({...settings,commands:true});feedback.success()}}>{t.voiceEnable}</Button></div></StatusAlert>:<>
    <button type="button" onClick={toggleMic} aria-label={t.voice} aria-pressed={listening} className={cn("grid size-28 place-items-center rounded-full bg-primary text-primary-foreground shadow-raised", listening && "animate-[mic-pulse_1.2s_ease-out_infinite]")}><Icon name="mic" size={48}/></button>
    <div className="flex h-8 items-center gap-1" aria-hidden="true">{[0,1,2,3,4].map(n=><i key={n} className={cn("h-full w-1.5 rounded-full bg-brand", listening?"animate-[wave_0.9s_ease-in-out_infinite]":"scale-y-[0.3]")} style={{animationDelay:`${n*0.12}s`}}/>)}</div>
    <StatusAlert warning={statusWarning} className="w-full text-left">{message}</StatusAlert>
    <form className="flex w-full flex-col gap-2 sm:flex-row" onSubmit={(e:FormEvent)=>{e.preventDefault();if(typedCommand.trim()){executePhrase(typedCommand.trim());setTypedCommand("")}}}><Input value={typedCommand} onChange={e=>setTypedCommand(e.target.value)} placeholder={t.voiceFallbackPlaceholder} aria-label={t.voiceFallbackPlaceholder}/><Button type="submit" icon="arrow">{t.voiceExecute}</Button></form>
    <div className="grid w-full gap-2 sm:grid-cols-2">{voiceCommands.map(c=><button type="button" key={c} onClick={()=>executePhrase(c)} className="flex min-h-12 items-center gap-2 rounded-lg border border-border bg-card px-3 text-left font-semibold hover:border-brand hover:bg-brand-soft"><Icon name="volume" className="text-brand"/><span className="flex-1">{c}</span><Icon name="arrow" className="text-muted-foreground"/></button>)}</div>
    <Button secondary icon="refresh" onClick={toggleMic}>{t.repeat}</Button></>}</CardContent></Card></section></Shell>;
}

function compressImageForOcr(dataUrl: string, maxSide = 1600): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) { resolve(dataUrl); return; }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function Documents({lang,setLang,go}:any){
  const t=copy[lang as Language];
  const { feedback } = useAccess();
  const [state,setState]=useState<"capture"|"processing"|"read">("capture");
  const [capturedImage,setCapturedImage]=useState<string | null>(null);
  const [text,setText]=useState("");
  const [ocrError,setOcrError]=useState("");
  const [readingState,setReadingState]=useState<"idle"|"playing"|"paused">("idle");
  const [cameraActive,setCameraActive]=useState(false);
  const [aiText,setAiText]=useState("");
  const [aiBusy,setAiBusy]=useState(false);
  const [aiError,setAiError]=useState("");
  const askAi=async()=>{setAiBusy(true);setAiError("");setAiText("");try{const r=await explicarReceta(text,lang as Language);setAiText(r.respuesta+"\n\n"+r.aviso);feedback.success()}catch(e){setAiError((e as Error).message);feedback.error()}finally{setAiBusy(false)}};
  const videoRef=useRef<HTMLVideoElement | null>(null);
  const streamRef=useRef<MediaStream | null>(null);
  const fileInputRef=useRef<HTMLInputElement | null>(null);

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
      setOcrError("No se pudo acceder a la cámara. Revise los permisos del navegador o cargue una imagen.");
      setCameraActive(false);
    }
  };

  const runOcr=async(imageDataUrl:string)=>{
    setCapturedImage(imageDataUrl);
    setText("");
    setOcrError("");
    setAiText("");
    setAiError("");
    setState("processing");
    feedback.tap();
    try{
      const prepared=await compressImageForOcr(imageDataUrl);
      const result=await leerReceta(prepared,lang as Language);
      const recognized=result.texto.replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim();
      if(!recognized) throw new Error("No se detectó texto. Pruebe con una fotografía más nítida, bien iluminada y enfocada.");
      setText(recognized);
      setState("read");
      feedback.success();
    }catch(error){
      setOcrError(error instanceof Error?error.message:"Ocurrió un error al reconocer la receta.");
      setState("read");
      feedback.error("No se pudo reconocer el texto de la receta.");
    }
  };

  const captureFromVideo=()=>{
    if(videoRef.current && cameraActive && videoRef.current.videoWidth > 0){
      const canvas=document.createElement("canvas");
      canvas.width=videoRef.current.videoWidth;
      canvas.height=videoRef.current.videoHeight;
      const ctx=canvas.getContext("2d");
      if(ctx){
        ctx.drawImage(videoRef.current,0,0);
        stopCamera();
        void runOcr(canvas.toDataURL("image/jpeg",0.95));
        return;
      }
    }
    fileInputRef.current?.click();
  };

  const onFileSelected=(file?:File)=>{
    if(!file)return;
    if(!file.type.startsWith("image/")){
      setOcrError("Seleccione un archivo de imagen válido (JPG, PNG o WEBP).");
      return;
    }
    const reader=new FileReader();
    reader.onload=()=>{
      if(typeof reader.result==="string") void runOcr(reader.result);
      else setOcrError("No se pudo abrir la imagen seleccionada.");
    };
    reader.onerror=()=>setOcrError("No se pudo leer el archivo de imagen.");
    reader.readAsDataURL(file);
  };

  const useSample=()=>{
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="780"><rect width="100%" height="100%" fill="#fff"/><text x="70" y="90" font-family="Arial" font-size="42" font-weight="bold" fill="#111">HOSPITAL SANTA TERESITA</text><text x="70" y="145" font-family="Arial" font-size="30" fill="#111">RECETA MEDICA</text><text x="70" y="225" font-family="Arial" font-size="28" fill="#111">Paciente: Maria Lopez</text><text x="70" y="285" font-family="Arial" font-size="28" fill="#111">Fecha: 10/12/2026</text><text x="70" y="380" font-family="Arial" font-size="30" fill="#111">Indicaciones:</text><text x="70" y="445" font-family="Arial" font-size="27" fill="#111">Paracetamol 500 mg</text><text x="70" y="505" font-family="Arial" font-size="27" fill="#111">Tomar una tableta cada 8 horas.</text><text x="70" y="565" font-family="Arial" font-size="27" fill="#111">Duracion: 3 dias.</text><text x="70" y="690" font-family="Arial" font-size="23" fill="#555">Documento de ejemplo para probar el reconocimiento con Gemini IA.</text></svg>`;
    const image=new Image();
    image.onload=()=>{
      const canvas=document.createElement("canvas");
      canvas.width=image.naturalWidth;
      canvas.height=image.naturalHeight;
      const context=canvas.getContext("2d");
      if(!context){setOcrError("No se pudo preparar la receta de ejemplo.");return;}
      context.drawImage(image,0,0);
      void runOcr(canvas.toDataURL("image/png"));
    };
    image.onerror=()=>setOcrError("No se pudo preparar la receta de ejemplo.");
    image.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  const listenDoc=()=>{
    if(!text.trim())return;
    setReadingState("playing");
    speakText(text,lang,{onEnd:()=>setReadingState("idle")});
  };
  const pauseDoc=()=>{
    if("speechSynthesis" in window){window.speechSynthesis.pause();setReadingState("paused")}
  };
  const resumeDoc=()=>{
    if("speechSynthesis" in window){window.speechSynthesis.resume();setReadingState("playing")}
  };
  const resetScan=()=>{
    stopSpeaking();
    setReadingState("idle");
    setCapturedImage(null);
    setText("");
    setOcrError("");
    setAiText("");
    setAiError("");
    setState("capture");
  };

  return <Shell {...{lang,setLang,go}} active="documents"><div className={cn(container, "pb-4")}><Button secondary icon="back" onClick={()=>{stopCamera();stopSpeaking();feedback.tap();go("home")}}>{t.back}</Button></div><PageHead eyebrow="Gemini IA · Reconocimiento de texto" title={title} text="Escanee su receta con la cámara de su teléfono o cargue una imagen para extraer su texto con Gemini IA."/>
  {state==="capture"&&<section className={container}><Card className="mx-auto max-w-3xl"><CardContent className="flex flex-col gap-4"><div className="relative grid h-[300px] place-items-center overflow-hidden rounded-xl border-2 border-dashed border-brand bg-brand-soft md:h-[380px]">{cameraActive?<video ref={videoRef} playsInline muted className="size-full object-cover"/>:<div className="flex flex-col items-center gap-2 px-4 text-center text-brand-dark"><Icon name="document" size={55}/><p>Coloque la receta dentro del marco</p></div>}</div><p className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><Icon name="info" size={16}/>Guía táctil de referencia: esquinas del marco</p><input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="sr-only" aria-label="Cargar imagen de receta" onChange={e=>onFileSelected(e.target.files?.[0])}/><div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">{!cameraActive&&Boolean(navigator.mediaDevices?.getUserMedia)&&<Button secondary icon="camera" onClick={startLiveCamera}>{lang==="en"?"Open live camera":lang==="qu"?"Camarata kichariy":"Activar cámara en vivo"}</Button>}<Button icon="camera" onClick={captureFromVideo}>{t.capture}</Button><Button secondary icon="document" onClick={useSample}>{t.captureSample}</Button></div>{ocrError&&<StatusAlert warning role="alert">{ocrError}</StatusAlert>}</CardContent></Card></section>}
  {state==="processing"&&<section className={container} aria-live="polite"><Card className="mx-auto max-w-3xl"><CardContent className="flex flex-col items-center gap-3 text-center"><div className="animate-[spin-slow_2s_linear_infinite] text-brand"><Icon name="ai" size={42}/></div><h2 className="font-heading text-2xl font-bold">{t.processing}</h2><p className="text-muted-foreground">{lang==="en"?"Recognizing text with Gemini AI…":lang==="qu"?"Gemini IA nisqawan qillqata riqsichkaniku…":"Reconociendo texto con Gemini IA…"}</p></CardContent></Card></section>}
  {state==="read"&&<section className={container}><Card className="mx-auto max-w-3xl"><CardContent className="flex flex-col gap-4"><StatusAlert warning={Boolean(ocrError)}>{ocrError?"No se pudo completar el reconocimiento":"Texto extraído con Gemini IA"}</StatusAlert>{capturedImage&&<img src={capturedImage} alt="Imagen de la receta procesada" className="max-h-72 w-full rounded-lg border border-border object-contain"/>}<h2 className="font-heading text-xl font-bold">Texto reconocido</h2>{ocrError?<p role="alert">{ocrError}</p>:<><Textarea aria-label="Texto reconocido; puede corregirlo" value={text} onChange={e=>setText(e.target.value)} rows={8}/><StatusAlert warning>Verifique cuidadosamente nombres de medicamentos, concentraciones y dosis con la receta original. La IA puede cometer errores en letra difícil.</StatusAlert><div className="flex flex-col gap-3"><Button secondary icon="ai" disabled={aiBusy||text.trim().length<10} onClick={askAi}>{aiBusy?"Consultando a la IA…":"Explicar mi receta con IA"}</Button>{aiError&&<StatusAlert warning role="alert">{aiError}</StatusAlert>}{aiText&&<Alert variant="success" aria-live="polite"><Icon name="ai"/><div className="whitespace-pre-line">{aiText}</div></Alert>}</div><div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Button icon="volume" onClick={listenDoc} disabled={!text.trim()}>{t.listen}</Button>{readingState==="playing"&&<Button secondary icon="pause" onClick={pauseDoc}>{t.pause}</Button>}{readingState==="paused"&&<Button secondary icon="play" onClick={resumeDoc}>{t.resume}</Button>}<Button secondary icon="refresh" onClick={listenDoc}>{t.repeatRead}</Button></div></>}<div><Button secondary icon="camera" onClick={resetScan}>{lang==="en"?"Scan another":lang==="qu"?"Wakmanta fotochay":"Escanear otra"}</Button></div></CardContent></Card></section>}</Shell>;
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
  return <Shell {...{lang,setLang,go}} active="accessibility"><div className={cn(container, "pb-4")}><Button secondary icon="back" onClick={()=>{feedback.tap();go("home")}}>{t.back}</Button></div><PageHead eyebrow={t.access} title={t.settings} text="Personalice la experiencia según sus necesidades."/><section className={container}><Card className="mx-auto max-w-3xl"><CardContent className="flex flex-col gap-3">{options.map(([key,icon,title,desc])=>{const sid=`set-${key}`;return <div key={key} className="flex min-h-20 items-center gap-4 rounded-xl border border-border p-3"><span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-dark"><Icon name={icon}/></span><Label htmlFor={sid} className="flex flex-1 flex-col items-start gap-0.5 font-normal"><b className="text-[1.0625rem]">{title}</b><small className="text-[0.9375rem] text-muted-foreground">{desc}</small></Label><Switch id={sid} checked={Boolean(settings[key])} onCheckedChange={v=>toggle(key,v,title)}/></div>})}<div className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-center"><Label htmlFor="set-size" className="min-w-48"><Icon name="settings" size={22}/>{t.textSize}</Label><input id="set-size" type="range" min="0" max="2" className="h-11 flex-1 accent-[#076b3b]" value={settings.size} onChange={e=>{const next={...settings,size:Number(e.target.value)};updateSettings(next);playTone("tap",settings.sounds);triggerHaptic(35,settings.haptics);setSaved(false)}}/><output className="font-extrabold" aria-live="polite">{["100%","115%","130%"][settings.size]}</output></div>{saved&&<Alert variant="success" aria-live="polite"><Icon name="check"/>{savedText}</Alert>}<Button block icon="check" onClick={save}>{saved?(lang==="en"?"Preferences saved":lang==="qu"?"Waqaychasqa":"Preferencias guardadas"):t.save}</Button></CardContent></Card></section></Shell>;
}

export default function AccessibleApp(){
  const [lang,setLangState]=useState<Language>(()=>(localStorage.getItem("hst-language") as Language)||"es");
  const [screen,setScreen]=useState<Screen>("home"); const [doctorId,setDoctorId]=useState(1); const [date,setDate]=useState<number|null>(12); const [time,setTime]=useState("10:30 a. m."); const [method,setMethod]=useState("");
  const [settings,setSettings]=useState<any>(()=>{try{return JSON.parse(localStorage.getItem("hst-access")||"")}catch{return {}}});
  const normalized={voice:true,read:false,commands:true,sounds:true,haptics:true,contrast:false,size:0,...settings};
  const setLang=(l:Language)=>{setLangState(l);localStorage.setItem("hst-language",l)};
  useEffect(()=>{document.documentElement.classList.toggle("high-contrast",!!normalized.contrast);document.documentElement.dataset.textSize=String(normalized.size)},[normalized.contrast,normalized.size]);
  const go=(s:Screen)=>{setScreen(s);window.scrollTo({top:0,behavior:"smooth"})}; const props={lang,setLang,go}; const doctor=useMemo(()=>doctors.find(d=>d.id===doctorId)||doctors[0],[doctorId]);
  if(screen==="login")return <Login {...props}/>; if(screen==="register")return <Register {...props}/>; if(screen==="specialty")return <Specialty {...props} {...{doctorId,setDoctorId}}/>; if(screen==="schedule")return <Schedule {...props} {...{date,setDate,time,setTime}}/>; if(screen==="patient")return <Patient {...props}/>; if(screen==="payment")return <Payment {...props} {...{method,setMethod}}/>; if(screen==="confirmed")return <Confirmed {...props} {...{doctor,method}}/>; if(screen==="appointments")return <Appointments {...props}/>; if(screen==="voice")return <Voice {...props}/>; if(screen==="documents")return <Documents {...props}/>; if(screen==="accessibility")return <Accessibility {...props} settings={normalized} setSettings={setSettings}/>;
  return <Home {...props}/>;
}
