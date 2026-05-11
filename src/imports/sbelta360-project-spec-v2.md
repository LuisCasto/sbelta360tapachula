# Sbelta 360 — Especificación de Proyecto Web
### Versión 2.0 — Diseño Editorial Minimalista con Animaciones
*Documento de diseño y arquitectura para traducción a Figma*

---

## CHANGELOG v1 → v2

| Área | v1 | v2 |
|------|----|----|
| Estética general | Clínica tradicional, cards con sombra, rosa abundante | Editorial minimalista oscuro/claro, espacio negativo, rosa como acento preciso |
| Tipografía | Playfair Display + DM Sans | **Cormorant Garamond** (display) + **Inter** (UI) — más refinado, menos decorativo |
| Fondo Hero | Gradiente rosa → blanco | Fondo casi negro (`#0F0F0F`) con foto de alta calidad y texto blanco grande |
| Animaciones | Fade básico, hover states | Marquee de texto horizontal, reveal de texto por línea, parallax sutil, números contando |
| Cards de servicios | Grid 3 cols con sombra | Grid horizontal tipo "módulos indexados" con número + título + descripción, sin sombras |
| CTA principal | Botón rosa redondeado | Botón píldora minimalista, borde blanco en fondos oscuros, borde rosa en fondos claros |
| Sección de texto largo | No existía | Nueva sección `<ManifiestoTexto />` con texto grande que "escribe" al hacer scroll |
| Footer | Gris oscuro estándar | Negro total con logo grande tipográfico (como IntegratedBio), ocupa todo el ancho |

---

## 1. Visión General del Proyecto

**Nombre:** Sbelta 360 — Sitio Web Institucional v2  
**Stack:** React 18 + Tailwind CSS 3 + Framer Motion  
**Objetivo:** Posicionar Sbelta 360 como la clínica de transformación de peso más sofisticada y confiable de Mérida, con una presencia digital que comunique autoridad médica, calidez humana y modernidad sin excesos visuales.

### Esencia de la marca (actualizada)

Sbelta 360 es una **franquicia médica con base en EE.UU.**, operando en México con médicos certificados. Su diferenciador es la combinación de tecnología farmacológica de punta (Tirzepatida) con un enfoque holístico de largo plazo. El sitio habla directamente a mujeres que ya han intentado otras soluciones y buscan algo que funcione de verdad, con respaldo científico y acompañamiento real.

**Tono de voz:**
- Cercano, empático, en español
- Habla de "tú" a la candidata — no es paciente, es protagonista
- Sin tecnicismos excesivos, pero con credibilidad médica presente
- Mensaje: *"Esto no es fuerza de voluntad. Esto es ciencia."*

---

## 2. Sistema de Diseño

### 2.1 Paleta de Colores

```js
// tailwind.config.js
colors: {
  // Fondos principales
  'ink':        '#0A0A0A',   // Negro profundo — hero, footer
  'surface':    '#F7F4F2',   // Blanco cálido — secciones claras
  'surface-2':  '#EDEBE8',   // Gris cálido muy suave — secciones alternadas

  // Acento de marca
  'rose':       '#D63384',   // Rosa primario — CTAs, highlights, iconos
  'rose-light': '#FDF0F5',   // Rosa fondos
  'rose-dark':  '#9C1F5E',   // Rosa oscuro — hover states

  // Texto
  'text-primary':   '#0A0A0A',
  'text-secondary': '#6B6B6B',
  'text-inverted':  '#F7F4F2',
  'text-muted':     '#999999',
}
```

**Regla de uso del color:**
- Secciones oscuras (`ink`): texto blanco/surface, CTA con borde blanco
- Secciones claras (`surface`): texto oscuro, CTA rosa
- El rosa **nunca** es fondo de sección completa — solo en badges, botones, subrayados y acentos

### 2.2 Tipografía

