import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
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

function Button({ children, icon, secondary, disabled, onClick, type="button" }: { children:ReactNode; icon?:IconName; secondary?:boolean; disabled?:boolean; onClick?:()=>void; type?:"button"|"submit" }) {
  return <button type={type} className={`a-btn ${secondary ? "secondary" : ""}`} disabled={disabled} onClick={onClick}>{icon && <Icon name={icon}/>}<span>{children}</span></button>;
}

function AppHeader({ lang, setLang, go, active }: { lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  const t = copy[lang];
  const [open,setOpen]=useState(false);
  return <header className="a-header"><button className="a-brand" onClick={()=>go("home")}><img src={logo} alt="Hospital Santa Teresita"/><span><b>Hospital Santa Teresita</b><small>Abancay · Apurímac</small></span></button><button className="a-menu" onClick={()=>setOpen(!open)} aria-label="Menú"><Icon name={open?"x":"menu"}/></button><nav className={open?"open":""}>
    <button className={active==="home"?"active":""} onClick={()=>go("home")}><Icon name="home" size={18}/>{t.home}</button>
    <button onClick={()=>go("appointments")}><Icon name="calendar" size={18}/>{t.appointments}</button>
    <button onClick={()=>go("documents")}><Icon name="document" size={18}/>{t.docs}</button>
    <button onClick={()=>go("accessibility")}><Icon name="accessibility" size={18}/>{t.access}</button>
    <label className="language-select"><span className="sr-only">Idioma</span><select value={lang} onChange={e=>setLang(e.target.value as Language)}><option value="es">Español 🇵🇪</option><option value="qu">Quechua 🇵🇪</option><option value="en">English 🇺🇸</option></select></label>
  </nav></header>;
}

function Shell({ children, lang, setLang, go, active }: { children:ReactNode; lang:Language; setLang:(l:Language)=>void; go:(s:Screen)=>void; active?:Screen }) {
  return <><AppHeader {...{lang,setLang,go,active}}/><main className="a-main">{children}</main><footer className="a-footer"><div><b>Hospital Santa Teresita</b><span>Av. Enrique Pelach s/n, Abancay, Apurímac</span></div><div><b>Central de citas</b><span>(083) 32 1108 · Lun. a sáb.</span></div><div><b>Emergencias</b><span>Atención las 24 horas</span></div></footer></>;
}

function Home({ lang,setLang,go }: any) {
  const t=copy[lang as Language];
  return <Shell {...{lang,setLang,go}} active="home"><section className="a-hero"><div><span className="a-eyebrow">{t.heroEyebrow}</span><h1>{t.heroTitle}</h1><p>{t.heroText}</p><div className="a-actions"><Button icon="calendar" onClick={()=>go("specialty")}>{t.book}</Button><Button secondary icon="user" onClick={()=>go("login")}>{t.login}</Button></div><div className="a-quick"><button onClick={()=>go("voice")}><Icon name="mic"/><span><b>{t.voice}</b><small>{t.listening}</small></span></button><button onClick={()=>go("accessibility")}><Icon name="accessibility"/><span><b>{t.access}</b><small>{t.textSize} · {t.highContrast}</small></span></button></div></div><div className="a-hero-photo"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85" alt="Profesional de salud atendiendo a una paciente"/><span><Icon name="shield"/><b>Atención segura</b> · Abancay</span></div></section><section className="a-services"><div><span>01</span><Icon name="calendar"/><h2>{t.book}</h2><p>{t.specialtyHelp}</p></div><div><span>02</span><Icon name="document"/><h2>{t.docs}</h2><p>Recetas, órdenes y documentos de atención.</p></div><div><span>03</span><Icon name="phone"/><h2>{t.info}</h2><p>Orientación al paciente y canales de contacto.</p></div></section></Shell>;
}

function Login({ lang,setLang,go }: any) {
  const t=copy[lang as Language]; const [dni,setDni]=useState(""); const [pass,setPass]=useState(""); const [status,setStatus]=useState("");
  const auth=(biometric=false)=>{if(biometric){setStatus(t.prototype); navigator.vibrate?.(200); speak(t.prototype,lang); return;} if(dni.length!==8||pass.length<8){const m=lang==="en"?"Check your ID and password.":"Verifique su DNI y contraseña.";setStatus(m);navigator.vibrate?.([200,150,200]);speak(m,lang);return;} setStatus(lang==="en"?"Authentication completed successfully. Welcome.":"Autenticación realizada correctamente. Bienvenido al sistema");navigator.vibrate?.(200);speak(status||"Autenticación realizada correctamente. Bienvenido al sistema",lang);setTimeout(()=>go("specialty"),650);};
  return <Shell {...{lang,setLang,go}}><section className="a-auth"><aside><img src={logo} alt=""/><h2>Hospital<br/>Santa Teresita</h2><p>Salud con calidad, calidez e inclusión.</p></aside><form onSubmit={(e)=>{e.preventDefault();auth();}}><span className="a-eyebrow">{t.login}</span><h1>{t.loginTitle}</h1><p>Ingrese sus datos para gestionar sus atenciones.</p>{status&&<div className="a-status" role="status"><Icon name="info"/>{status}</div>}<label>{t.dni}<span><Icon name="user"/><input inputMode="numeric" maxLength={8} value={dni} onChange={e=>setDni(e.target.value.replace(/\D/g,""))} placeholder="Ingrese sus 8 dígitos"/></span></label><label>{t.password}<span><Icon name="lock"/><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Mínimo 8 caracteres"/></span></label><div className="a-form-row"><label className="a-check"><input type="checkbox"/><span></span>{t.remember}</label><button type="button">{t.recover}</button></div><Button type="submit" icon="arrow">{t.login}</Button><Button secondary icon="fingerprint" onClick={()=>auth(true)}>{t.fingerprint}</Button><p className="a-auth-link">{t.noAccount} <button type="button" onClick={()=>go("register")}>{t.create}</button></p></form></section></Shell>;
}

function Register({ lang,setLang,go }: any){const t=copy[lang as Language];return <Shell {...{lang,setLang,go}}><section className="a-simple-card"><span className="a-eyebrow">{t.register}</span><h1>{t.create}</h1><p>Complete sus datos. La futura validación con RENIEC requerirá autorización y no está conectada en este prototipo.</p><div className="a-field-grid"><Field label={t.dni} placeholder="8 dígitos"/><Field label={t.names} placeholder="María Elena"/><Field label={t.surnames} placeholder="Quispe Huamán"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.password} placeholder="Mínimo 8 caracteres" type="password"/></div><div className="a-end"><Button onClick={()=>go("login")} icon="arrow">{t.create}</Button></div></section></Shell>}

