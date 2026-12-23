import { FormEvent, ReactNode, useMemo, useState } from "react";
import logo from "./assets/hospital-santa-teresita-logo.png";

type Screen =
  | "home"
  | "register"
  | "login"
  | "doctor"
  | "schedule"
  | "patient"
  | "payment"
  | "summary"
  | "confirmed"
  | "appointments"
  | "logout";

type IconName =
  | "arrow"
  | "back"
  | "calendar"
  | "card"
  | "check"
  | "chevron"
  | "clock"
  | "doctor"
  | "download"
  | "eye"
  | "home"
  | "info"
  | "lock"
  | "mail"
  | "menu"
  | "phone"
  | "refresh"
  | "shield"
  | "specialty"
  | "user"
  | "warning"
  | "x";

const iconPaths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  back: (
    <>
      <path d="m15 18-6-6 6-6" />
      <path d="M9 12h10" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  doctor: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0M9 14v3l3 2 3-2v-3" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M5 21h14" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  phone: (
    <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-1-1 3c-4-1.3-7.7-5-9-9l3-1-1-5Z" />
  ),
  refresh: (
    <>
      <path d="M20 7v5h-5" />
      <path d="M4 17v-5h5" />
      <path d="M6.1 9a7 7 0 0 1 11.8-2L20 9M4 15l2.1 2a7 7 0 0 0 11.8-2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.8 3 8.3 7 10 4-1.7 7-5.2 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  specialty: (
    <>
      <path d="M8 3v5a4 4 0 0 0 8 0V3M12 16v5" />
      <circle cx="19" cy="14" r="2" />
      <path d="M14 21h2a3 3 0 0 0 3-3v-2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 3.7 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const doctors = [
  {
    id: 1,
    name: "Dra. Andrea Salazar",
    specialty: "Medicina General",
    exp: "12 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&crop=faces&w=320&h=320&q=85",
  },
  {
    id: 2,
    name: "Dr. Carlos Mendoza",
    specialty: "Cardiología",
    exp: "15 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    name: "Dra. Lucía Ramírez",
    specialty: "Pediatría",
    exp: "10 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 4,
    name: "Dra. Valeria Paredes",
    specialty: "Ginecología",
    exp: "11 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 5,
    name: "Dr. José Carrasco",
    specialty: "Traumatología",
    exp: "14 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 6,
    name: "Dra. Camila Flores",
    specialty: "Dermatología",
    exp: "9 años de experiencia",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=300&q=80",
  },
];

const specialties = [
  "Medicina General",
  "Cardiología",
  "Pediatría",
  "Ginecología",
  "Traumatología",
  "Dermatología",
];
const availableDays = [4, 5, 8, 10, 11, 12, 15, 17, 18, 19, 22, 24, 25, 26];
const times = [
  "08:00 a. m.",
  "09:00 a. m.",
  "10:30 a. m.",
  "11:30 a. m.",
  "03:00 p. m.",
  "04:30 p. m.",
];
const auditableScreens: Screen[] = [
  "home",
  "register",
  "login",
  "doctor",
  "schedule",
  "patient",
  "payment",
  "summary",
  "confirmed",
  "appointments",
];

function getInitialScreen(): Screen {
  const requested = new URLSearchParams(window.location.search).get("screen") as Screen | null;
  return requested && auditableScreens.includes(requested) ? requested : "home";
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <button className="brand" onClick={onClick} aria-label="Ir al inicio">
      <img src={logo} alt="Hospital Santa Teresita" />
      <span>
        <strong>Hospital</strong>
        <b>Santa Teresita</b>
        <small>¡Mejorando vidas!</small>
      </span>
    </button>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  disabled,
  onClick,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: IconName;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {icon === "back" && <Icon name={icon} size={18} />}
      {children}
      {icon && icon !== "back" && <Icon name={icon} size={18} />}
    </button>
  );
}