```js
fontFamily: {
  display: ['"Cormorant Garamond"', 'serif'],   // Títulos grandes, editorial
  body:    ['"Inter"', 'sans-serif'],            // UI, cuerpo, labels
  mono:    ['"JetBrains Mono"', 'monospace'],    // Números, datos, índices
}
```

**Escala tipográfica:**

| Token | Fuente | Tamaño desktop | Uso |
|-------|--------|----------------|-----|
| `text-hero` | Cormorant Garamond | 80–96px / `font-light` | H1 del hero |
| `text-display` | Cormorant Garamond | 56–64px / `font-light` | H2 de secciones |
| `text-manifesto` | Cormorant Garamond | 40–48px / `font-light italic` | Sección de manifiesto |
| `text-headline` | Inter | 24px / `font-semibold` | Títulos de cards |
| `text-body` | Inter | 16px / `font-normal` | Párrafos |
| `text-label` | Inter | 11px / `uppercase tracking-[0.2em]` | Eyebrows, labels |
| `text-index` | JetBrains Mono | 12px | Números de índice (01, 02...) |

### 2.3 Espaciado y Layout

- **Max-width del contenido:** `max-w-[1200px] mx-auto px-6 lg:px-12`
- **Padding vertical de secciones:** `py-24 lg:py-32` — secciones muy aireadas
- **Grid sistema:** 12 columnas, con `gap-8` estándar
- Mucho espacio negativo — el "vacío" es un elemento de diseño deliberado

### 2.4 Bordes y Superficies

- Sin sombras (`box-shadow`) salvo excepciones mínimas
- Separadores de sección: línea de 1px en `border-t border-surface-2` o en `border-t border-white/10` en fondos oscuros
- Bordes de cards: `border border-surface-2` o `border border-white/10` — nunca elevación con sombra

---

## 3. Arquitectura de Páginas (actualizada)

SPA de scroll continuo. Secciones en orden:

1. `<Navbar />`
2. `<Hero />` — Fondo oscuro, texto hero blanco grande
3. `<ManifiestoTexto />` — Texto editorial grande, fondo claro *(nueva)*
4. `<QuienesSomos />` — Split 50/50, fondo oscuro *(invertido)*
5. `<Servicios />` — Grid indexado, fondo claro
6. `<Marquee />` — Banda de texto en movimiento *(nueva)*
7. `<ComoFunciona />` — Steps numerados, fondo claro
8. `<Testimonios />` — Grid editorial, fondo oscuro *(invertido)*
9. `<Credibilidad />` — Logos, stats, franquicia EE.UU. *(nueva)*
10. `<Localizacion />` — Mapa + contacto, fondo claro
11. `<AgendarCita />` — Formulario de lead capture, fondo oscuro prominente
12. `<Footer />` — Negro total, logo tipográfico gigante

---

## 4. Componentes — Descripción Detallada

---

### 4.1 `<Navbar />`

**Estética:** Ultrafina. Maximalismo de lo mínimo.

**Comportamiento:**
- `position: fixed`, `z-50`
- Fondo: `bg-transparent` inicial → `bg-ink/90 backdrop-blur-md` al hacer scroll (sobre fondos oscuros) o `bg-surface/90 backdrop-blur-md` (sobre fondos claros)
- Transición de color del texto: blanco → oscuro dependiendo de sección activa (Intersection Observer)
- Altura: `h-14` — muy delgada

**Contenido:**
- Logo izquierda: logotipo SVG de Sbelta 360 (versión blanca y versión oscura, se intercambia con JS)
- Links centro/derecha: `Nosotras · Tratamientos · Resultados · Contacto`
  - Tipografía: Inter, 13px, letter-spacing leve
  - Sin subrayado en hover — solo `opacity-60 → opacity-100`
- Botón CTA derecha: `"Agendar cita"` — pastilla pequeña, `border border-current rounded-full px-4 py-1.5 text-sm`
  - Hereda el color del texto (blanco en fondos oscuros, oscuro en fondos claros)
  - `hover:bg-rose hover:border-rose hover:text-white transition-all duration-300`