function Field({label,placeholder,type="text"}:{label:string;placeholder:string;type?:string}){return <label className="a-field">{label}<input type={type} placeholder={placeholder}/></label>}

function Stepper({step,lang}:{step:number;lang:Language}){const t=copy[lang];const labels=[t.specialties,t.schedule,t.data,t.payment,t.confirmed];return <div className="a-stepper" aria-label={`Paso ${step} de 5`}>{labels.map((l,i)=><div className={i+1<=step?"done":""} key={l}><span>{i+1<step?<Icon name="check" size={16}/>:i+1}</span><b>{l}</b></div>)}</div>}

function Specialty({lang,setLang,go,doctorId,setDoctorId}:any){const t=copy[lang as Language];const [filter,setFilter]=useState("all");const [query,setQuery]=useState("");const filtered=doctors.filter(d=>(filter==="all"||d.specialty[lang as Language]===filter)&&(d.name+" "+d.specialty[lang as Language]).toLowerCase().includes(query.toLowerCase()));return <Shell {...{lang,setLang,go}}><Stepper step={1} lang={lang}/><header className="a-page-head"><span>{lang==="en"?"Step 1 of 5":"Paso 1 de 5"}</span><h1>{t.specialties}</h1><p>{t.specialtyHelp}</p></header><section className="a-panel"><div className="a-filter-row"><label className="a-search"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{t.all}</option>{doctors.map(d=><option key={d.id}>{d.specialty[lang as Language]}</option>)}</select></div><div className="a-doctors">{filtered.map(d=><article className={doctorId===d.id?"selected":""} key={d.id}><img src={d.image} alt={d.name}/><div><span>{d.specialty[lang as Language]}</span><h2>{d.name}</h2><p><Icon name="calendar" size={18}/>{t.available}</p><strong>{t.price}: S/ 120.00</strong><Button secondary={doctorId!==d.id} icon={doctorId===d.id?"check":"arrow"} onClick={()=>setDoctorId(d.id)}>{doctorId===d.id?t.selectedDoctor:t.selectDoctor}</Button></div></article>)}</div><div className="a-between"><Button secondary icon="back" onClick={()=>go("home")}>{t.back}</Button><Button disabled={!doctorId} icon="arrow" onClick={()=>go("schedule")}>{t.continue}</Button></div></section></Shell>}

