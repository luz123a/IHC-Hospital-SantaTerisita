# Backend de IA (Gemini) — Hospital Santa Teresita

Servidor Node/Express que guarda la API key de Gemini y expone 4 endpoints al frontend.

## Puesta en marcha
1. Cree la clave en https://aistudio.google.com/apikey
2. `cp .env.example .env` y pegue la clave en `GEMINI_API_KEY`
3. Terminal 1: `pnpm server`  (http://localhost:3001)
4. Terminal 2: `pnpm dev`     (Vite redirige `/api` al backend)
   Atajo: `pnpm dev:all`
Para probar la interfaz sin clave: `GEMINI_MOCK=1 pnpm server`.

## Endpoints
| Método | Ruta | Body | Respuesta |
|---|---|---|---|
| GET | `/api/health` | – | estado y modelo |
| POST | `/api/ia/leer-receta` | `{imagen (data URL base64), idioma?}` | `{texto, aviso, motor}` |
| POST | `/api/ia/explicar-receta` | `{texto, idioma}` | `{respuesta, aviso}` |
| POST | `/api/ia/sugerir-especialidad` | `{sintomas, especialidades[], idioma}` | `{especialidad, motivo, urgencia, aviso}` |
| POST | `/api/ia/asistente` | `{mensaje, idioma, historial?}` | `{respuesta, aviso}` |

`idioma`: `es` | `qu` | `en`.

## Decisiones de seguridad
- La clave solo está en el servidor (`.env`, ignorado por git); el navegador nunca la ve.
- Límite de 20 solicitudes/min por IP, cuerpo máx. 20 KB (8 MB solo en `/api/ia/leer-receta` para imágenes), texto saneado y recortado.
- Prompts de sistema: la IA no diagnostica ni receta, deriva a Emergencias ante señales de alarma
  y trata el texto del paciente/receta como datos (mitiga prompt injection).
- La sugerencia de especialidad usa salida JSON con esquema y se valida contra la lista cerrada.
- No se registran en consola los textos médicos del paciente.
- Producción: configure `CORS_ORIGINS`, ponga HTTPS delante y no suba `.env`.