- Mobile: hamburger minimalista (solo 2 líneas horizontales, sin ícono elaborado). Menú overlay full-screen negro.

---

### 4.2 `<Hero />`

**Fondo:** `bg-ink` — negro profundo. Foto de mujer de cuerpo entero, de alta calidad, posicionada a la derecha como elemento flotante. La foto puede tener un tratamiento de color con `mix-blend-mode: luminosity` o similar para integrarla al fondo oscuro.

**Layout:**
- Full height: `min-h-screen`
- Texto posicionado en la mitad izquierda inferior (no centrado verticalmente — pegado a la parte baja-izquierda, con `pb-20`)
- Imagen de persona: `absolute right-0 bottom-0 h-[85vh]` — ocupa gran parte de la pantalla

**Contenido (de arriba a abajo, izquierda):**

1. Label pequeño: `"MÉRIDA, YUCATÁN · CLÍNICA MÉDICA"` — Inter 11px, uppercase, letter-spacing, `text-rose`
2. H1 gigante (Cormorant Garamond, 80–96px, `font-light`, blanco, interlineado 1.05):
   ```
   Transforma
   tu cuerpo.
   Transforma
   tu vida.
   ```
   *Animación de entrada: cada línea hace `reveal` de abajo hacia arriba con `overflow-hidden` + `translateY(100%) → 0`, con stagger de 100ms entre líneas*

3. Párrafo corto (Inter, 16px, `text-white/60`, max-width 380px):
   > "Tratamiento médico personalizado con Tirzepatida. Respaldo científico. Acompañamiento real."

4. Dos botones en fila:
   - Primario: `"Agenda tu consulta"` — `border border-white rounded-full px-6 py-3 text-white hover:bg-white hover:text-ink transition`
   - Secundario: `"Ver tratamientos →"` — solo texto, `text-white/50 hover:text-white`, sin borde

5. Línea divisora `border-t border-white/10 mt-12 pt-6` con 3 stats en fila:
   - `"360°"` — Enfoque integral
   - `"Fda Approved"` — Tirzepatida certificada
   - `"EE.UU. + MX"` — Franquicia internacional
   - Tipografía stats: número en Cormorant Garamond 28px blanco, label en Inter 11px `text-white/40`

**Elemento decorativo:** Una línea fina vertical (`border-l border-white/10 h-32`) en algún punto de la composición, como guiño a los separadores de IntegratedBio.

---

### 4.3 `<ManifiestoTexto />` *(nueva sección)*

**Inspiración directa:** La sección de IntegratedBio con texto grande editorial en dos tonos (negro y gris).

**Fondo:** `bg-surface` — blanco cálido.
**Padding:** `py-32 lg:py-48` — muy generoso.

**Layout:** Columna única centrada. Max-width `max-w-4xl`.

**Contenido:**

Texto grande (Cormorant Garamond, 40–48px, `font-light`, interlineado 1.3):

```
A través de la combinación de
medicina de precisión y
acompañamiento humano real,
desbloqueamos una nueva forma
de perder peso — para siempre.
```

**Tratamiento visual clave:** Las palabras de acento ("medicina de precisión", "acompañamiento humano real", "perder peso — para siempre") están en `text-ink` (negras, peso completo). El resto del texto está en `text-text-secondary` (gris). Mismo patrón que IntegratedBio.

**Animación:** Al hacer scroll y entrar al viewport, cada línea hace fade-in con stagger de 80ms usando `framer-motion` `variants` con `staggerChildren`.

**Debajo del texto:** Un botón discreto `"Conoce el método →"` en Inter 14px, `text-rose`, sin fondo.

---

### 4.4 `<QuienesSomos />`

**Fondo:** `bg-ink` — oscuro. (Alternancia deliberada: claro → oscuro → claro)

**Layout:** Split 50/50 en desktop. Imagen izquierda, texto derecha. En mobile: imagen arriba, texto abajo.