function Schedule({lang,setLang,go,date,setDate,time,setTime}:any){const t=copy[lang as Language];const available=[4,5,8,10,11,12,15,17,18,19,22,24,25,26];const times=["08:00 a. m.","09:00 a. m.","10:30 a. m.","11:30 a. m.","03:00 p. m.","04:30 p. m."];return <Shell {...{lang,setLang,go}}><Stepper step={2} lang={lang}/><header className="a-page-head"><span>Paso 2 de 5</span><h1>{t.schedule}</h1><p>{t.scheduleHelp}</p></header><section className="a-panel a-calendar-layout"><div><div className="a-calendar-head"><button><Icon name="back"/></button><h2>Agosto 2025</h2><button><Icon name="arrow"/></button></div><div className="a-calendar"><b>Lun</b><b>Mar</b><b>Mié</b><b>Jue</b><b>Vie</b><b>Sáb</b><b>Dom</b>{[null,null,null,...Array.from({length:31},(_,i)=>i+1)].map((d,i)=>d?<button key={i} disabled={!available.includes(d)} className={date===d?"selected":available.includes(d)?"available":""} onClick={()=>setDate(d)}>{d}</button>:<i key={i}/>)}</div><div className="a-legend"><span><i></i>{t.today}</span><span><i className="available"></i>{t.available.split(" ")[0]}</span><span><i className="selected"></i>{t.selected}</span></div></div><div className="a-times"><h2>{t.times}</h2><p>{date?`${date} de agosto de 2025`:t.scheduleHelp}</p>{times.map((v,i)=><button key={v} disabled={!date||i===4} className={time===v?"selected":""} onClick={()=>setTime(v)}>{i===4&&<Icon name="lock" size={18}/>}<span>{v}{i===4&&<small>{t.unavailable}</small>}</span></button>)}{date&&time&&<div className="a-selection"><Icon name="check"/><span><b>{t.selection}</b>{date} de agosto · {time}</span></div>}</div><div className="a-between span"><Button secondary icon="back" onClick={()=>go("specialty")}>{t.back}</Button><Button disabled={!date||!time} icon="arrow" onClick={()=>go("patient")}>{t.continue}</Button></div></section></Shell>}

function Patient({lang,setLang,go}:any){const t=copy[lang as Language];const [relative,setRelative]=useState(false);return <Shell {...{lang,setLang,go}}><Stepper step={3} lang={lang}/><header className="a-page-head"><span>Paso 3 de 5</span><h1>{t.data}</h1><p>{t.patientInfo}</p></header><section className="a-panel"><label className="a-relative"><input type="checkbox" checked={relative} onChange={e=>setRelative(e.target.checked)}/><span><Icon name="user"/><b>{t.relative}</b></span></label><div className="a-field-grid three"><Field label={t.dni} placeholder="72845163"/><Field label={t.names} placeholder="María Elena"/><Field label={t.surnames} placeholder="Quispe Huamán"/><Field label={t.birth} placeholder="18/05/1987"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.email} placeholder="maria@correo.pe"/></div>{relative&&<div className="a-relative-fields"><h2>Datos del familiar responsable</h2><div className="a-field-grid three"><Field label={t.relativeName} placeholder="Rosa Quispe"/><Field label={t.phone} placeholder="987 654 321"/><Field label={t.relationship} placeholder="Hermana"/></div></div>}<div className="a-between"><Button secondary icon="back" onClick={()=>go("schedule")}>{t.back}</Button><Button icon="arrow" onClick={()=>go("payment")}>{t.continue}</Button></div></section></Shell>}

function Payment({lang,setLang,go,method,setMethod}:any){const t=copy[lang as Language];const methods=[{id:"yape",icon:"qr" as IconName,title:t.yape,text:t.qrHelp},{id:"plin",icon:"phone" as IconName,title:t.plin,text:t.qrHelp},{id:"cash",icon:"cash" as IconName,title:t.cash,text:t.cashHelp}];return <Shell {...{lang,setLang,go}}><Stepper step={4} lang={lang}/><header className="a-page-head"><span>Paso 4 de 5</span><h1>{t.payment}</h1><p>S/ 120.00 · Consulta médica</p></header><section className="a-payment"><div className="a-panel"><div className="a-methods">{methods.map(m=><button className={method===m.id?"selected":""} onClick={()=>setMethod(m.id)} key={m.id}><span className="a-radio">{method===m.id&&<i/>}</span><span className="a-pay-icon"><Icon name={m.icon}/></span><span><b>{m.title}</b><small>{m.text}</small></span>{m.id!=="cash"&&<span className="mini-qr"><Icon name="qr" size={32}/></span>}</button>)}</div><div className="a-security"><Icon name="shield"/><span><b>Pago seguro</b><small>No almacenamos sus claves financieras.</small></span></div></div><aside><span>Resumen</span><div><small>Consulta médica</small><b>S/ 120.00</b></div><hr/><div><strong>Total</strong><strong>S/ 120.00</strong></div><Button disabled={!method} icon="lock" onClick={()=>go("confirmed")}>{t.payNow}</Button></aside><div className="a-between span"><Button secondary icon="back" onClick={()=>go("patient")}>{t.back}</Button></div></section></Shell>}

