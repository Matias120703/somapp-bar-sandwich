# Somapp Restaurant Template — Arquitectura del Proyecto

Este documento describe la estructura completa del proyecto, la responsabilidad
de cada carpeta y archivo, y las convenciones que deben seguirse en todo momento.

---

## Estructura de carpetas

```
restaurante-nombre/
│
├── CLAUDE.md                  ← Reglas para Claude Code (punto de entrada)
├── index.html                 ← Estructura HTML completa (no modificar)
├── style.css                  ← Estilos visuales (no modificar sin autorización)
├── script.js                  ← Lógica y comportamiento (no modificar sin autorización)
│
├── config/                    ← TODA la información variable del restaurante
│   ├── restaurant.js          ← Identidad, hero, contenido, estadísticas
│   ├── menu.js                ← Platos y precios
│   ├── gallery.js             ← Imágenes de galería
│   ├── reviews.js             ← Reseñas de clientes
│   ├── social.js              ← Redes sociales y Google Maps
│   ├── contact.js             ← Contacto, dirección, horarios, mapa
│   └── theme.js               ← Colores, tipografía, border radius
│
├── assets/
│   ├── images/                ← Fotos del restaurante, platos, ambiente
│   ├── videos/                ← Videos del hero y galería
│   └── icons/                 ← Íconos SVG (Instagram, Facebook, WhatsApp)
│
└── somapp/                    ← Documentación interna de Somapp
    ├── CLAUDE.md              ← Reglas detalladas para Claude Code
    ├── WORKFLOW.md            ← Flujo de trabajo paso a paso
    ├── PROJECT.md             ← Este archivo — arquitectura del proyecto
    ├── PROMPTS.md             ← Prompts reutilizables para Claude Code
    ├── TODO.md                ← Mejoras futuras pendientes
    ├── CLIENT_ONBOARDING.md   ← Formulario del cliente activo
    ├── CHANGELOG.md           ← Historial de versiones
    └── README.md              ← Manual general de la plantilla
```

---

## Descripción de archivos principales

### `index.html`

El esqueleto HTML de toda la landing. **No contiene información específica
del restaurante.** Toda la información visible proviene de `config/` inyectada
por JavaScript.

Utiliza atributos `data-cfg`, `data-cfg-href`, `data-cfg-src` y `data-cfg-alt`
que el script procesa para poblar el DOM.

Secciones que contiene:
- Navbar + menú mobile
- Hero (video de fondo)
- Sección Experiencia
- Sección Especialidades (menú)
- Galería (masonry)
- Sección Ambiente (con estadísticas animadas)
- Slider de Reseñas
- Sección Ubicación (mapa + datos de contacto)
- CTA Final
- Footer
- Lightbox

### `style.css`

Hoja de estilos completa. Utiliza **CSS custom properties** (variables) para
todos los valores de marca, lo que permite cambiar colores y tipografía
desde JavaScript sin modificar el CSS.

Variables clave:
```css
--red         /* color primario de acento */
--red-dark    /* hover del color primario */
--black       /* fondo general */
--white       /* texto principal */
--font-display /* tipografía de títulos */
--font-body    /* tipografía de cuerpo */
--radius       /* border radius de botones */
```

Todas estas variables son sobreescritas por `applyTheme()` en `script.js`
a partir de los valores de `config/theme.js`.

Breakpoints responsive:
- `max-width: 1024px` — Tablet
- `max-width: 720px` — Mobile grande
- `max-width: 480px` — Mobile estándar / iPhone

### `script.js`

Contiene toda la lógica del sitio. Se organiza en dos capas:

**Capa de configuración:**
- `buildMergedConfig()` — Une los 7 archivos de config en un objeto unificado
- `applyConfig()` — Aplica la config al DOM (textos, hrefs, srcs, logos)
- `applyTheme()` — Sobreescribe variables CSS con los colores del theme
- Builders: `buildMenu()`, `buildGallery()`, `buildStats()`, `buildReviews()`, `buildExperience()`, `buildLocationHours()`

**Capa de comportamiento:**
- `initNavbar()` — Efecto glass al hacer scroll
- `initMobileMenu()` — Toggle del menú mobile
- `initActiveLink()` — Marca el link activo según la sección visible
- `initRevealOnScroll()` — Animaciones de entrada con IntersectionObserver
- `initHeroParallax()` — Parallax del video hero (solo desktop)
- `initGallerySection()` — Lazy loading de la galería
- `initLightbox()` — Lightbox al hacer click en galería
- `initReviewsSlider()` — Slider de reseñas con autoplay y dots
- `initStatsCounter()` — Contador animado de estadísticas

**Orden de inicialización:**
```
DOMContentLoaded
  └── applyConfig()     ← primero, pobla el DOM
      └── buildMergedConfig()
      └── applyTheme()
      └── builders de secciones
  └── initNavbar()
  └── initMobileMenu()
  └── ... (resto de inits)
```

---

## Descripción de archivos de configuración

### `config/restaurant.js` → `window.CFG_RESTAURANT`