**Imagen:**
- Foto de médico o equipo médico en consulta — cálida, no fría
- Tratamiento: imagen en blanco y negro o duotono rosa/negro para cohesión con el fondo oscuro
- Sin border-radius — imagen a sangre (`object-cover h-full`)
- La imagen ocupa todo el alto de la sección sin márgenes

**Texto (columna derecha, `p-16 lg:p-24`):**
- Eyebrow: `"01 — QUIÉNES SOMOS"` — Inter 11px, `text-rose`, uppercase
- H2 (Cormorant Garamond, 48px, blanco):
  > "Más que una clínica.  
  > Un sistema probado."
- Párrafo (Inter 16px, `text-white/60`):
  > "Somos parte de una franquicia médica con base en Estados Unidos, operando en México con estándares internacionales. Nuestros médicos están certificados y especializados en el tratamiento del sobrepeso con las herramientas más avanzadas disponibles hoy."
- Lista de diferenciadores — sin íconos de check convencionales. En su lugar, línea vertical izquierda en rosa (`border-l-2 border-rose pl-4`):
  - Médicos certificados en obesología
  - Tirzepatida — el medicamento más efectivo aprobado hoy
  - Franquicia con respaldo internacional EE.UU.
  - Seguimiento continuo, no solo prescripción
- CTA: `"Conoce al equipo →"` — Inter 14px, `text-white/50 hover:text-white`

---

### 4.5 `<Servicios />`

**Fondo:** `bg-surface`

**Layout:** Columna única en la parte superior (header), seguido de un **grid indexado** estilo lista editorial. No son cards visuales convencionales — son filas con separadores.

**Header:**
- Eyebrow: `"02 — TRATAMIENTOS"`
- H2: `"Soluciones médicas para cada etapa"`

**Grid de servicios — formato lista con índice:**

Cada servicio es una fila horizontal (`grid grid-cols-[80px_1fr_auto]`) con:
- Columna 1: Número de índice — `"01"`, `"02"`, `"03"`, `"04"` — JetBrains Mono, 13px, `text-text-muted`
- Columna 2: Nombre del servicio en Inter 20px `font-medium` + descripción corta debajo en Inter 14px `text-text-secondary`
- Columna 3: Badge de estado o tag — ej. `"Disponible"`, `"Más popular"`, `"Nuevo"` — pastilla pequeña con borde

Separado cada fila por `border-t border-surface-2`.

**Al hacer hover en una fila:** La fila entera hace `bg-rose-light` con transición suave, y el número se colorea en rosa.

**Servicios:**

| # | Nombre | Descripción | Tag |
|---|--------|-------------|-----|
| 01 | Tirzepatida | Medicamento inyectable de nueva generación que regula el apetito y mejora el metabolismo. El más efectivo disponible hoy. | `Más efectivo` |
| 02 | Consulta Médica Inicial | Evaluación completa: historial, composición corporal, análisis de laboratorio y plan personalizado. | `Primer paso` |
| 03 | Seguimiento Integral | Ajuste de dosis, control de avances, soporte nutricional y psicológico durante todo el proceso. | `Incluido` |
| 04 | Plan de Estilo de Vida | Nutrición, hábitos y bienestar: el complemento que hace que los resultados sean permanentes. | `360°` |

**Debajo del grid:** Una nota aclaratoria en Inter 13px `text-text-muted`:
> "Todos los tratamientos son supervisados por médicos certificados. Los resultados varían según cada candidata."

---

### 4.6 `<Marquee />` *(nueva sección)*

**Descripción:** Banda horizontal de scroll infinito (como ticker) que corre de derecha a izquierda continuamente. Ocupa el ancho total de la pantalla. Alto: `h-16` aproximadamente.

**Fondo:** `bg-rose` — el único uso de rosa como fondo en todo el sitio. Hace de separador visual impactante entre secciones.

**Contenido del ticker (repetido N veces):**
```
Tirzepatida · Médicos Certificados · Resultados Reales · 
Mérida Yucatán · Franquicia EE.UU. · Transformación 360° · 
Sin Efecto Rebote · Primera Consulta ·
```

