# Somapp — Biblioteca de Prompts para Claude Code

Prompts listos para copiar y pegar. Reemplazar los valores entre `[corchetes]`
antes de enviar.

---

## INICIO DE SESIÓN (usar siempre al abrir el proyecto)

```
Lee primero toda la carpeta somapp/ y el archivo CLAUDE.md antes de realizar
cualquier cambio. El cliente actual está documentado en somapp/CLIENT_ONBOARDING.md.
Confirmá que entendiste la arquitectura del proyecto antes de proceder.
```

---

## ADAPTACIÓN PARA NUEVO RESTAURANTE

```
Lee primero somapp/CLAUDE.md y somapp/CLIENT_ONBOARDING.md.

Adaptá esta plantilla para el restaurante [NOMBRE DEL RESTAURANTE].
Toda la información está en somapp/CLIENT_ONBOARDING.md.

Modificar únicamente desde config/:
- config/restaurant.js → nombre, eslogan, descripcion, ciudad, rating, hero, seoTitulo
- config/theme.js → colores de la marca del cliente
- config/social.js → redes sociales y Google Maps
- config/contact.js → dirección, teléfono, horarios y mapa
- config/menu.js → reemplazar todos los platos con los del cliente
- config/gallery.js → actualizar imágenes (usar rutas de assets/images/)
- config/reviews.js → cargar reseñas reales del cliente

No modificar index.html, style.css ni script.js.
No romper el diseño, las animaciones ni el responsive.
```

---

## CAMBIAR EL NOMBRE DEL RESTAURANTE

```
Cambiá el nombre del restaurante a [NUEVO NOMBRE] en config/restaurant.js.

Campos a actualizar:
- nombre: "[NUEVO NOMBRE]"
- logo.prefijo: "[PRIMERA PARTE]"
- logo.sufijo: "[SEGUNDA PARTE]"
- eslogan: "[NUEVO ESLOGAN]"
- seoTitulo: "[NUEVO NOMBRE] — [ESLOGAN CORTO]"
- seoDescripcion: "..."
- footer.copyright: "© [AÑO] [NUEVO NOMBRE]. Todos los derechos reservados."

No tocar index.html, style.css ni script.js.
```

---

## CAMBIAR COLORES DE MARCA

```
Cambiá los colores de marca en config/theme.js con la paleta del cliente.

Color primario (acento): [HEX, ej: #E53935]
Color primario oscuro (hover): [HEX, ej: #c4281f]

Actualizar:
- colors.primary
- colors.primaryDark

Si el cliente tiene un background diferente al negro, actualizar también:
- colors.background
- colors.backgroundSoft
- colors.backgroundElevated

Verificá que el contraste sea suficiente para legibilidad en todos los dispositivos.
No tocar style.css.
```

---

## CAMBIAR EL HERO

```
Actualizá la sección hero del restaurante en config/restaurant.js.

hero.video → "[ruta del nuevo video, ej: assets/videos/hero-reel.mp4]"
hero.poster → "[ruta del poster, ej: assets/videos/hero-poster.jpg]"
hero.titulo → "[nuevo título del hero, puede incluir <br> y <span>]"
hero.desc → "[nueva descripción del hero]"

El video debe estar en assets/videos/ antes de actualizar la ruta.
El poster debe ser el primer frame del video en 1920×1080px mínimo.
No tocar index.html ni script.js.
```

---

## REEMPLAZAR IMÁGENES

```
Reemplazá las imágenes de la plantilla por las del cliente.

Las imágenes del cliente ya están en assets/images/.

Actualizar en config/:
- config/restaurant.js → experiencia.imagen, ambiente.imagen, ctaFinal.imagen
- config/menu.js → campo "imagen" de cada plato
- config/gallery.js → campos "imagen" e "imagenFull" de cada ítem

Usar rutas relativas (ej: "assets/images/nombre-foto.jpg").
Verificar que todas las imágenes cargan correctamente en el navegador.
No tocar index.html ni script.js.
```

---

## REEMPLAZAR VIDEOS