Información de identidad y contenido general del restaurante.

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | string | Nombre del restaurante |
| `logo.prefijo` | string | Primera parte del logo texto |
| `logo.sufijo` | string | Segunda parte (se muestra en color de acento) |
| `eslogan` | string | Tagline corto |
| `descripcion` | string | Descripción breve |
| `ciudad` | string | Ciudad (aparece en el hero) |
| `seoTitulo` | string | Título de la pestaña del navegador |
| `seoDescripcion` | string | Meta description para SEO |
| `rating` | string | Calificación (ej: "4.7") |
| `cantResenas` | number | Cantidad de reseñas |
| `aniosAbierto` | number | Años en actividad |
| `platosEnCarta` | number | Cantidad de platos en carta |
| `hero` | object | Video, poster, título y descripción del hero |
| `experiencia` | object | Imagen, título, párrafos y etiquetas de la sección |
| `ambiente` | object | Imagen, título y texto de la sección ambiente |
| `ctaFinal` | object | Imagen y título del CTA final |
| `footer.copyright` | string | Texto de copyright |
| `footer.desarrollado` | string | Firma del desarrollador |

### `config/menu.js` → `window.CFG_MENU`

Array de platos. Cada ítem:

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | string | Nombre del plato |
| `descripcion` | string | Descripción |
| `precio` | string | Precio formateado (ej: "$ 9.900") |
| `imagen` | string | Ruta o URL de la imagen |
| `imagenAlt` | string | Texto alternativo de la imagen |
| `categoria` | string | Categoría ("platos", "entradas", "bebidas", etc.) |
| `orden` | number | Orden de aparición en la carta |

Los platos se renderizan en orden ascendente por `orden`.
Los platos pares se muestran con imagen a la izquierda, los impares a la derecha.

### `config/gallery.js` → `window.CFG_GALLERY`

Array de imágenes de galería. Cada ítem:

| Campo | Tipo | Descripción |
|---|---|---|
| `imagen` | string | URL del thumbnail (recomendado: 700px de ancho) |
| `imagenFull` | string | URL de la imagen en tamaño completo (lightbox) |
| `titulo` | string | Título / alt text de la imagen |
| `descripcion` | string | Descripción opcional (no visible actualmente) |

### `config/reviews.js` → `window.CFG_REVIEWS`

Array de reseñas. Cada ítem:

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | string | Nombre del cliente |
| `texto` | string | Texto de la reseña |
| `estrellas` | number | Cantidad de estrellas (1–5) |
| `foto` | string | URL de la foto de perfil (dejar "" si no hay) |
| `fuente` | string | Fuente de la reseña ("Google Reviews", etc.) |

### `config/social.js` → `window.CFG_SOCIAL`

| Campo | Tipo | Descripción |
|---|---|---|
| `instagram` | string | URL completa del perfil de Instagram |
| `facebook` | string | URL completa de la página de Facebook |
| `whatsapp` | string | URL de WhatsApp (formato: `https://wa.me/NUMERO`) |
| `tiktok` | string | URL del perfil de TikTok |
| `googleMaps` | string | URL de Google Maps del lugar (para "Cómo llegar") |

### `config/contact.js` → `window.CFG_CONTACT`

| Campo | Tipo | Descripción |
|---|---|---|
| `heading` | string | Encabezado de la sección de ubicación (puede contener `<br>`) |
| `phone` | string | Teléfono formateado para mostrar |
| `phoneHref` | string | Teléfono para href (formato: `tel:+NUMERO`) |
| `email` | string | Email de contacto (opcional) |
| `address` | string | Dirección (puede contener `<br>`) |
| `hours` | array | Horarios detallados (`{ dias, horario }`) |
| `mapEmbedUrl` | string | URL del iframe de Google Maps |
| `mapTitle` | string | Title del iframe (accesibilidad) |
| `footerDireccion` | string | Dirección abreviada para el footer |
| `footerHorario` | string | Horario resumido para el footer |

### `config/theme.js` → `window.CFG_THEME`

| Campo | Tipo | Descripción |
|---|---|---|
| `colors.primary` | string | Color de acento principal (hex) |
| `colors.primaryDark` | string | Variante oscura del acento (hover) |
| `colors.background` | string | Fondo principal |
| `colors.backgroundSoft` | string | Fondo suave (cards, footer) |
| `colors.backgroundElevated` | string | Fondo elevado |
| `colors.text` | string | Color de texto principal |
| `colors.textSoft` | string | Color de texto suave |
| `colors.gray` | string | Gris para textos secundarios |
| `colors.grayLight` | string | Gris claro |
| `fonts.display` | string | Tipografía de títulos (CSS font-family) |
| `fonts.body` | string | Tipografía de cuerpo |
| `buttons.borderRadius` | string | Border radius de botones (ej: "2px", "8px") |

---

## Flujo de datos

```
config/*.js  →  script.js (buildMergedConfig)  →  DOM (index.html)
                      │
                      ├── data-cfg="ruta.clave"       → innerHTML
                      ├── data-cfg-href="ruta.clave"  → href attribute
                      ├── data-cfg-src="ruta.clave"   → src attribute
                      ├── data-cfg-alt="ruta.clave"   → alt attribute
                      └── data-cfg-logo               → innerHTML especial
```

---

## Convenciones de código

- Los archivos de config usan **español** para los nombres de campos
  (siguiendo la convención de `CFG_MENU`: `nombre`, `descripcion`, `precio`)
- Los builders en `script.js` usan la nomenclatura inglesa internamente
  para mantener coherencia con las APIs del navegador
- Los IDs de inyección en HTML usan el prefijo `cfg-` (ej: `id="cfg-menu"`)
- Los atributos de datos en HTML usan el prefijo `data-cfg`
