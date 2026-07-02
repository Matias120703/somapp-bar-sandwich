# Somapp — Flujo de Trabajo para Nuevos Proyectos

Este documento describe el proceso estándar que se sigue en Somapp para
entregar una landing de restaurante desde cero hasta producción.

---

## FASE 0 — ONBOARDING DEL CLIENTE

### Paso 0.1 — Reunión inicial
- Presentar la plantilla al cliente con un demo en vivo.
- Explicar el alcance del proyecto.
- Confirmar fechas de entrega y materiales requeridos.

### Paso 0.2 — Completar CLIENT_ONBOARDING.md
- Abrir `somapp/CLIENT_ONBOARDING.md`.
- Completar cada campo con la información recibida del cliente.
- Marcar los ítems del checklist a medida que se reciben los materiales.
- No comenzar el desarrollo hasta que la información esencial esté completa.

**Información mínima para comenzar:**
- Nombre del negocio
- Slogan
- Logo (formato SVG o PNG transparente, alta resolución)
- Paleta de colores (o referencia visual)
- Foto de hero (al menos 1920×1080px)
- WhatsApp de reservas
- Dirección y horarios

---

## FASE 1 — PREPARACIÓN DEL PROYECTO

### Paso 1.1 — Copiar la plantilla
```bash
cp -r "plantilla-restaurante" "nombre-del-cliente"
```
O duplicar la carpeta manualmente y renombrarla con el nombre del cliente.
Convención de nombres: `restaurante-nombre-ciudad` (todo en minúsculas, sin espacios).

Ejemplo: `restaurante-punto-chef-villarrica`

### Paso 1.2 — Abrir en VS Code
```bash
code nombre-del-cliente
```

### Paso 1.3 — Leer la documentación del proyecto
Abrir en orden:
1. `CLAUDE.md` (raíz)
2. `somapp/CLAUDE.md`
3. `somapp/PROJECT.md`
4. `somapp/CLIENT_ONBOARDING.md` (ya completado)

### Paso 1.4 — Indicarle a Claude que lea la documentación
Iniciar la sesión con este prompt:

> Lee primero toda la carpeta `somapp/` y `CLAUDE.md` antes de realizar cualquier
> cambio. El cliente actual está documentado en `somapp/CLIENT_ONBOARDING.md`.

---

## FASE 2 — CONFIGURACIÓN DEL CONTENIDO

### Paso 2.1 — Identidad del restaurante
Editar `config/restaurant.js`:
- `nombre`, `eslogan`, `descripcion`, `ciudad`
- `seoTitulo`, `seoDescripcion`
- `logo.prefijo`, `logo.sufijo`
- `rating`, `cantResenas`, `aniosAbierto`, `platosEnCarta`
- Textos de hero, experiencia, ambiente y CTA final

### Paso 2.2 — Tema visual
Editar `config/theme.js`:
- `colors.primary` y `colors.primaryDark` con la paleta del cliente
- Verificar contraste y legibilidad en pantalla

### Paso 2.3 — Redes sociales
Editar `config/social.js`:
- Instagram, Facebook, WhatsApp, TikTok
- URL de Google Maps

### Paso 2.4 — Contacto
Editar `config/contact.js`:
- Dirección, teléfono, horarios
- URL del mapa embed
- Dirección y horario del footer

### Paso 2.5 — Menú
Editar `config/menu.js`:
- Agregar o reemplazar todos los platos
- Completar: `nombre`, `descripcion`, `precio`, `imagen`, `imagenAlt`, `categoria`, `orden`

### Paso 2.6 — Galería
Editar `config/gallery.js`:
- Cargar las fotos del restaurante en `assets/images/`
- Reemplazar las URLs con las rutas locales

### Paso 2.7 — Reseñas
Editar `config/reviews.js`:
- Cargar reseñas reales del cliente (Google Reviews, etc.)
- Si el cliente tiene foto de perfil, usarla; si no, dejar `foto: ""`

---

## FASE 3 — ASSETS

### Paso 3.1 — Imágenes
- Subir todas las imágenes del cliente a `assets/images/`
- Formato recomendado: WebP o JPG, calidad 80–85%
- Resolución mínima: 1400px de ancho para fotos de sección, 700px para galería
- Nombrar los archivos descriptivamente: `hero-fachada.jpg`, `plato-pizza.jpg`, etc.

### Paso 3.2 — Videos
- Subir videos a `assets/videos/`
- Video del hero: resolución mínima 1080p, formato MP4, H.264
- Incluir una imagen `hero-poster.jpg` (primer frame del video, mínimo 1920×1080px)
- Actualizar las rutas en `config/restaurant.js → hero.video` y `hero.poster`