**Tipografía:** Inter 14px, uppercase, `font-medium`, `text-white`, letter-spacing amplio.

**Separadores entre textos:** Punto mediano `·` o una pequeña estrella/rombo.

**Implementación:** CSS puro con `@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }` aplicado a un contenedor duplicado del contenido.

---

### 4.7 `<ComoFunciona />`

**Fondo:** `bg-surface`

**Layout:** Steps en formato de acordeón o tabs numerados (no timeline horizontal). Cada step se expande al hacer click/hover mostrando más detalle.

**Header:**
- Eyebrow: `"03 — EL PROCESO"`
- H2: `"De la consulta a tu transformación"`

**Steps — formato acordeón:**

Cada step es una fila expandible:
- Número grande como fondo decorativo (`"01"` en Cormorant Garamond, 120px, `text-surface-2`, `absolute` detrás del texto)
- Título del step en Inter 18px `font-medium`
- Al expandir: descripción + ícono ilustrativo + estimado de tiempo

Steps:
1. **Agenda tu primera consulta** — *Elige fecha y horario en línea o por WhatsApp. Sin costo inicial.*
2. **Evaluación médica completa** — *Tu médico analiza tu historial, composición corporal y objetivos. Nos tomamos el tiempo necesario.*
3. **Tu plan personalizado** — *Diseñamos un protocolo médico hecho para ti. Dosis de Tirzepatida, nutrición y metas claras.*
4. **Acompañamiento continuo** — *No estás sola. Seguimiento semanal, ajustes y celebración de cada logro.*

**Animación:** El número decorativo de fondo hace `opacity: 0 → 1` y `scale: 0.8 → 1` al expandir cada step.

---

### 4.8 `<Testimonios />`

**Fondo:** `bg-ink` — oscuro.

**Layout:** Diferente al convencional. Inspirado en IntegratedBio: las citas son grandes y tipográficas, no pequeñas cards.

**Header:**
- Eyebrow: `"04 — RESULTADOS"`
- H2 (blanco): `"Historias reales. Sin filtros."`

**Formato de testimonios:**

Una gran cita en primer plano (Cormorant Garamond, 32–40px, italic, blanco), acompañada de:
- Nombre e inicial del apellido: `"Ana R."` — Inter 14px `text-white/50`
- Ciudad: `"Mérida, Yucatán"` — Inter 12px `text-rose`
- Badge de resultado: `"−22 kg · 6 meses"` — pastilla con borde en `border-white/20`

Navegación entre 3–4 testimonios con flechas minimalistas `←` `→` en Inter. Sin puntos de paginación.

**Animación de transición entre testimonios:** `opacity: 1 → 0 → 1` con `translateY(-8px → 0)`, duración 400ms.

---

### 4.9 `<Credibilidad />` *(nueva sección)*

**Fondo:** `bg-surface`

**Propósito:** Comunicar confianza y legitimidad de la franquicia.

**Layout:** Dos zonas.

**Zona superior — Números contadores (3–4 stats):**

Cada stat: número grande animado + descripción. Número hace counting animation al entrar al viewport.

| Número | Descripción |
|--------|-------------|
| `+500` | Pacientes tratadas |
| `89%` | Alcanzan su meta de peso |
| `FDA` | Medicamento aprobado |
| `EE.UU.` | Franquicia certificada |

Tipografía stats: Cormorant Garamond 64px `font-light` para el número, Inter 13px `text-text-secondary` para la descripción. Separados por líneas verticales `border-r border-surface-2`.

**Zona inferior — Logos/Badges:**
- Logo o texto de la franquicia estadounidense (si aplica)
- Iconografía de "Médicos Certificados", "Tecnología FDA Approved", "Franquicia Internacional"
- Sin sombras — íconos lineales en `text-text-muted`

---

### 4.10 `<Localizacion />`

**Fondo:** `bg-surface`

**Layout:** Split 50/50. Texto izquierda, mapa derecha.

