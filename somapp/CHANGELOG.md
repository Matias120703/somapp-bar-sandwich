# Bar Sandwich — Historial de Versiones

---

## v1.1-bs — 2026-07-02

**Contenido real del cliente — Bar Sandwich**

- Nombre: "Bar Sandwich" / Logo: BAR + SANDWICH
- Rating actualizado: 4.3 · 477 reseñas (confirmado — Google Maps)
- Hero: "Sabor auténtico, experiencia premium." — textos adaptados al cliente real
- Sección Experiencia y Ambiente: textos reescritos para Bar Sandwich
- Ciudad: Villarrica, Paraguay
- SEO: seoTitulo y seoDescripcion actualizados
- Menú: 5 platos con nombres reales e imágenes correctas:
  - Pizza Pepperoni → `Pizza pepperoni.png`
  - Sándwich de la Casa → `hamburguesa con queso.png`
  - Hamburguesa Rocky Balboa → `Hamburguesa.png`
  - Picada Premium → `picada.png`
  - Bife a Caballo → `plato de bife a caballo.png`
- Precios en guaraní (₲) estimados dentro del rango ₲ 40.000 — ₲ 60.000 confirmado — pendiente verificar por plato
- Reseñas: 3 reseñas reales reemplazaron las de placeholder (Alberto Martínez, Jorge Cardozo, Rebeca Bordón)
- WhatsApp: +595 982 512646 → https://wa.me/595982512646
- Instagram: @barsandwich.vca → actualizado en social.js
- Dirección: Blvd. Bicentenario, Villarrica 040103, Guairá, Paraguay
- Horario: "Todos los días hasta las 00:00 hs." (detalle exacto pendiente confirmar)
- Google Maps: Plus Code 6HG3+53V (embed y enlace dirección)
- Footer: © 2026 Bar Sandwich
- Pendiente confirmar: logo gráfico, años en actividad, precios exactos por plato, Facebook/TikTok

---

## v1.0-bs — 2026-07-02

**Primera integración visual — Bar Sandwich**

- Reemplazado video del hero: `video de sandwich de pollo.mp4` (on-brand, mayor calidad)
- Poster del hero: `hamburguesa con queso.png` (cinematográfico, fondo oscuro)
- Sección Experiencia: `picada.png` (tabla de entradas compartidas — transmite el concepto bar)
- Sección Ambiente: `hamburguesa con queso.png` (bokeh del interior del local)
- CTA Final: `Pizza pepperoni.png` (cheese pull — la imagen más apetitosa para conversión)
- Menú actualizado con fotos reales: Pizza, Tacos (comida mexicana), Hamburguesas, Papas (temporal: bife a caballo)
- Bebidas mantiene placeholder Unsplash — pendiente foto real
- Galería reemplazada completamente: 7 fotos reales del cliente, sin Unsplash
- Eliminadas todas las imágenes de Unsplash en secciones y menú (excepto Bebidas)
- Pendiente: logo, colores de marca, WhatsApp, dirección, horarios, Google Maps, carta definitiva

---

## v1.4 — 2026-07-01

**Documentación interna Somapp**

- Creada carpeta `somapp/` con documentación completa del proyecto
- `CLAUDE.md` raíz: reglas de entrada para Claude Code
- `somapp/CLAUDE.md`: reglas detalladas de desarrollo para Claude Code
- `somapp/WORKFLOW.md`: flujo de trabajo completo para nuevos proyectos
- `somapp/PROJECT.md`: arquitectura y referencia técnica del proyecto
- `somapp/PROMPTS.md`: biblioteca de 18 prompts reutilizables
- `somapp/CLIENT_ONBOARDING.md`: formulario completo de onboarding de clientes
- `somapp/TODO.md`: lista de mejoras futuras organizadas por prioridad
- `somapp/CHANGELOG.md`: este archivo
- `somapp/README.md`: manual general de la plantilla

---

## v1.3 — 2026-07-01

**Configuración modular en 7 archivos independientes**

- `config/restaurant.js` → solo identidad general, hero, experiencia, ambiente
- `config/menu.js` → platos con campos en español (`nombre`, `descripcion`, `precio`, `imagen`, `categoria`, `orden`)
- `config/gallery.js` → galería con campos `imagen`, `imagenFull`, `titulo`, `descripcion`
- `config/reviews.js` → reseñas con campos `nombre`, `texto`, `estrellas`, `foto`, `fuente`
- `config/social.js` → redes sociales y Google Maps
- `config/contact.js` → contacto, horarios, mapa, datos del footer
- `config/theme.js` → colores, tipografía y border radius de botones
- `script.js`: `buildMergedConfig()` une los 7 archivos antes de aplicar al DOM
- `style.css`: agregado `--radius` como variable CSS, usado en `.btn`
- El menú se ordena automáticamente por el campo `orden`
- Las estadísticas de la sección Ambiente se generan automáticamente desde `CFG_RESTAURANT`
- Reseñas sin foto no muestran `<img>` roto

---

## v1.2 — 2026-07-01

**Primer sistema de configuración modular**

- Creada carpeta `config/` con un único `restaurant.js`
- `index.html` completamente genérico — sin información específica de Punto Chef
- Sistema `data-cfg`, `data-cfg-href`, `data-cfg-src`, `data-cfg-alt`, `data-cfg-logo` en el HTML
- `script.js`: `applyConfig()` aplica toda la configuración al DOM
- Builders dinámicos: `buildMenu()`, `buildGallery()`, `buildStats()`, `buildReviews()`, `buildExperience()`, `buildLocationHours()`
- Los colores de marca se aplican sobreescribiendo variables CSS desde JavaScript
- El video del hero se carga dinámicamente y llama a `videoEl.load()` para asegurar la reproducción

---

## v1.1 — 2026-06-15

**Responsive y animaciones**

- Mejorado responsive para iPhone SE (375px) e iPhone Pro Max (430px)
- Ajustes en la sección de especialidades (menú) para pantallas pequeñas
- Ajustes en el footer para mobile: columnas en stack vertical
- Revisión del lightbox en pantallas táctiles
- Corregido overflow horizontal en animaciones `reveal-left` / `reveal-right` en tablet

---

## v1.0 — 2026-06-01

**Plantilla inicial — Punto Chef, Villarrica**

- Landing completa para restaurante de autor
- Secciones: Navbar, Hero (video), Experiencia, Especialidades, Galería, Ambiente, Reseñas, Ubicación, CTA Final, Footer
- Video de fondo en el hero con breathing zoom animation
- Animaciones de entrada con `IntersectionObserver` (reveal, reveal-left, reveal-right)
- Parallax en el hero (solo desktop, desactivado en touch devices)
- Galería masonry con lightbox (teclado, prev/next, click fuera para cerrar)
- Slider de reseñas con autoplay y dots de navegación
- Contador animado de estadísticas (ease cúbica)
- Navbar con efecto glass al hacer scroll
- Menú mobile con overlay y animación
- Responsive completo: Desktop, Laptop, Tablet, Mobile
- `prefers-reduced-motion` respetado

---

> Para registrar una nueva versión copiar el bloque de la versión más reciente,
> actualizar el número de versión, la fecha y describir los cambios.