```
Reemplazá los videos por los del cliente.

Los videos ya están en assets/videos/.

Actualizar en config/restaurant.js:
- hero.video → "assets/videos/[nombre-del-video].mp4"
- hero.poster → "assets/videos/[nombre-del-poster].jpg"

El video del hero debe ser un loop, preferentemente sin audio.
El poster es la imagen que aparece mientras el video carga.
No tocar index.html ni script.js.
```

---

## AGREGAR UN PLATO AL MENÚ

```
Agregá el siguiente plato al menú en config/menu.js:

{
  nombre:      "[NOMBRE DEL PLATO]",
  descripcion: "[DESCRIPCIÓN]",
  precio:      "$ [PRECIO]",
  imagen:      "assets/images/[nombre-imagen].jpg",
  imagenAlt:   "[DESCRIPCIÓN ACCESIBLE DE LA IMAGEN]",
  categoria:   "[platos / entradas / postres / bebidas]",
  orden:       [NÚMERO DE ORDEN],
},

Asegurate de que la imagen exista en assets/images/ antes de agregar la ruta.
Ajustá el campo "orden" para ubicarlo en la posición correcta dentro de la carta.
No tocar index.html ni script.js.
```

---

## REEMPLAZAR EL MENÚ COMPLETO

```
Reemplazá todos los platos del menú con los del nuevo cliente.

La carta del cliente está en somapp/CLIENT_ONBOARDING.md.

En config/menu.js, reemplazar el array completo con los nuevos platos.
Cada plato debe seguir la estructura:
- nombre, descripcion, precio, imagen, imagenAlt, categoria, orden

Las imágenes deben estar en assets/images/.
Los platos se renderizan en orden ascendente por el campo "orden".
No tocar index.html ni script.js.
```

---

## ACTUALIZAR LA GALERÍA

```
Actualizá la galería de imágenes en config/gallery.js.

Las fotos del cliente ya están en assets/images/.

Para cada foto agregar:
{
  imagen:      "assets/images/[nombre-thumbnail].jpg",
  imagenFull:  "assets/images/[nombre-full].jpg",
  titulo:      "[descripción de la foto]",
  descripcion: "",
},

Recomendación: usar dos tamaños de imagen:
- Thumbnail: 700px de ancho (para la grilla)
- Full: 1600px de ancho (para el lightbox)

No tocar index.html ni script.js.
```

---

## ACTUALIZAR RESEÑAS

```
Reemplazá las reseñas de ejemplo con las reales del cliente en config/reviews.js.

Para cada reseña:
{
  nombre:    "[NOMBRE DEL CLIENTE]",
  texto:     "[TEXTO DE LA RESEÑA]",
  estrellas: [NÚMERO 1-5],
  foto:      "[URL de foto de perfil, o dejar "" si no hay]",
  fuente:    "Google Reviews",
},

Las reseñas pueden obtenerse de Google Maps del restaurante.
Si no hay foto de perfil disponible, dejar foto: "" (el nombre se mostrará solo).
No tocar index.html ni script.js.
```

---

## ACTUALIZAR WHATSAPP

```
Actualizá el número de WhatsApp del restaurante.

En config/social.js:
- whatsapp → "https://wa.me/[NÚMERO SIN + NI ESPACIOS]"

En config/contact.js:
- phone → "[NÚMERO FORMATEADO, ej: +595 974 573594]"
- phoneHref → "tel:[NÚMERO CON +, sin espacios, ej: +595974573594]"

Verificá que el botón "Reservar Mesa" y todos los enlaces de WhatsApp
en la landing abran la conversación correcta.
```

---

## ACTUALIZAR INSTAGRAM

```
Actualizá el perfil de Instagram del restaurante.

En config/social.js:
- instagram → "https://www.instagram.com/[USUARIO]/"

Verificá que el enlace del ícono de Instagram en el footer
y en cualquier otra sección abra el perfil correcto.
```

---

## ACTUALIZAR GOOGLE MAPS

```
Actualizá los mapas del restaurante.

En config/social.js:
- googleMaps → "[URL completa de Google Maps del lugar]"
  (esta URL se usa para el botón "Cómo llegar")

En config/contact.js:
- mapEmbedUrl → "https://www.google.com/maps?q=[LAT],[LNG]&z=17&output=embed"
  (esta URL se usa para el iframe del mapa)
- mapTitle → "Mapa de [NOMBRE DEL RESTAURANTE]"

Para obtener las coordenadas: buscar el lugar en Google Maps,
hacer click derecho sobre el punto y copiar las coordenadas.

Verificar que el mapa embebido muestre la ubicación correcta
y que el botón "Cómo llegar" abra la ruta en Google Maps.
```