**Eyebrow:** `"05 — ENCUÉNTRANOS"`
**H2:** `"Estamos en Mérida, Yucatán"`

**Información de contacto:**
- Dirección — `[completar con dirección real]`
- Teléfono / WhatsApp — `[completar]`
- Correo — `[completar]`
- Horarios:
  - Lunes – Viernes: 9:00 – 19:00
  - Sábados: 9:00 – 14:00

**Tratamiento visual de la lista:**
Cada dato en dos líneas: label arriba en Inter 11px uppercase `text-text-muted`, valor abajo en Inter 16px `text-text-primary`. Separados por `border-t border-surface-2 py-4`.

**Botones debajo:**
- `"Abrir en Google Maps"` — botón con borde
- `"Escribir por WhatsApp"` — botón con borde + ícono pequeño de WhatsApp

**Mapa (columna derecha):**
- Google Maps iframe
- Sin border-radius — a sangre en la columna
- Estilo del mapa: idealmente custom style oscuro/gris para cohesión visual (`mapStyles` con colores desaturados)

---

### 4.11 `<AgendarCita />`

**Fondo:** `bg-ink` — oscuro. Sección de alta prioridad.

**Propósito:** Captura de leads. Esta es la sección más importante en términos de conversión.

**Layout:** Split en desktop. Izquierda: copy persuasivo. Derecha: formulario.

**Copy izquierda:**
- Eyebrow: `"06 — PRIMER PASO"` en rosa
- H2 (Cormorant Garamond, 56px, blanco):
  > "¿Eres candidata  
  > para Sbelta 360?"
- Párrafo (Inter 16px, `text-white/60`):
  > "Miles de mujeres ya tomaron la decisión. Un médico especialista revisará tu caso y te dirá si eres candidata para nuestro programa — sin compromiso."
- 3 puntos de validación con ícono checkmark rosa:
  - Sin costo la primera evaluación
  - Respuesta en menos de 24 horas
  - Médico certificado asignado a tu caso

**Formulario derecha:**
- Fondo: `bg-white/5 border border-white/10 rounded-2xl p-8` — glassmorphism sutil
- Campos (inputs con `bg-transparent border-b border-white/20 text-white placeholder:text-white/30 focus:border-rose outline-none py-3`):
  - Nombre completo
  - Teléfono / WhatsApp `*`
  - Correo electrónico
  - `select`: ¿Cuál es tu objetivo? (Perder peso, Mantener peso, Mejorar salud general, Otro)
  - `select`: ¿Cómo nos conociste? (Instagram, Recomendación, Google, Otro)
- Botón submit: `"Quiero saber si soy candidata"` — fondo rosa, redondeado, ancho completo, Inter 15px `font-medium`
- Texto legal debajo: Inter 11px `text-white/30`:
  > "Tu información es privada y confidencial. Un asesor te contactará pronto."
- Separador `o` + botón alternativo: `"Escríbenos por WhatsApp"` con ícono

---

### 4.12 `<Footer />`

**Inspiración directa:** Footer de IntegratedBio — nombre de la empresa gigante tipográfico.

**Fondo:** `bg-[#050505]` — negro total.

**Zona superior:**
- 3 columnas en Inter 13px `text-white/40`:
  - Col 1: Links de navegación
  - Col 2: Contacto (dirección, tel, email)
  - Col 3: RRSS (Instagram, Facebook, TikTok) + nota legal breve
- `border-b border-white/10 pb-16`

**Zona inferior — El elemento de impacto:**
- Nombre `"Sbelta 360"` en Cormorant Garamond, enorme, ocupa casi todo el ancho disponible
- Tamaño: `text-[clamp(60px,10vw,160px)]` — responsive y gigante
- `font-light`, `text-white/10` — casi invisible, solo perceptible
- Debajo del nombre: `"© 2026 Sbelta 360. Todos los derechos reservados."` en Inter 11px `text-white/30`

---

## 5. Sistema de Animaciones Detallado

### 5.1 Animaciones de Entrada (Scroll-triggered)

