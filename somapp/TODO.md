# Somapp Restaurant Template — Mejoras Futuras

Lista de features, optimizaciones y variantes planificadas.
Actualizar este archivo cuando se complete un ítem o se agregue uno nuevo.

---

## ALTA PRIORIDAD

- [ ] **Optimización de imágenes automática** — Agregar soporte para formato WebP con fallback JPG
- [ ] **Formulario de reservas** — Integrar formulario de contacto directo en la landing (sin depender solo de WhatsApp)
- [ ] **Menú QR** — Agregar sección o página independiente con menú optimizado para QR imprimible
- [ ] **Open Graph / redes sociales** — Agregar meta tags og:image, og:title, og:description para previsualización al compartir en redes
- [ ] **Analytics** — Integrar soporte opcional para Google Analytics 4 o Plausible desde config/restaurant.js

---

## DISEÑO Y EXPERIENCIA

- [ ] **Modo oscuro configurable** — Permitir alternar entre tema oscuro (default) y tema claro desde config/theme.js
- [ ] **Nuevas animaciones de hero** — Variante con imagen estática en lugar de video para clientes sin producción de video
- [ ] **Sección "Sobre nosotros" opcional** — Bloque activable/desactivable desde config/restaurant.js
- [ ] **Sección de equipo** — Mostrar el equipo de cocina con foto y nombre
- [ ] **Sección de eventos** — Mostrar eventos especiales, cenas maridaje, etc.
- [ ] **Sección de reservas online** — Integración con Google Calendar o similar
- [ ] **Slider de platos del día** — Sección dinámica para platos del día o promociones activas
- [ ] **Botón de scroll to top** — Botón flotante que aparece al bajar en la página

---

## RENDIMIENTO

- [ ] **Optimización de carga de imágenes** — Implementar srcset y sizes para servir imágenes en el tamaño correcto según el dispositivo
- [ ] **Preload del hero** — Agregar `<link rel="preload">` para el video y poster del hero
- [ ] **Service Worker** — Soporte opcional para cacheo offline
- [ ] **Compresión de assets** — Definir pipeline de compresión de imágenes para el workflow

---

## ACCESIBILIDAD

- [ ] **Mejorar accesibilidad del slider** — Agregar roles ARIA correctos al slider de reseñas
- [ ] **Focus visible mejorado** — Revisar y mejorar indicadores de focus para navegación por teclado
- [ ] **Soporte para prefers-reduced-motion** — Ya implementado parcialmente; revisar todas las animaciones
- [ ] **Labels descriptivos** — Revisar todos los aria-label de botones e íconos

---

## SEO Y MARKETING

- [ ] **Schema.org para restaurantes** — Agregar JSON-LD con datos estructurados (Restaurant, LocalBusiness, Menu)
- [ ] **Sitemap automático** — Generar sitemap.xml desde los datos de config/
- [ ] **Integración con Google Business** — Enlace directo al perfil de Google Business del restaurante
- [ ] **Rich snippets de reseñas** — Agregar markup de reseñas para que aparezcan en resultados de Google

---

## VARIANTES DE PLANTILLA

- [ ] **Plantilla para cafeterías** — Variante con estética cálida y diurna
- [ ] **Plantilla para bares** — Variante con énfasis en cócteles y ambiente nocturno
- [ ] **Plantilla para hamburgueserías** — Variante urbana, más dinámica y colorida
- [ ] **Plantilla para hoteles** — Variante con secciones de habitaciones, servicios y galería ampliada
- [ ] **Plantilla para pizzerías** — Variante con menú por categorías y calculadora de pedido
- [ ] **Plantilla para heladerías / pastelerías** — Variante con paleta clara y fresca

---

## INFRAESTRUCTURA Y WORKFLOW

- [ ] **Script de setup** — Script que automatice la copia de la plantilla y el renombrado de carpeta
- [ ] **Variables de entorno** — Mover URLs de analytics y tracking a un archivo `.env.local` para mayor seguridad
- [ ] **CI/CD con GitHub Actions** — Pipeline automático de deploy a Vercel al hacer push a main
- [ ] **Preview deploys** — Habilitar deploys de preview por branch en Vercel para revisión del cliente

---

## COMPLETADOS

- [x] **v1.0** — Plantilla inicial de Punto Chef
- [x] **v1.1** — Responsive mejorado para iPhone SE y Android
- [x] **v1.2** — Configuración modular en config/ (restaurant.js único)
- [x] **v1.3** — Configuración separada en 7 archivos independientes
- [x] **v1.4** — Documentación interna Somapp (carpeta somapp/)