function Confirmed({lang,setLang,go,doctor,method}:any){const t=copy[lang as Language];useEffect(()=>{navigator.vibrate?.(200);speak(t.confirmedText,lang)},[]);const rows=[[t.names,"María Elena Quispe"],[t.dni,"72845163"],[lang==="en"?"Specialty":"Especialidad",doctor.specialty[lang]],[lang==="en"?"Doctor":"Médico",doctor.name],[lang==="en"?"Date":"Fecha","12 de agosto de 2025"],[lang==="en"?"Time":"Hora","10:30 a. m."],[t.price,"S/ 120.00"],[t.payment,(method||"yape").toUpperCase()],["Código de reserva","ST-250812-0842"]];const download=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["HOSPITAL SANTA TERESITA\n"+rows.map(r=>r.join(": ")).join("\n")],{type:"application/pdf"}));a.download="constancia-ST-250812-0842.pdf";a.click()};return <Shell {...{lang,setLang,go}}><Stepper step={5} lang={lang}/><section className="a-confirmed"><div className="a-success"><Icon name="check" size={42}/></div><span className="a-eyebrow">Reserva completada</span><h1>{t.confirmed}</h1><p>{t.confirmedText}</p><div className="a-confirm-grid">{rows.map(([l,v])=><div key={l}><small>{l}</small><b>{v}</b></div>)}</div><div className="a-status"><Icon name="phone"/>{t.receive}</div><div className="a-confirm-actions"><Button secondary icon="download" onClick={download}>{t.download}</Button><Button icon="whatsapp" onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent("Cita Hospital Santa Teresita · ST-250812-0842")}`,"_blank")}>{t.share}</Button><Button secondary icon="calendar" onClick={()=>go("appointments")}>{t.appointments}</Button></div></section></Shell>}

function Appointments({lang,setLang,go}:any){const t=copy[lang as Language];const [cancel,setCancel]=useState<number|null>(null);const [cancelled,setCancelled]=useState<number[]>([]);return <Shell {...{lang,setLang,go}}><header className="a-page-head left"><span>Área del paciente</span><h1>{t.appointments}</h1><p>Consulte y gestione sus próximas atenciones.</p></header><section className="a-appointment-list">{doctors.slice(0,2).map((d,i)=><article className={cancelled.includes(i)?"cancelled":""} key={d.id}><div className="a-date"><b>{i?28:12}</b><span>AGO</span><small>2025</small></div><img src={d.image} alt={d.name}/><div><span className="a-pill">{cancelled.includes(i)?"Cancelada":"Confirmada"}</span><h2>{d.specialty[lang as Language]}</h2><p>{d.name}</p><small><Icon name="clock" size={18}/>{i?"04:30 p. m.":"10:30 a. m."} · Código ST-2508-{i?"1560":"0842"}</small></div>{!cancelled.includes(i)&&<aside><Button secondary onClick={()=>go("schedule")}>Reprogramar</Button><button className="a-cancel" onClick={()=>setCancel(i)}>Cancelar cita</button></aside>}</article>)}</section>{cancel!==null&&<div className="a-modal" role="dialog" aria-modal="true"><div><Icon name="warning" size={36}/><h2>¿Desea cancelar esta cita?</h2><p>El horario quedará disponible para otro paciente. Esta acción requiere su confirmación.</p><Button secondary onClick={()=>setCancel(null)}>Volver</Button><Button onClick={()=>{setCancelled([...cancelled,cancel]);setCancel(null)}}>Sí, cancelar cita</Button></div></div>}</Shell>}

const voiceCommands=["Consultar mi próxima cita","Revisar mis datos personales","Reservar una cita","Regresar al inicio","Consultar mis citas médicas","Leer mis documentos médicos"];
function Voice({lang,setLang,go}:any){const t=copy[lang as Language];const [listening,setListening]=useState(false);const [message,setMessage]=useState(t.voiceHelp);const run=(command?:string)=>{setListening(true);setMessage(t.listening);setTimeout(()=>{setListening(false);if(command){setMessage(`${t.recognized}: “${command}”`);navigator.vibrate?.(200);speak(t.recognized,lang);}else{setMessage(t.notRecognized);navigator.vibrate?.([200,150,200]);speak(t.notRecognized,lang)}},900)};return <Shell {...{lang,setLang,go}}><section className="a-voice"><span className="a-eyebrow">{t.voice}</span><h1>{t.voiceTitle}</h1><p>{t.voiceHelp}</p><button className={listening?"a-mic listening":"a-mic"} onClick={()=>run()} aria-label={t.voice}><Icon name="mic" size={48}/></button><div className="a-wave"><i/><i/><i/><i/><i/></div><div className="a-status" role="status">{message}</div><div className="a-command-list">{voiceCommands.map(c=><button onClick={()=>run(c)} key={c}><Icon name="volume"/>{c}<Icon name="arrow"/></button>)}</div><Button secondary icon="refresh" onClick={()=>run()}>{t.repeat}</Button></section></Shell>}

function Documents({lang,setLang,go}:any){const t=copy[lang as Language];const [state,setState]=useState<"capture"|"processing"|"read">("capture");const text="Receta médica. Paciente: María Elena Quispe. Indicaciones: tomar el medicamento después de los alimentos durante cinco días. Control médico en una semana.";const capture=()=>{setState("processing");navigator.vibrate?.(200);setTimeout(()=>setState("read"),1200)};return <Shell {...{lang,setLang,go}}><header className="a-page-head"><span>OCR · Prototipo asistido</span><h1>{t.docs}</h1><p>Escanee recetas u órdenes. El reconocimiento real requiere permiso de cámara y un servicio OCR seguro.</p></header>{state==="capture"&&<section className="a-doc-camera"><div className="a-doc-frame"><span></span><div><Icon name="document" size={55}/><p>Coloque el documento dentro del marco</p></div></div><div className="a-tactile-guide"><i/><i/><i/><span>Guía táctil de referencia</span></div><Button icon="camera" onClick={capture}>{t.capture}</Button></section>}{state==="processing"&&<section className="a-processing"><div className="a-spinner"><Icon name="search" size={42}/></div><h2>{t.processing}</h2><p>Reconocimiento de texto OCR en proceso…</p></section>}{state==="read"&&<section className="a-doc-read"><div className="a-status"><Icon name="check"/>Documento capturado correctamente</div><h2>Texto reconocido</h2><p>{text}</p><div className="a-status warning"><Icon name="warning"/>Revise nombres y dosis: una parte del documento podría no haberse reconocido correctamente.</div><div className="a-confirm-actions"><Button icon="volume" onClick={()=>speak(text,lang)}>{t.listen}</Button><Button secondary icon="pause" onClick={()=>window.speechSynthesis?.pause()}>{t.pause}</Button><Button secondary icon="play" onClick={()=>window.speechSynthesis?.resume()}>{t.resume}</Button><Button secondary icon="refresh" onClick={()=>speak(text,lang)}>{t.repeatRead}</Button></div></section>}</Shell>}

function Accessibility({lang,setLang,go,settings,setSettings}:any){const t=copy[lang as Language];const options=[["voice", "volume",t.voiceAssist,"Orientación hablada durante la navegación."],["read","document",t.readAloud,"Lee títulos, instrucciones y resultados."],["commands","mic",t.voiceCommands,"Permite navegar con instrucciones habladas."],["sounds","volume",t.sounds,"Tonos breves para éxito y error."],["haptics","phone",t.haptics,"Patrones de vibración moderados."],["contrast","accessibility",t.highContrast,"Aumenta la diferencia entre texto y fondo."]];return <Shell {...{lang,setLang,go}}><header className="a-page-head"><span>{t.access}</span><h1>{t.settings}</h1><p>Personalice la experiencia según sus necesidades.</p></header><section className="a-settings">{options.map(([key,icon,title,desc])=><label key={key}><span className="a-setting-icon"><Icon name={icon as IconName}/></span><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={settings[key]} onChange={e=>setSettings({...settings,[key]:e.target.checked})}/><i className="a-switch"></i></label>)}<div className="a-size-setting"><span><Icon name="settings"/><b>{t.textSize}</b></span><input type="range" min="0" max="2" value={settings.size} onChange={e=>setSettings({...settings,size:Number(e.target.value)})}/><output>{["100%","115%","130%"][settings.size]}</output></div><Button icon="check" onClick={()=>{localStorage.setItem("hst-access",JSON.stringify(settings));navigator.vibrate?.(200)}}>{t.save}</Button></section></Shell>}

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
