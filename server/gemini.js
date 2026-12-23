// Cliente mínimo de la API REST de Gemini (sin SDK). La clave NUNCA sale del servidor.
const BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export function geminiConfig() {
  return {
    apiKey: process.env.GEMINI_API_KEY || "",
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    mock: process.env.GEMINI_MOCK === "1",
    timeoutMs: Number(process.env.GEMINI_TIMEOUT_MS || 20000),
  };
}

/**
 * @param {{system:string, contents:Array, schema?:object, temperature?:number, maxOutputTokens?:number, timeoutMs?:number}} opts
 * @returns {Promise<string>} texto (o JSON en string si se envía schema)
 */
export async function generate({ system, contents, schema, temperature = 0.3, maxOutputTokens = 700, timeoutMs: customTimeout }) {
  const { apiKey, model, timeoutMs: defaultTimeout } = geminiConfig();
  const timeoutMs = customTimeout ?? defaultTimeout;
  if (!apiKey) throw Object.assign(new Error("GEMINI_API_KEY no configurada"), { status: 503, code: "NO_API_KEY" });

  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens,
      ...(schema ? { responseMimeType: "application/json", responseSchema: schema } : {}),
    },
    // Salud: filtros de seguridad en el umbral por defecto de Google.
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${BASE}/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[gemini] HTTP", res.status, detail.slice(0, 300));
      throw Object.assign(new Error("Error del servicio de IA"), { status: res.status === 429 ? 429 : 502, code: "UPSTREAM" });
    }
    const data = await res.json();
    const cand = data?.candidates?.[0];
    const text = cand?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
    if (!text) {
      const why = data?.promptFeedback?.blockReason || cand?.finishReason || "VACIO";
      throw Object.assign(new Error(`La IA no devolvió contenido (${why})`), { status: 422, code: "EMPTY" });
    }
    return text;
  } catch (e) {
    if (e.code === "UPSTREAM" || e.code === "EMPTY") throw e;
    if (e.name !== "AbortError") { console.error("[gemini] red:", e.cause?.code || e.message); throw Object.assign(new Error("No se pudo contactar al servicio de IA"), { status: 502, code: "NETWORK" }); }
    if (e.name === "AbortError") throw Object.assign(new Error("Tiempo de espera agotado"), { status: 504, code: "TIMEOUT" });
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