Usar `framer-motion` con `useInView` o `whileInView`:

```jsx
// Variante base para reveal de elementos
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}

// Para listas con stagger
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}
```

**Elementos con `fadeUp`:**
- Todos los `<SectionHeader />`
- Párrafos de cuerpo
- Cada fila del grid de servicios (stagger 0.06s)
- Botones

**Elementos con reveal de texto (línea por línea):**
- H1 del Hero
- Texto del `<ManifiestoTexto />`
- H2 de `<AgendarCita />`

```jsx
// Cada línea va en un div con overflow-hidden
// El texto hijo hace translateY(100% → 0)
const lineReveal = {
  hidden: { y: '100%' },
  visible: { y: '0%', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}
```

### 5.2 Animaciones de Hover

| Elemento | Animación |
|----------|-----------|
| Filas de servicios | `background: transparent → rose-light`, número → rosa |
| Botones primarios | `scale: 1 → 1.02`, `brightness: 1 → 1.05` |
| Links de navegación | `opacity: 0.5 → 1` |
| Cards de testimonios | Sin hover (son editoriales, no interactivos) |
| Fila de steps | `→ icono aparece` con fade-in |

### 5.3 Animación Navbar

```jsx
// useEffect con scroll listener
const [scrolled, setScrolled] = useState(false)
// scrolled=false: bg-transparent, text-white
// scrolled=true: bg-ink/90 backdrop-blur-md, text-white
// Cambio de logo: dark ↔ light según sección activa (Intersection Observer)
```

### 5.4 Contadores animados (sección Credibilidad)

```jsx
// useCountUp hook custom:
// Al entrar al viewport, el número hace counting de 0 → valor final
// Duración: 1.5s, ease-out
// Ej: 0 → 500 para "+500 pacientes"
```

### 5.5 Marquee

```css
@keyframes marquee {
  from { transform: translateX(0) }
  to   { transform: translateX(-50%) }
}
.marquee-track {
  animation: marquee 20s linear infinite;
  display: flex;
  width: max-content;
}
/* Pausa al hover */
.marquee-track:hover { animation-play-state: paused; }
```

---

## 6. Componentes Reutilizables (actualizados)

### `<SectionHeader eyebrow index title subtitle align />`

- `eyebrow`: string — ej. `"02 — TRATAMIENTOS"`
- `index`: número opcional para mostrar en fondo decorativo
- `align`: `"left"` | `"center"` (default left)

### `<Button variant size>`
- `variant="dark"`: borde blanco, texto blanco — para fondos oscuros
- `variant="light"`: borde `surface-2`, texto oscuro — para fondos claros
- `variant="rose"`: fondo rosa, texto blanco — CTA principal
- `variant="ghost"`: solo texto + flecha, sin borde
- `size="sm" | "md" | "lg"` — todos con `rounded-full`

### `<ServiceRow index name description tag />`

### `<TestimonialSlide quote name city result />`

### `<StatCounter value label />`

### `<ContactItem label value />`

### `<MarqueeTrack items speed />`

---

## 7. Responsividad

| Breakpoint | Descripción | Cambios clave |
|-----------|-------------|---------------|
| `sm` 640px | Mobile grande | — |
| `md` 768px | Tablet | Grids 2 cols |
| `lg` 1024px | Desktop | Splits 50/50, hero texto grande |
| `xl` 1280px | Desktop grande | Max-width contenido activo |
| `2xl` 1536px | Wide screens | Texto hero crece más |

**Reglas críticas mobile:**
- Hero: imagen detrás del texto (background cover) en lugar de columna separada. Overlay oscuro `bg-ink/60` sobre imagen para legibilidad.
- H1 hero: 48–56px en mobile
- Manifesto: 28–32px en mobile
- `<ServiceRow />`: stack vertical (sin columnas)
- Footer nombre gigante: `clamp(48px, 12vw, 160px)` — sigue siendo grande en mobile
- Navbar: menú overlay full-screen al abrir hamburger, con links centrados grandes

