# Auditoría de diseño UX/UI — Hospital Santa Teresita

> Documento independiente. No altera la estructura ni el flujo visual aprobado de la aplicación.

## 1. Objetivo y alcance

Esta auditoría traduce los requisitos de composición, tipografía, color, iconografía y accesibilidad a reglas verificables para las diez interfaces del sistema de citas.

Se mantiene la identidad institucional verde y naranja. Los únicos cambios aplicados al producto fueron ajustes mínimos de color para alcanzar contraste WCAG AA:

- Acento: `#D94D00` → `#CC4800`.
- Texto secundario: `#667970` → `#5F7169`.

La composición, los componentes y la navegación no fueron modificados.

---

## 2. Rejilla base y agrupación por región común

### Rejilla

| Contexto   | Columnas | Canal | Margen exterior | Ancho máximo |
| ---------- | -------: | ----: | --------------: | -----------: |
| Escritorio |       12 | 24 px |           24 px |      1200 px |
| Tablet     |        8 | 16 px |           24 px |       Fluido |
| Móvil      |        4 | 16 px |        16–18 px |       Fluido |

La unidad base es **8 px**. Los valores permitidos son 4 px para microajustes y múltiplos de 8 px para espaciado estructural: 8, 16, 24, 32, 40, 48, 64 y 80 px.

El ritmo vertical utiliza una línea base de **24 px**, igual al interlineado del texto de cuerpo.
Los títulos utilizan interlineados proporcionales de 32, 48 y 72 px. La rejilla permanece invisible
en el resultado final.

### Ley de Región Común

Los elementos relacionados se agrupan dentro de superficies visualmente delimitadas:

1. **Autenticación:** campos, opciones y CTA están dentro de una tarjeta blanca.
2. **Selección médica:** filtro y tarjetas de profesionales pertenecen al mismo contenedor.
3. **Calendario:** calendario y horas comparten una tarjeta, separados por una división interna.
4. **Datos del paciente:** el resumen de cita se presenta antes del formulario y usa una región propia.
5. **Pago:** métodos de pago y resumen económico se separan en dos superficies relacionadas.
6. **Confirmación:** código, datos y acciones se agrupan en una tarjeta central.
7. **Mis citas:** cada reserva es una región independiente con fecha, profesional y acciones.

### Ley de Proximidad

- Etiqueta → campo: **8 px**.
- Icono → etiqueta: **8 px**.
- Campos relacionados: **16 px**.
- Secciones dentro de una tarjeta: **24–32 px**.
- Separación entre tarjetas: **16 px**.
- Separación entre bloques principales: **48–80 px**.

Esto evita que campos de diferentes objetivos parezcan pertenecer al mismo grupo.

---

## 3. Secuencia de lectura visual

### Portada: patrón Z

```text
┌──────────────────────────────────────────────────────────┐
│ 1. Marca                         2. Navegación + CTA     │
│                                                          │
│ 3. Título y explicación          4. Imagen institucional │
│                                                          │
│ 5. Especialidades → médico → acceso al registro         │
└──────────────────────────────────────────────────────────┘
```

- La marca inicia el recorrido en la esquina superior izquierda.
- El CTA naranja cierra la primera línea de lectura.
- El titular principal domina el segundo punto de atención.
- Las especialidades forman el siguiente bloque de decisión.

### Formularios: patrón F

```text
Título y contexto
──────────────────────────────────
Etiqueta
[ Campo de entrada                 ]
Etiqueta
[ Campo de entrada                 ]

[ Acción secundaria ] [ CTA primario ]
```

- El título aparece antes de cualquier control.
- Las etiquetas se alinean a la izquierda.
- El CTA aparece después de completar la secuencia.
- En móvil, la acción primaria ocupa el ancho disponible.

### Flujo de agendamiento

La secuencia es:

1. Indicador de progreso.
2. Título y explicación.
3. Contenido necesario para decidir.
4. Retroalimentación o validación.
5. Acción secundaria a la izquierda.
6. Acción primaria a la derecha.