---

## ACTUALIZAR DIRECCIÓN Y HORARIOS

```
Actualizá la información de contacto en config/contact.js.

heading → "Te esperamos<br>en [CIUDAD]."
address → "[CALLE Y NÚMERO]<br>[CIUDAD, CÓDIGO POSTAL]<br>[PAÍS]"

hours → [
  { dias: "[DÍA o RANGO]", horario: "[HORA APERTURA] – [HORA CIERRE]" },
  ...
]

footerDireccion → "[DIRECCIÓN ABREVIADA PARA EL FOOTER]"
footerHorario → "[DÍAS] – [HORARIO RESUMIDO]"

phone → "[TELÉFONO FORMATEADO]"
phoneHref → "tel:[TELÉFONO SIN ESPACIOS CON +]"

Verificar que la información sea consistente entre la sección de ubicación
y el footer de la landing.
```

---

## MEJORAR RESPONSIVE

```
Revisá el responsive de la landing en todos los breakpoints.

Usando DevTools del navegador (F12), verificar en:
- Desktop: 1280px
- Laptop: 1024px
- Tablet: 768px
- Mobile Android: 390px
- iPhone estándar: 375px
- iPhone Pro Max: 430px

Reportar qué elementos se ven mal en cada breakpoint.
Solo sugerir cambios en style.css si es absolutamente necesario.
Preferir ajustes que no afecten el breakpoint desktop.
```

---

## OPTIMIZAR RENDIMIENTO

```
Revisá el rendimiento de la landing con Lighthouse (DevTools → Lighthouse).

Objetivo:
- Performance > 85
- Accessibility > 90
- Best Practices > 90
- SEO > 90

Reportar los problemas encontrados y sugerir mejoras que:
1. No rompan el diseño
2. No modifiquen las animaciones
3. No afecten la funcionalidad existente

Priorizar: optimización de imágenes, lazy loading y tiempo de carga inicial.
```

---

## OPTIMIZAR SEO

```
Optimizá el SEO de la landing para el restaurante [NOMBRE].

En config/restaurant.js:
- seoTitulo → "[NOMBRE] — [ESLOGAN CON PALABRA CLAVE]"
  Ejemplo: "Punto Chef — Cocina de autor en Villarrica"
- seoDescripcion → "[DESCRIPCIÓN ATRACTIVA 150-160 CARACTERES CON PALABRA CLAVE]"

Palabras clave principales del cliente: [LISTA DE KEYWORDS]

Verificar que:
- El título tenga 50-60 caracteres
- La meta description tenga 150-160 caracteres
- Las palabras clave aparezcan naturalmente en los textos de config/restaurant.js
- Los textos alt de las imágenes en config/menu.js y config/gallery.js sean descriptivos

No modificar la estructura HTML.
```

---

## PREPARAR PARA DEPLOY

```
Verificá que el proyecto esté listo para producción.

Checklist antes del deploy:
- [ ] Todos los datos del cliente están en config/ (no quedan datos de Punto Chef)
- [ ] Todas las imágenes existen en assets/images/
- [ ] Todos los videos existen en assets/videos/
- [ ] El WhatsApp abre la conversación correcta
- [ ] Google Maps muestra la ubicación correcta
- [ ] El responsive funciona en mobile y desktop
- [ ] No hay errores en la consola del navegador
- [ ] El SEO (título y meta description) está personalizado

Reportar cualquier problema encontrado antes de hacer el deploy.
```

---

## CONECTAR DOMINIO EN VERCEL

```
El sitio ya está desplegado en Vercel en la URL: [URL-VERCEL]

Necesito conectar el dominio [DOMINIO DEL CLIENTE] a este proyecto.

Indicame paso a paso:
1. Qué registros DNS debo crear en el panel del registrador de dominio
2. Cómo verificar que la propagación fue exitosa
3. Cómo confirmar que el HTTPS está activo
```