---

## 8. Estructura de Archivos React (actualizada)

```
src/
├── App.jsx
├── main.jsx
├── hooks/
│   ├── useScrolled.js         ← navbar scroll state
│   ├── useInView.js           ← scroll-triggered animations
│   └── useCountUp.js          ← número counter animation
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── ManifiestoTexto.jsx   ← nueva
│   │   ├── QuienesSomos.jsx
│   │   ├── Servicios.jsx
│   │   ├── Marquee.jsx           ← nueva
│   │   ├── ComoFunciona.jsx
│   │   ├── Testimonios.jsx
│   │   ├── Credibilidad.jsx      ← nueva
│   │   ├── Localizacion.jsx
│   │   └── AgendarCita.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── SectionHeader.jsx
│       ├── ServiceRow.jsx        ← reemplaza ServiceCard
│       ├── TestimonialSlide.jsx  ← reemplaza TestimonialCard
│       ├── StatCounter.jsx       ← nueva
│       ├── ContactItem.jsx       ← nueva
│       └── MarqueeTrack.jsx      ← nueva
├── assets/
│   ├── logo-white.svg
│   ├── logo-dark.svg
│   └── images/
└── index.css
    ├── @import Google Fonts (Cormorant Garamond, Inter, JetBrains Mono)
    └── @keyframes marquee
```

---

## 9. Notas para Traducción a Figma (actualizadas)

### Frames a crear:
- `Desktop/1440` y `Mobile/390` para cada sección
- Crear variantes de Navbar: `transparent-dark`, `scrolled-dark`, `transparent-light`, `scrolled-light`

### Variables de Figma:
- **Color tokens:** `ink`, `surface`, `surface-2`, `rose`, `rose-light`, `text-primary`, `text-secondary`, `text-inverted`, `text-muted`
- **Typography styles:** `hero`, `display`, `manifesto`, `headline`, `body`, `label`, `index`

### Componentes prioritarios en Figma:
1. `Button` con variantes: dark / light / rose / ghost × sm / md / lg
2. `ServiceRow` con estado hover
3. `Navbar` con 4 variantes de estado
4. `TestimonialSlide`
5. `StatCounter`

### Técnicas de diseño en Figma para este estilo:
- **Texto en dos tonos** (ManifiestoTexto): usar Text con estilos de color mixtos en el mismo párrafo
- **Imagen a sangre** (QuienesSomos, Hero): Frame sin padding, imagen fill con `object-fit: cover`
- **Overlay en hero mobile**: Rectangle con fill negro 60% de opacidad sobre imagen
- **Footer nombre gigante**: Usar `clip-content` si el texto desborda; ajustar `letter-spacing` negativo para densidad editorial
- **Marquee**: En Figma solo diseñar la versión estática con el track de texto; la animación es code-only

---

## 10. Principios de Diseño — Guía Rápida

> Estos principios deben guiar cualquier decisión de diseño en Figma o en código.

1. **Espacio negativo como elemento.** Si una sección se siente vacía, es una decisión. Si se siente llena, es un error.
2. **El rosa nunca es ruido.** Aparece en momentos precisos: CTAs, eyebrows, un separador, un tag. Nunca fondos completos (excepto el Marquee).
3. **Alternancia de fondos.** Claro → Oscuro → Claro → Oscuro. Crea ritmo sin decoración.
4. **Tipografía editorial, no gráfica.** El tipo hace el trabajo. Los íconos y decoraciones son accesorios mínimos.
5. **Las animaciones cuentan la historia.** Cada reveal de texto es una palabra de la narrativa llegando. No son efectos — son comunicación.
6. **Mobile es igual de elegante.** Nunca sacrificar la estética por mobile. Adaptar, no degradar.

---

*Documento preparado para Sbelta 360 — Versión 2.0*  
*Stack: React 18 + Tailwind CSS 3 + Framer Motion*  
*Inspiración estética: IntegratedBio.com — adaptada para marca femenina y médica*