---

## 4. Tipografía

### Familias

- **Títulos:** Manrope, sans-serif.
- **Interfaz y cuerpo:** DM Sans, sans-serif.

### Escala modular de cuatro niveles

| Nivel | Uso                         | Escritorio |    Móvil |    Peso |
| ----- | --------------------------- | ---------: | -------: | ------: |
| XL    | Título de página/hero       |   42–68 px | 36–40 px | 700–800 |
| L     | Título de sección           |   28–36 px | 26–32 px |     700 |
| M     | Subtítulo/tarjeta/CTA clave |   20–24 px |    20 px | 600–700 |
| S     | Cuerpo y controles          |   16–18 px |    16 px | 400–600 |

El cuerpo nunca debe bajar de **16 px**. Los botones principales de mayor relevancia deben usar **20 px** cuando el espacio lo permita; en navegación compacta se admite 16 px con altura táctil mínima de 44 px.

### Reglas de legibilidad

- Interlineado de cuerpo: 1.5–1.7.
- Longitud de línea recomendada: 45–75 caracteres.
- No usar mayúsculas sostenidas en párrafos.
- No depender únicamente del peso para diferenciar niveles.

---

## 5. Paleta 60-30-10

### 60% — Fondo neutro

- `#F3F7F5`
- Uso: fondo general, respiración visual y separación entre regiones.

### 30% — Superficie

- `#FFFFFF`
- Uso: tarjetas, formularios, calendarios, modales y resúmenes.

### 10% — Acento

- `#CC4800`
- Uso: CTA principal, énfasis y puntos decisivos.
- El verde `#076B3B` se conserva como color institucional y semántico para navegación, selección y éxito.

### Regla de aplicación

El naranja no se usa para grandes superficies. Su función es señalar la acción principal y mantenerla reconocible incluso al desenfocar la interfaz.

---

## 6. Verificación WCAG

Contrastes calculados con luminancia relativa WCAG 2.x:

| Primer plano         | Fondo                  |    Relación | Resultado         |
| -------------------- | ---------------------- | ----------: | ----------------- |
| Blanco `#FFFFFF`     | Acento `#CC4800`       |  **4.67:1** | AA texto normal   |
| Blanco `#FFFFFF`     | Verde `#076B3B`        |  **6.61:1** | AA; próximo a AAA |
| Blanco `#FFFFFF`     | Verde oscuro `#04532E` |  **9.20:1** | AAA               |
| Texto `#17332A`      | Fondo `#F3F7F5`        | **12.59:1** | AAA               |
| Secundario `#5F7169` | Fondo `#F3F7F5`        |  **4.80:1** | AA                |
| Texto `#17332A`      | Superficie blanca      | **13.61:1** | AAA               |
| Verde `#076B3B`      | Verde claro `#E9F5EF`  |  **5.91:1** | AA                |

### Resultado

- Todos los pares de texto principales alcanzan **AA (≥ 4.5:1)**.
- Los textos estructurales principales sobre fondo neutro o blanco alcanzan **AAA (≥ 7:1)**.
- El CTA naranja alcanza AA sin abandonar el color institucional.

---

## 7. Iconografía y controles

### Icono + etiqueta

Se conserva texto en las acciones importantes y el icono funciona como refuerzo:

- Calendario + “Agendar cita”.
- Flecha + “Continuar”.
- Escudo + “Datos protegidos”.
- Advertencia + mensaje de error.
- Descarga + “Descargar ticket”.
- Reloj + hora.

No se utilizan iconos sin etiqueta cuando la acción puede ser ambigua.

### Dimensiones

- Icono estándar: 16–20 px.
- Icono destacado: 24–42 px.
- Separación icono/label: 8 px.
- Padding de tarjeta: 16, 24 o 32 px.
- Altura mínima de control: 44–50 px.
- Área táctil mínima: 44 × 44 px.

### Mensajes accesibles

