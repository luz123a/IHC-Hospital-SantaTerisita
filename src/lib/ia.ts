// Cliente del backend de IA (Gemini). La API key vive solo en el servidor.
const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export type Idioma = "es" | "qu" | "en";
export type Sugerencia = { especialidad: string; motivo: string; urgencia: "rutina" | "pronto" | "emergencia"; aviso: string };

async function post<T>(ruta: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/ia/${ruta}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No se pudo conectar con el servidor de IA.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "El servicio de IA no respondió.");
  return data as T;
}

export const leerReceta = (imagen: string, idioma: Idioma) => post<{ texto: string; aviso: string; motor?: string }>("leer-receta", { imagen, idioma });
export const explicarReceta = (texto: string, idioma: Idioma) => post<{ respuesta: string; aviso: string }>("explicar-receta", { texto, idioma });
export const sugerirEspecialidad = (sintomas: string, especialidades: string[], idioma: Idioma) => post<Sugerencia>("sugerir-especialidad", { sintomas, especialidades, idioma });
export const preguntarAsistente = (mensaje: string, idioma: Idioma, historial: { rol: "usuario" | "ia"; texto: string }[] = []) => post<{ respuesta: string; aviso: string }>("asistente", { mensaje, idioma, historial });
