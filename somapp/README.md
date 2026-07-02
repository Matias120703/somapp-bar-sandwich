# Somapp Restaurant Template

**Plantilla premium oficial de Somapp para restaurantes.**

Landing page de alto impacto para restaurantes, bares y locales gastronómicos.
Diseño dark, minimalista y de alta gama. Completamente configurable sin tocar
el código fuente.

---

## ¿Qué es esta plantilla?

Una landing page lista para producción que incluye:

- Hero con video de fondo y animación tipo breathing
- Sección de experiencia con imagen y texto
- Carta / menú con alternancia de imagen izquierda-derecha
- Galería masonry con lightbox
- Sección de ambiente con contadores animados
- Slider de reseñas con autoplay
- Mapa de ubicación con horarios y datos de contacto
- CTA final de reserva
- Footer con redes sociales

**Todo el contenido es configurable** modificando únicamente los archivos
dentro de la carpeta `config/`. No es necesario tocar HTML, CSS ni JavaScript.

---

## Estructura del proyecto

```
restaurante-nombre/
├── CLAUDE.md              ← Reglas para Claude Code
├── index.html             ← HTML genérico (no modificar)
├── style.css              ← Estilos (no modificar sin autorización)
├── script.js              ← Lógica (no modificar sin autorización)
├── config/                ← TODA la info del restaurante
│   ├── restaurant.js
│   ├── menu.js
│   ├── gallery.js
│   ├── reviews.js
│   ├── social.js
│   ├── contact.js
│   └── theme.js
├── assets/
│   ├── images/
│   ├── videos/
│   └── icons/
└── somapp/                ← Documentación interna
```

---

## Crear un nuevo proyecto

### 1. Copiar la plantilla

Duplicar la carpeta de la plantilla y renombrarla:
```
restaurante-nombre-ciudad
```
Ejemplo: `restaurante-punto-chef-villarrica`

### 2. Completar el formulario del cliente

Abrir `somapp/CLIENT_ONBOARDING.md` y completar todos los campos
con la información del nuevo cliente.

### 3. Iniciar Claude Code con las reglas del proyecto

Al abrir una sesión con Claude Code, usar este prompt de inicio:

```
Lee primero toda la carpeta somapp/ y CLAUDE.md antes de realizar
cualquier cambio. El cliente está en somapp/CLIENT_ONBOARDING.md.
```

---

## Modificar un restaurante

Todos los cambios deben hacerse en `config/`. **Nunca** editar
`index.html`, `style.css` ni `script.js` para cambiar contenido.

### Información general

Editar `config/restaurant.js`:
- Nombre, slogan, ciudad
- Rating y estadísticas
- Textos del hero, experiencia, ambiente y CTA

### Menú

Editar `config/menu.js`:
- Agregar, quitar o modificar platos
- Cada plato tiene: `nombre`, `descripcion`, `precio`, `imagen`, `categoria`, `orden`
- Los platos se ordenan automáticamente por el campo `orden`

### Galería

Editar `config/gallery.js`:
- Cada foto tiene: `imagen` (thumbnail), `imagenFull` (lightbox), `titulo`

### Reseñas

Editar `config/reviews.js`:
- Cada reseña tiene: `nombre`, `texto`, `estrellas`, `foto`, `fuente`

### Redes sociales

Editar `config/social.js`:
- Instagram, Facebook, WhatsApp, TikTok, Google Maps

### Contacto

Editar `config/contact.js`:
- Dirección, teléfono, horarios, URL del mapa

### Colores

Editar `config/theme.js`:
- `colors.primary` — color de acento (botones, estrellas, separadores)
- `colors.primaryDark` — versión hover del acento
- `fonts.display` y `fonts.body` para cambiar tipografía
- `buttons.borderRadius` para cambiar la forma de los botones

---

## Reemplazar imágenes

1. Copiar las imágenes del cliente a `assets/images/`
2. Actualizar las rutas en `config/restaurant.js`, `config/menu.js` y `config/gallery.js`

**Tamaños recomendados:**
| Uso | Ancho mínimo | Formato |
|---|---|---|
| Hero (poster) | 1920px | JPG |
| Sección experiencia | 1400px | JPG / WebP |
| Sección ambiente / CTA | 1920px | JPG |
| Menú (platos) | 1400px | JPG / WebP |
| Galería thumbnail | 700px | JPG / WebP |
| Galería full (lightbox) | 1600px | JPG / WebP |

---

## Reemplazar videos

1. Copiar el video a `assets/videos/`
2. Copiar el poster (primer frame) a `assets/videos/`
3. Actualizar en `config/restaurant.js`:
   ```js
   hero: {
     video:  "assets/videos/nombre-video.mp4",
     poster: "assets/videos/nombre-poster.jpg",
     ...
   }
   ```

**Especificaciones del video:**
- Formato: MP4, codec H.264
- Resolución: mínimo 1080p (1920×1080)
- Duración: 15–60 segundos
- Sin audio (o con audio silenciado)
- Optimizado para web: máximo 15MB recomendado

---

## Crear repositorio en GitHub

```bash
git init
git add .
git commit -m "Initial commit - [Nombre del restaurante]"
git branch -M main
git remote add origin https://github.com/somapp/restaurante-nombre.git
git push -u origin main
```

---

## Deploy en Vercel

1. Ir a [vercel.com](https://vercel.com) e iniciar sesión con la cuenta de Somapp
2. Crear nuevo proyecto → importar desde GitHub
3. Framework Preset: **Other** (HTML estático, sin build)
4. Click en Deploy
5. Verificar la URL generada

Cada push a `main` se despliega automáticamente.

---

## Conectar dominio personalizado

1. En Vercel: Settings → Domains → agregar dominio del cliente
2. Vercel mostrará los registros DNS necesarios
3. En el panel del registrador de dominio del cliente, crear:
   - **Registro A** → apunta a la IP de Vercel
   - **Registro CNAME** → `www` apunta a `cname.vercel-dns.com`
4. Esperar propagación (puede demorar hasta 48 hs)
5. HTTPS se activa automáticamente via Let's Encrypt

---

## Buenas prácticas

**Nombrar archivos de assets:**
```
hero-fachada.jpg           ← no "imagen1.jpg"
plato-pizza-artesanal.jpg  ← descriptivo y en minúsculas
galeria-salon-principal.jpg
```

**Antes de entregar, verificar siempre:**
- [ ] El diseño es idéntico al original (colores, tipografía, espacios)
- [ ] Responsive funciona en mobile, tablet y desktop
- [ ] Consola del navegador sin errores
- [ ] Todos los enlaces y botones funcionan
- [ ] Las animaciones se ejecutan al hacer scroll
- [ ] El mapa carga correctamente
- [ ] WhatsApp abre la conversación correcta

**Para Claude Code:** usar siempre el prompt de inicio de sesión de
`somapp/PROMPTS.md` antes de pedir cualquier cambio.

---

## Soporte

Documentación completa en la carpeta `somapp/`:

| Archivo | Contenido |
|---|---|
| `CLAUDE.md` | Reglas detalladas para Claude Code |
| `WORKFLOW.md` | Flujo de trabajo completo |
| `PROJECT.md` | Arquitectura y referencia técnica |
| `PROMPTS.md` | Prompts listos para usar |
| `TODO.md` | Mejoras futuras planificadas |
| `CLIENT_ONBOARDING.md` | Formulario del cliente activo |
| `CHANGELOG.md` | Historial de versiones |

---

Desarrollado por **Somapp** · Plantilla v1.4