### Paso 3.3 — Logo
- Si el logo es texto, solo editar `config/restaurant.js → logo.prefijo/sufijo`
- Si el logo es un archivo de imagen, agregarlo a `assets/images/logo.svg`
  (requiere modificación de `index.html` — confirmar con el usuario)

---

## FASE 4 — REVISIÓN Y QA

### Paso 4.1 — Revisión visual
Abrir la landing en el navegador y revisar sección por sección:
- [ ] Navbar y logo correctos
- [ ] Hero con video, texto y botón de reserva
- [ ] Sección Experiencia con imagen y textos del cliente
- [ ] Menú con todos los platos
- [ ] Galería con fotos del restaurante
- [ ] Sección Ambiente con estadísticas correctas
- [ ] Reseñas cargadas y slider funcionando
- [ ] Ubicación con dirección, horarios y mapa correcto
- [ ] CTA Final
- [ ] Footer con logo, dirección, horario y redes sociales

### Paso 4.2 — Revisión responsive
Usar DevTools del navegador (F12) y verificar en:
- [ ] Desktop (1280px)
- [ ] Laptop (1024px)
- [ ] Tablet (768px)
- [ ] Mobile Android (390px)
- [ ] iPhone (375px – 430px)

### Paso 4.3 — Revisión técnica
- [ ] Consola del navegador sin errores JavaScript
- [ ] Todos los enlaces de redes sociales abren correctamente
- [ ] El botón de WhatsApp abre la conversación correcta
- [ ] El mapa muestra la ubicación correcta
- [ ] "Cómo llegar" abre Google Maps correctamente
- [ ] Las animaciones se ejecutan al hacer scroll
- [ ] El lightbox de galería funciona
- [ ] El slider de reseñas avanza automáticamente
- [ ] El contador de estadísticas anima al entrar en pantalla

### Paso 4.4 — Revisión de rendimiento
Correr Lighthouse en Chrome DevTools y verificar:
- [ ] Performance > 80
- [ ] Accessibility > 90
- [ ] SEO > 90

---

## FASE 5 — DEPLOY

### Paso 5.1 — Crear repositorio en GitHub
```bash
git init
git add .
git commit -m "Initial commit - [Nombre del restaurante]"
git branch -M main
git remote add origin https://github.com/somapp/restaurante-nombre.git
git push -u origin main
```

### Paso 5.2 — Deploy en Vercel
1. Ir a vercel.com e iniciar sesión con la cuenta de Somapp.
2. Click en "Add New Project".
3. Importar el repositorio de GitHub recién creado.
4. Framework Preset: **Other** (no usar ninguno, es HTML estático).
5. Click en "Deploy".
6. Verificar que el deploy funcionó abriendo la URL generada por Vercel.

### Paso 5.3 — Conectar dominio personalizado
1. En el proyecto de Vercel, ir a Settings → Domains.
2. Agregar el dominio del cliente (ej: `restaurantepunto.com`).
3. Copiar los registros DNS que Vercel proporciona.
4. Ir al panel del registrador de dominio del cliente.
5. Crear los registros A y CNAME según las instrucciones de Vercel.
6. Esperar la propagación DNS (puede demorar hasta 48 hs).
7. Verificar que el dominio carga con HTTPS activo.

---

## FASE 6 — ENTREGA

### Paso 6.1 — Actualizar CHANGELOG.md
Registrar la versión, fecha y cambios realizados en `somapp/CHANGELOG.md`.

### Paso 6.2 — Preparar entrega al cliente
Enviar al cliente:
- URL del sitio en producción
- Credenciales de acceso a Vercel (si corresponde)
- Datos del dominio y DNS
- Instrucciones básicas de uso

### Paso 6.3 — Cierre del proyecto
- Marcar el estado como "Entregado" en `somapp/CLIENT_ONBOARDING.md`
- Hacer commit final con el mensaje: `feat: entrega final - [Nombre del restaurante]`
- Archivar el repositorio si el cliente no tendrá cambios frecuentes

---

## RESUMEN RÁPIDO

```
0. Onboarding → CLIENT_ONBOARDING.md
1. Copiar plantilla y renombrar carpeta
2. Leer documentación somapp/
3. Editar config/ con datos del cliente
4. Cargar assets en assets/images/ y assets/videos/
5. Revisar QA completo (visual + responsive + técnico)
6. Deploy en Vercel
7. Conectar dominio
8. Entregar y registrar en CHANGELOG.md
```