function Header({
  go,
  active,
  authenticated = false,
  showBookingAction = true,
  showLogout = true,
}: {
  go: (s: Screen) => void;
  active?: Screen;
  authenticated?: boolean;
  showBookingAction?: boolean;
  showLogout?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onClick={() => go("home")} />
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          <Icon name={open ? "x" : "menu"} />
        </button>
        <nav
          className={`${open ? "open" : ""} ${authenticated ? "authenticated" : ""}`}
          aria-label="Navegación principal"
        >
          <button
            className={active === "home" || authenticated ? "active" : ""}
            onClick={() => go("home")}
          >
            Inicio
          </button>
          {authenticated ? (
            <>
              {showLogout && <button onClick={() => go("logout")}>Cerrar sesión</button>}
              {showBookingAction && (
                <Button onClick={() => go("doctor")}>Agendar nueva cita</Button>
              )}
            </>
          ) : (
            <>
              <button onClick={() => go("login")}>Iniciar sesión</button>
              <button onClick={() => go("register")}>Registrarse</button>
              <Button onClick={() => go("doctor")}>Agendar cita ahora</Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function PageTitle({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="page-title">
      {eyebrow && <span>{eyebrow}</span>}
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const labels = ["Especialidad", "Fecha y hora", "Tus datos", "Pago", "Confirmación"];
  return (
    <div className="stepper" aria-label={`Paso ${step} de 5`}>
      {labels.map((label, index) => (
        <div
          className={`step ${index + 1 <= step ? "done" : ""} ${index + 1 === step ? "current" : ""}`}
          key={label}
        >
          <div>{index + 1 < step ? <Icon name="check" size={15} /> : index + 1}</div>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  hint,
}: {
  label: string;
  icon?: IconName;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
}) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <label className={`field ${error ? "has-error" : ""}`}>
      <span>{label}</span>
      <div>
        {icon && <Icon name={icon} size={19} />}
        <input
          type={password && visible ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {password && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label="Mostrar contraseña"
          >
            <Icon name="eye" size={19} />
          </button>
        )}
      </div>
      {error ? (
        <small className="error">
          <Icon name="warning" size={14} />
          {error}
        </small>
      ) : (
        hint && <small>{hint}</small>
      )}
    </label>
  );
}

function Home({ go, authenticated }: { go: (s: Screen) => void; authenticated: boolean }) {
  return (
    <>
      <Header go={go} active="home" authenticated={authenticated} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span></span>Tu salud, en buenas manos
            </div>
            <h1>
              Registre su <em>cita médica</em> de forma simple
            </h1>
            <p>
              Encuentre al especialista que necesita, elija el horario más conveniente y confirme su
              atención en pocos minutos.
            </p>
            <div className="trust-row">
              <span>
                <Icon name="check" />
                Atención segura
              </span>
              <span>
                <Icon name="clock" />
                Reserva 24/7
              </span>
              <span>
                <Icon name="shield" />
                Datos protegidos
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=85"
                alt="Doctora atendiendo cordialmente a una paciente"
              />
            </div>
          </div>
        </section>
        <section className="home-specialties">
          <div className="home-section-heading">
            <div>
              <span>Atención médica</span>
              <h2>Conozca nuestras especialidades</h2>
              <p>
                {authenticated
                  ? "Seleccione un profesional para comenzar a agendar su cita."
                  : "Seleccione un profesional para registrarse y comenzar a agendar su cita."}
              </p>
            </div>
            <Icon name="specialty" size={34} />
          </div>
          <div className="home-doctor-grid">
            {doctors.map((doctor) => (
              <button key={doctor.id} onClick={() => go("doctor")}>
                <img src={doctor.image} alt="" />
                <span>
                  <small>{doctor.specialty}</small>
                  <b>{doctor.name}</b>
                </span>
                <Icon name="arrow" />
              </button>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function AuthLayout({
  children,
  title,
  text,
  go,
}: {
  children: ReactNode;
  title: string;
  text: string;
  go: (s: Screen) => void;
}) {
  return (
    <div className="auth-page">
      <div className="auth-aside">
        <Brand onClick={() => go("home")} />
        <div>
          <span className="eyebrow light">
            <span></span>Hospital Santa Teresita
          </span>
          <h2>Tu bienestar comienza aquí.</h2>
          <p>Gestiona tus citas de manera fácil, segura y desde cualquier lugar.</p>
        </div>
        <small>© 2025 Hospital Santa Teresita</small>
      </div>
      <div className="auth-main">
        <div className="auth-card">
          <button className="auth-back" onClick={() => go("home")}>
            <Icon name="back" size={18} />
            Volver al inicio
          </button>
          <Brand onClick={() => go("home")} />
          <PageTitle title={title} text={text} />
          {children}
        </div>
      </div>
    </div>
  );
}

function Register({ go }: { go: (s: Screen) => void }) {
  const [form, setForm] = useState({ dni: "", name: "", password: "", confirm: "" });
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const errors = {
    dni: submitted && !/^\d{8}$/.test(form.dni) ? "Ingrese un DNI válido de 8 dígitos." : "",
    name: submitted && form.name.trim().length < 4 ? "Ingrese sus nombres y apellidos." : "",
    password: submitted && form.password.length < 8 ? "Use al menos 8 caracteres." : "",
    confirm: submitted && form.confirm !== form.password ? "Las contraseñas no coinciden." : "",
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (
      !Object.values(errors).some(Boolean) &&
      /^\d{8}$/.test(form.dni) &&
      form.name.length >= 4 &&
      form.password.length >= 8 &&
      form.confirm === form.password
    ) {
      setSuccess(true);
      setTimeout(() => go("login"), 1200);
    }
  };
  return (
    <AuthLayout
      go={go}
      title="Crear una cuenta"
      text="Complete sus datos para gestionar sus citas médicas."
    >
      {success && (
        <div className="status success">
          <Icon name="check" />
          Cuenta creada correctamente. Redirigiendo...
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <Field
          label="DNI"
          icon="card"
          placeholder="Ingrese sus 8 dígitos"
          value={form.dni}
          onChange={(dni) => setForm({ ...form, dni: dni.replace(/\D/g, "").slice(0, 8) })}
          error={errors.dni}
        />
        <Field
          label="Nombre completo"
          icon="user"
          placeholder="Nombres y apellidos"
          value={form.name}
          onChange={(name) => setForm({ ...form, name })}
          error={errors.name}
        />
        <div className="field-grid">
          <Field
            label="Contraseña"
            icon="lock"
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={form.password}
            onChange={(password) => setForm({ ...form, password })}
            error={errors.password}
          />
          <Field
            label="Confirmar contraseña"
            icon="lock"
            type="password"
            placeholder="Repita su contraseña"
            value={form.confirm}
            onChange={(confirm) => setForm({ ...form, confirm })}
            error={errors.confirm}
          />
        </div>
        <Button type="submit" className="full" icon="arrow">
          Crear cuenta
        </Button>
      </form>
      <p className="auth-link">
        ¿Ya tiene una cuenta? <button onClick={() => go("login")}>Iniciar sesión</button>
      </p>
    </AuthLayout>
  );
}

function Login({
  go,
  destination,
  onAuthenticated,
}: {
  go: (s: Screen) => void;
  destination: Screen;
  onAuthenticated: () => void;
}) {
  const [dni, setDni] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const dniError =
    state === "error" && !/^\d{8}$/.test(dni) ? "Ingrese un DNI válido de 8 dígitos." : "";
  const passwordError =
    state === "error" && password.length < 8
      ? "La contraseña debe tener al menos 8 caracteres."
      : "";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{8}$/.test(dni) || password.length < 8) {
      setState("error");
      return;
    }
    setState("loading");
    setTimeout(() => {
      onAuthenticated();
      go(destination);
    }, 900);
  };
  return (
    <AuthLayout
      go={go}
      title="Iniciar sesión"
      text="Bienvenido de nuevo. Ingrese sus datos para continuar."
    >
      {state === "error" && (
        <div className="status error-status">
          <Icon name="warning" />
          Revise los datos marcados antes de continuar.
        </div>
      )}
      <form onSubmit={submit}>
        <Field
          label="DNI"
          icon="card"
          placeholder="Ingrese sus 8 dígitos"
          value={dni}
          onChange={(value) => {
            setDni(value.replace(/\D/g, "").slice(0, 8));
            if (state === "error") setState("idle");
          }}
          error={dniError}
        />
        <Field
          label="Contraseña"
          icon="lock"
          type="password"
          placeholder="Mínimo 8 caracteres"
          value={password}
          onChange={(value) => {
            setPassword(value);
            if (state === "error") setState("idle");
          }}
          error={passwordError}
        />
        <div className="form-options">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>
              <Icon name="check" size={13} />
            </span>
            Recordar datos
          </label>
          <button
            type="button"
            onClick={() =>
              alert("Enviaremos las instrucciones de recuperación a su correo registrado.")
            }
          >
            Recuperar contraseña
          </button>
        </div>
        <Button type="submit" className="full" icon="arrow" disabled={state === "loading"}>
          {state === "loading" ? "Ingresando..." : "Ingresar"}
        </Button>
      </form>
      <p className="auth-link">
        ¿Aún no tiene una cuenta? <button onClick={() => go("register")}>Regístrese aquí</button>
      </p>
    </AuthLayout>
  );
}

function FlowShell({
  go,
  step,
  children,
}: {
  go: (s: Screen) => void;
  step: number;
  children: ReactNode;
}) {
  return (
    <>
      <Header go={go} authenticated showBookingAction={false} showLogout={false} />
      <main className="flow-page">
        <Stepper step={step} />
        {children}
      </main>
      <Footer />
    </>
  );
}

function DoctorSelection({
  go,
  specialty,
  setSpecialty,
  selected,
  setSelected,
}: {
  go: (s: Screen) => void;
  specialty: string;
  setSpecialty: (v: string) => void;
  selected: number | null;
  setSelected: (v: number) => void;
}) {
  return (
    <FlowShell go={go} step={1}>
      <PageTitle
        eyebrow="Paso 1 de 5"
        title="Elija especialidad y profesional"
        text="Seleccione la atención que necesita y el médico de su preferencia."
      />
      <section className="flow-card">
        <label className="select-label">
          <span>Especialidad médica</span>
          <div>
            <Icon name="specialty" />
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              {specialties.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <Icon name="chevron" size={17} />
          </div>
        </label>
        <div className="section-heading">
          <div>
            <h2>Profesionales disponibles</h2>
            <p>{doctors.length} médicos disponibles esta semana</p>
          </div>
          <span className="availability-dot">Disponibilidad activa</span>
        </div>
        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <button
              className={`doctor-card ${selected === doctor.id ? "selected" : ""}`}
              onClick={() => {
                setSelected(doctor.id);
                setSpecialty(doctor.specialty);
              }}
              key={doctor.id}
            >
              {selected === doctor.id && (
                <span className="selected-check">
                  <Icon name="check" size={15} />
                </span>
              )}
              <img src={doctor.image} alt="" />
              <div>
                <h3>{doctor.name}</h3>
                <b>{doctor.specialty}</b>
                <p>{doctor.exp}</p>
                <span>
                  {selected === doctor.id ? "Doctor seleccionado" : "Seleccionar doctor"}
                  <Icon name={selected === doctor.id ? "check" : "arrow"} size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
        <div className="flow-actions">
          <Button variant="secondary" onClick={() => go("home")} icon="back">
            Atrás
          </Button>
          <Button disabled={!selected} onClick={() => go("schedule")} icon="arrow">
            Continuar
          </Button>
        </div>
      </section>
    </FlowShell>
  );
}

function Schedule({
  go,
  date,
  setDate,
  time,
  setTime,
}: {
  go: (s: Screen) => void;
  date: number | null;
  setDate: (v: number | null) => void;
  time: string;
  setTime: (v: string) => void;
}) {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const blanks = [null, null, null];
  return (
    <FlowShell go={go} step={2}>
      <PageTitle
        eyebrow="Paso 2 de 5"
        title="Elija la fecha y hora de su cita"
        text="Los horarios mostrados corresponden a la disponibilidad actual."
      />
      <section className="flow-card schedule-layout">
        <div className="calendar-wrap">
          <div className="calendar-head">
            <button aria-label="Mes anterior">
              <Icon name="back" />
            </button>
            <h2>Agosto 2025</h2>
            <button aria-label="Mes siguiente">
              <Icon name="chevron" />
            </button>
          </div>
          <div className="calendar-grid">
            {days.map((d) => (
              <b key={d}>{d}</b>
            ))}
            {[...blanks, ...Array.from({ length: 31 }, (_, i) => i + 1)].map((d, i) =>
              d ? (
                <button
                  key={i}
                  className={`${availableDays.includes(d) ? "available" : ""} ${date === d ? "selected" : ""}`}
                  disabled={!availableDays.includes(d)}
                  onClick={() => setDate(d)}
                >
                  {d}
                </button>
              ) : (
                <span key={i}></span>
              ),
            )}
          </div>
          <div className="calendar-legend">
            <span>
              <i className="today"></i>Hoy
            </span>
            <span>
              <i className="available"></i>Disponible
            </span>
            <span>
              <i className="chosen"></i>Seleccionado
            </span>
          </div>
        </div>
        <div className="time-panel">
          <div className="icon-box">
            <Icon name="clock" />
          </div>
          <h2>Horarios disponibles</h2>
          <p>{date ? `${date} de agosto de 2025` : "Primero seleccione una fecha disponible"}</p>
          <div className="time-grid">
            {times.map((t, i) => (
              <button
                disabled={!date || i === 4}
                className={time === t ? "selected" : ""}
                onClick={() => setTime(t)}
                key={t}
              >
                {t}
                {i === 4 && <small>No disponible</small>}
              </button>
            ))}
          </div>
        </div>
        <div className="flow-actions span-all">
          <div className="flow-action-group">
            <Button variant="secondary" onClick={() => go("doctor")} icon="back">
              Volver
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setDate(null);
                setTime("");
              }}
              icon="refresh"
            >
              Restablecer
            </Button>
          </div>
          <Button disabled={!date || !time} onClick={() => go("patient")} icon="arrow">
            Siguiente
          </Button>
        </div>
      </section>
    </FlowShell>
  );
}

function SummaryItem({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="summary-item">
      <div className="icon-box">
        <Icon name={icon} />
      </div>
      <span>
        <small>{label}</small>
        <b>{value}</b>
      </span>
    </div>
  );
}

function Patient({
  go,
  doctor,
  specialty,
  date,
  time,
  patient,
  setPatient,
}: {
  go: (s: Screen) => void;
  doctor: (typeof doctors)[0];
  specialty: string;
  date: number;
  time: string;
  patient: { dni: string; name: string; phone: string };
  setPatient: (v: { dni: string; name: string; phone: string }) => void;
}) {
  const [error, setError] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (patient.dni.length !== 8 || patient.name.length < 4 || patient.phone.length < 9) {
      setError(true);
      return;
    }
    go("payment");
  };
  return (
    <FlowShell go={go} step={3}>
      <PageTitle
        eyebrow="Paso 3 de 5"
        title="Complete los datos del paciente"
        text="Revise su cita e ingrese los datos de la persona que será atendida."
      />
      <div className="appointment-summary">
        <SummaryItem icon="specialty" label="Especialidad" value={specialty} />
        <SummaryItem icon="doctor" label="Doctor" value={doctor.name} />
        <SummaryItem icon="calendar" label="Fecha" value={`${date} Ago. 2025`} />
        <SummaryItem icon="clock" label="Hora" value={time} />
        <div className="cost">
          <small>Costo de consulta</small>
          <b>S/ 120.00</b>
        </div>
      </div>
      <section className="flow-card patient-form">
        <div className="section-heading">
          <div>
            <h2>Información del paciente</h2>
            <p>Todos los campos son obligatorios.</p>
          </div>
          <span className="secure">
            <Icon name="shield" size={17} />
            Datos protegidos
          </span>
        </div>
        {error && (
          <div className="status error-status">
            <Icon name="warning" />
            Revise los campos marcados. Los datos deben estar completos.
          </div>
        )}
        <form onSubmit={submit}>
          <div className="patient-grid">
            <Field
              label="DNI"
              icon="card"
              placeholder="8 dígitos"
              value={patient.dni}
              onChange={(dni) =>
                setPatient({ ...patient, dni: dni.replace(/\D/g, "").slice(0, 8) })
              }
            />
            <Field
              label="Apellidos y nombres"
              icon="user"
              placeholder="Como figura en su DNI"
              value={patient.name}
              onChange={(name) => setPatient({ ...patient, name })}
            />
            <Field
              label="Número de celular"
              icon="phone"
              placeholder="Ej. 987 654 321"
              value={patient.phone}
              onChange={(phone) =>
                setPatient({ ...patient, phone: phone.replace(/\D/g, "").slice(0, 9) })
              }
            />
          </div>
          <div className="flow-actions">
            <Button variant="secondary" onClick={() => go("schedule")} icon="back">
              Volver
            </Button>
            <Button type="submit" icon="arrow">
              Pagar cita
            </Button>
          </div>
        </form>
      </section>
    </FlowShell>
  );
}

function Payment({
  go,
  method,
  setMethod,
}: {
  go: (s: Screen) => void;
  method: string;
  setMethod: (v: string) => void;
}) {
  const methods = [
    {
      id: "card",
      icon: "card" as IconName,
      title: "Tarjeta de crédito o débito",
      text: "Visa, Mastercard y American Express",
      logos: "VISA  MC",
    },
    {
      id: "yape",
      icon: "phone" as IconName,
      title: "Pago online con Yape",
      text: "Escanee el código desde su celular",
      logos: "YAPE",
    },
    {
      id: "transfer",
      icon: "refresh" as IconName,
      title: "Transferencia o PayPal",
      text: "Pago mediante banca por internet",
      logos: "BCP  PayPal",
    },
  ];
  return (
    <FlowShell go={go} step={4}>
      <PageTitle
        eyebrow="Paso 4 de 5"
        title="Elija un medio de pago"
        text="Seleccione el método con el que desea completar su reserva."
      />
      <div className="payment-layout">
        <section className="flow-card">
          <h2>Métodos de pago disponibles</h2>
          <div className="payment-methods">
            {methods.map((m) => (
              <button
                onClick={() => setMethod(m.id)}
                className={method === m.id ? "selected" : ""}
                key={m.id}
              >
                <span className="radio">{method === m.id && <i />}</span>
                <div className="icon-box">
                  <Icon name={m.icon} />
                </div>
                <span>
                  <b>{m.title}</b>
                  <small>{m.text}</small>
                </span>
                <em>{m.logos}</em>
              </button>
            ))}
          </div>
          <div className="secure-note">
            <Icon name="shield" />
            <span>
              <b>Pago seguro y protegido</b>
              <small>Su información está cifrada con estándares de seguridad bancaria.</small>
            </span>
          </div>
        </section>
        <aside className="payment-total">
          <span>Resumen de pago</span>
          <div>
            <small>Consulta médica</small>
            <b>S/ 120.00</b>
          </div>
          <div>
            <small>Comisión de servicio</small>
            <b>S/ 0.00</b>
          </div>
          <hr />
          <div className="grand-total">
            <small>Total a pagar</small>
            <b>S/ 120.00</b>
          </div>
          <Button className="full" disabled={!method} onClick={() => go("summary")} icon="arrow">
            Pagar ahora
          </Button>
          <p>
            <Icon name="lock" size={14} />
            Transacción cifrada y segura
          </p>
        </aside>
        <div className="flow-actions span-all">
          <Button variant="secondary" onClick={() => go("patient")} icon="back">
            Volver
          </Button>
        </div>
      </div>
    </FlowShell>
  );
}

function Summary({
  go,
  doctor,
  specialty,
  date,
  time,
  patient,
}: {
  go: (s: Screen) => void;
  doctor: (typeof doctors)[0];
  specialty: string;
  date: number;
  time: string;
  patient: { name: string };
}) {
  const items = [
    ["Código de cita", "ST-250812-0842"],
    ["Paciente", patient.name || "María Elena Torres"],
    ["Médico", doctor.name],
    ["Especialidad", specialty],
    ["Fecha", `${date} de agosto de 2025`],
    ["Hora", time],
    ["Monto pagado", "S/ 120.00"],
    ["Estado", "Pago verificado"],
  ];
  return (
    <FlowShell go={go} step={5}>
      <PageTitle
        eyebrow="Último paso"
        title="Revise y confirme su cita"
        text="Verifique que todos los datos sean correctos antes de confirmar."
      />
      <section className="flow-card final-summary">
        <div className="summary-header">
          <div className="icon-box">
            <Icon name="calendar" />
          </div>
          <div>
            <h2>Resumen de su cita médica</h2>
            <p>Esta información es de solo lectura.</p>
          </div>
          <span>
            <Icon name="lock" size={15} />
            Datos verificados
          </span>
        </div>
        <div className="read-grid">
          {items.map(([label, value], i) => (
            <div key={label}>
              <small>{label}</small>
              <b className={i === 7 ? "status-pill" : ""}>{value}</b>
            </div>
          ))}
        </div>
        <div className="info-note">
          <Icon name="info" />
          <p>
            <b>¿Todo está correcto?</b>
            <br />
            Al confirmar, su cita quedará registrada. Recibirá los detalles en su número de celular.
          </p>
        </div>
        <div className="flow-actions">
          <Button variant="secondary" onClick={() => go("payment")} icon="back">
            Volver
          </Button>
          <Button onClick={() => go("confirmed")} icon="check">
            Confirmar cita
          </Button>
        </div>
      </section>
    </FlowShell>
  );
}

function Confirmed({
  go,
  patient,
  doctor,
  date,
  time,
}: {
  go: (s: Screen) => void;
  patient: string;
  doctor: string;
  date: number;
  time: string;
}) {
  const download = () => {
    const text = `HOSPITAL SANTA TERESITA\nCITA CONFIRMADA\nCódigo: ST-250812-0842\nPaciente: ${patient}\nMédico: ${doctor}\nFecha: ${date} de agosto de 2025\nHora: ${time}\nMonto: S/ 120.00`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "ticket-cita-ST-250812-0842.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <Header go={go} authenticated />
      <main className="confirmation-page">
        <section className="confirmation-card">
          <div className="success-ring">
            <Icon name="check" size={42} />
          </div>
          <span className="eyebrow">Reserva completada</span>
          <h1>Cita confirmada</h1>
          <p>Muchas gracias por su preferencia. Su cita médica fue registrada exitosamente.</p>
          <div className="confirmation-code">
            <small>Código de cita</small>
            <b>ST-250812-0842</b>
          </div>
          <div className="mini-details">
            <span>
              <Icon name="calendar" />
              <small>Fecha</small>
              <b>{date} Ago. 2025</b>
            </span>
            <span>
              <Icon name="clock" />
              <small>Hora</small>
              <b>{time}</b>
            </span>
            <span>
              <Icon name="doctor" />
              <small>Profesional</small>
              <b>{doctor}</b>
            </span>
          </div>
          <div className="info-note">
            <Icon name="mail" />
            <p>Enviamos una copia de la confirmación a su número de celular registrado.</p>
          </div>
          <div className="confirmation-actions">
            <Button variant="secondary" onClick={() => go("appointments")}>
              Ir a mis citas
            </Button>
            <Button icon="download" onClick={download}>
              Descargar ticket
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Modal({
  type,
  onClose,
  onConfirm,
}: {
  type: "cancel" | "reschedule";
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          <Icon name="x" />
        </button>
        <div className={`modal-icon ${type}`}>
          <Icon name={type === "cancel" ? "warning" : "calendar"} />
        </div>
        <h2>{type === "cancel" ? "¿Cancelar esta cita?" : "¿Reprogramar esta cita?"}</h2>
        <p>
          {type === "cancel"
            ? "Esta acción liberará el horario reservado. Podrá agendar una nueva cita cuando lo necesite."
            : "Volverá al calendario para elegir una nueva fecha y hora disponible."}
        </p>
        <div>
          <Button variant="secondary" onClick={onClose}>
            Volver
          </Button>
          <Button variant={type === "cancel" ? "danger" : "primary"} onClick={onConfirm}>
            {type === "cancel" ? "Sí, cancelar cita" : "Elegir nueva fecha"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Appointments({ go }: { go: (s: Screen) => void }) {
  const [modal, setModal] = useState<"cancel" | "reschedule" | null>(null);
  const [cancelled, setCancelled] = useState(false);
  return (
    <>
      <Header go={go} active="appointments" authenticated />
      <main className="appointments-page">
        <div className="appointments-head">
          <div>
            <span>Área del paciente</span>
            <h1>Mis citas médicas</h1>
            <p>Consulte y gestione sus próximas atenciones.</p>
          </div>
        </div>
        {cancelled && (
          <div className="status success">
            <Icon name="check" />
            La cita fue cancelada correctamente.
          </div>
        )}
        <div className="appointments-tabs">
          <button className="active">
            Próximas <span>2</span>
          </button>
          <button>Historial</button>
        </div>
        <div className="appointment-list">
          <article className={cancelled ? "cancelled" : ""}>
            <div className="date-block">
              <b>12</b>
              <span>AGO</span>
              <small>2025</small>
            </div>
            <img src={doctors[0].image} alt="" />
            <div className="appointment-info">
              <span className="status-pill">{cancelled ? "Cancelada" : "Confirmada"}</span>
              <h2>{doctors[0].name}</h2>
              <p>{doctors[0].specialty}</p>
              <div>
                <span>
                  <Icon name="calendar" />
                  Martes, 12 de agosto
                </span>
                <span>
                  <Icon name="clock" />
                  10:30 a. m.
                </span>
                <span>
                  <Icon name="home" />
                  Sede principal
                </span>
              </div>
            </div>
            {!cancelled && (
              <div className="appointment-actions">
                <Button variant="secondary" onClick={() => setModal("reschedule")}>
                  Reprogramar
                </Button>
                <Button variant="ghost" onClick={() => setModal("cancel")}>
                  Cancelar cita
                </Button>
              </div>
            )}
          </article>
          <article>
            <div className="date-block">
              <b>28</b>
              <span>AGO</span>
              <small>2025</small>
            </div>
            <img src={doctors[1].image} alt="" />
            <div className="appointment-info">
              <span className="status-pill">Confirmada</span>
              <h2>{doctors[1].name}</h2>
              <p>{doctors[1].specialty}</p>
              <div>
                <span>
                  <Icon name="calendar" />
                  Jueves, 28 de agosto
                </span>
                <span>
                  <Icon name="clock" />
                  04:30 p. m.
                </span>
                <span>
                  <Icon name="home" />
                  Sede principal
                </span>
              </div>
            </div>
            <div className="appointment-actions">
              <Button variant="secondary" onClick={() => setModal("reschedule")}>
                Reprogramar
              </Button>
              <Button variant="ghost" onClick={() => setModal("cancel")}>
                Cancelar cita
              </Button>
            </div>
          </article>
        </div>
        <Button variant="ghost" onClick={() => go("home")} icon="back">
          Atrás
        </Button>
      </main>
      {modal && (
        <Modal
          type={modal}
          onClose={() => setModal(null)}
          onConfirm={() => {
            if (modal === "cancel") setCancelled(true);
            else go("schedule");
            setModal(null);
          }}
        />
      )}
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div>
        <Brand />
        <p>Cuidamos de usted y su familia con calidad, calidez y compromiso.</p>
      </div>
      <div>
        <b>Atención</b>
        <span>Lun. a sáb. · 7:00 a. m. a 8:00 p. m.</span>
        <span>Av. Enrique Pelach s/n, Abancay, Apurímac.</span>
      </div>
      <div>
        <b>¿Necesita ayuda?</b>
        <span>(062) 51 2345</span>
        <span>citas@hospitalteresita.pe</span>
      </div>
    </footer>
  );
}

export default function App() {
  const initialScreen = getInitialScreen();
  const [screen, setScreen] = useState<Screen>(initialScreen);
  const [authenticated, setAuthenticated] = useState(
    !["home", "register", "login"].includes(initialScreen),
  );
  const [authDestination, setAuthDestination] = useState<Screen>("appointments");
  const [specialty, setSpecialty] = useState("Medicina General");
  const [doctorId, setDoctorId] = useState<number | null>(1);
  const [date, setDate] = useState<number | null>(12);
  const [time, setTime] = useState("10:30 a. m.");
  const [patient, setPatient] = useState({ dni: "", name: "", phone: "" });
  const [method, setMethod] = useState("");
  const doctor = useMemo(() => doctors.find((d) => d.id === doctorId) || doctors[0], [doctorId]);
  const go = (next: Screen) => {
    if (next === "logout") {
      setAuthenticated(false);
      setAuthDestination("appointments");
      setScreen("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    let destination = next;
    if (screen === "home" && next === "doctor" && !authenticated) {
      setAuthDestination("doctor");
      destination = "register";
    } else if (screen === "home" && (next === "login" || next === "register")) {
      setAuthDestination("appointments");
    }
    setScreen(destination);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (screen === "register") return <Register go={go} />;
  if (screen === "login")
    return (
      <Login go={go} destination={authDestination} onAuthenticated={() => setAuthenticated(true)} />
    );
  if (screen === "doctor")
    return (
      <DoctorSelection
        go={go}
        specialty={specialty}
        setSpecialty={setSpecialty}
        selected={doctorId}
        setSelected={setDoctorId}
      />
    );
  if (screen === "schedule")
    return <Schedule go={go} date={date} setDate={setDate} time={time} setTime={setTime} />;
  if (screen === "patient")
    return (
      <Patient
        go={go}
        doctor={doctor}
        specialty={specialty}
        date={date || 12}
        time={time}
        patient={patient}
        setPatient={setPatient}
      />
    );
  if (screen === "payment") return <Payment go={go} method={method} setMethod={setMethod} />;
  if (screen === "summary")
    return (
      <Summary
        go={go}
        doctor={doctor}
        specialty={specialty}
        date={date || 12}
        time={time}
        patient={patient}
      />
    );
  if (screen === "confirmed")
    return (
      <Confirmed
        go={go}
        patient={patient.name || "María Elena Torres"}
        doctor={doctor.name}
        date={date || 12}
        time={time}
      />
    );
  if (screen === "appointments") return <Appointments go={go} />;
  return <Home go={go} authenticated={authenticated} />;
}