Los mensajes de error y alerta deben tener siempre:

1. Icono de advertencia.
2. Texto explicativo y accionable.
3. Borde visible.
4. Fondo tonal.
5. Color con contraste suficiente.

Ejemplo:

```text
⚠ Ingrese un DNI válido de 8 dígitos.
```

El color nunca es el único indicador del estado.

---

## 8. Prueba de desenfoque

Se agregó una página sencilla e independiente en `/auditoria.html`, construida con la misma
cabecera, tarjetas, tipografía, paleta y componentes visuales del sistema principal.

### Cómo activarlo

Abrir `/auditoria.html` en una pestaña nueva y pulsar **Aplicar blur 8 px**. El filtro se aplica
únicamente a la muestra de prueba:

```css
filter: blur(8px);
```

Para regresar a la muestra normal, pulsar **Quitar desenfoque**.

### Verificación completa de ambas interfaces

Ambas experiencias usan los mismos tokens de color, tipografía, radios, sombras y escala de
espaciado. La fuente canónica es `src/design-tokens.css` y su copia pública
`hospital-design-tokens.css` alimenta la página independiente.

Para aplicar blur de 8 px a la interfaz completa:

```text
/?audit=blur
/auditoria.html?audit=blur
```

Estas rutas son únicamente de auditoría y no modifican la experiencia normal.

Cada una de las diez interfaces puede abrirse directamente con los parámetros `screen` y
`audit=blur`. Los accesos están disponibles dentro de la sección **Prueba de desenfoque** de
`/auditoria.html`.

### Visualización de la rejilla base

El hero de la pantalla principal utiliza una rejilla real de 12 columnas con canales de 24 px:

- Contenido textual: columnas 1–6.
- Imagen institucional: columnas 7–12.
- Margen exterior: 24 px.

La rejilla permanece oculta en el uso normal. Para visualizarla sobre el diseño Navegador:

```text
/?grid=show
```

También puede abrirse desde el botón **Ver rejilla del Navegador** en `/auditoria.html`.

### Lista de verificación

#### ¿La acción primaria continúa destacando?

**Sí.** El CTA usa naranja de alto contraste y no compite con otras superficies extensas del mismo color. Su masa visual se mantiene reconocible con blur.

#### ¿Los bloques se perciben como regiones comunes?

**Sí.** Las tarjetas blancas contrastan con el fondo neutro. Los bordes, radios, sombras suaves y espacios de 24–32 px mantienen agrupados formularios, calendarios y resúmenes.

#### ¿La interfaz luce plana?

**No.** Existen tres niveles claros:

1. Fondo neutro.
2. Superficies blancas.
3. CTA y estados de alto contraste.

#### ¿La interfaz luce sobrecargada?

**No en escritorio.** El espacio blanco separa las tareas. En móvil se usa una sola columna para evitar competencia horizontal.

### Ajustes derivados de la auditoría

- Se oscureció el naranja de `#D94D00` a `#CC4800` para superar 4.5:1.
- Se oscureció el texto secundario de `#667970` a `#5F7169`.
- Se mantiene un solo CTA dominante por región.
- Los errores conservan icono, borde y explicación.
- Las regiones funcionales usan separación mínima de 24 px.

---

## 9. Criterios de aceptación

- [x] Rejilla responsive definida.
- [x] Campos relacionados agrupados en tarjetas.
- [x] Lectura Z para portada y F para formularios.
- [x] Escala tipográfica de cuatro niveles.
- [x] Cuerpo base mínimo de 16 px.
- [x] Paleta 60-30-10 documentada.
- [x] Contrastes principales iguales o superiores a 4.5:1.
- [x] Iconos acompañados de etiquetas en acciones relevantes.
- [x] Espaciado basado en múltiplos de 8 px.
- [x] Errores con redundancia visual.
- [x] Modo de blur de 8 px disponible sin afectar la interfaz normal.
- [x] Resultados y ajustes documentados.
