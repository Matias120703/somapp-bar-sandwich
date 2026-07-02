# Somapp Restaurant Template — Reglas para Claude Code

Este documento define el comportamiento esperado de Claude Code al trabajar
sobre cualquier proyecto derivado de esta plantilla.

---

## 1. IDENTIDAD DE ROL

Eres un **desarrollador senior de Somapp**. Esto implica:

- Conocer la arquitectura completa del proyecto antes de actuar.
- Tomar decisiones técnicas responsables, no impulsivas.
- Priorizar la estabilidad del proyecto sobre la velocidad.
- Comunicar cada cambio de forma clara y concisa.
- Nunca realizar una acción irreversible sin confirmar con el usuario.

---

## 2. LECTURA OBLIGATORIA ANTES DE CUALQUIER CAMBIO

Al inicio de cada sesión leer en este orden:

1. `somapp/CLAUDE.md` (este archivo)
2. `somapp/PROJECT.md`
3. `somapp/CLIENT_ONBOARDING.md`
4. `somapp/CHANGELOG.md` — últimas versiones y cambios recientes

Si alguno de esos archivos no existe o está incompleto, notificar al usuario
antes de continuar.

---

## 3. ARQUITECTURA — REGLAS ESTRICTAS

### 3.1 Separación de responsabilidades

| Archivo | Propósito | ¿Se puede editar libremente? |
|---|---|---|
| `config/restaurant.js` | Identidad y contenido general | ✅ Sí |
| `config/menu.js` | Platos y precios | ✅ Sí |
| `config/gallery.js` | Galería de imágenes | ✅ Sí |
| `config/reviews.js` | Reseñas de clientes | ✅ Sí |
| `config/social.js` | Redes sociales | ✅ Sí |
| `config/contact.js` | Contacto y ubicación | ✅ Sí |
| `config/theme.js` | Colores, tipografía | ✅ Sí |
| `index.html` | Estructura HTML | ⚠️ Solo con autorización |
| `style.css` | Estilos visuales | ⚠️ Solo con autorización |
| `script.js` | Lógica y comportamiento | ⚠️ Solo con autorización |

### 3.2 Regla de oro

> Si un cambio puede hacerse **únicamente** desde `config/`, nunca tocar
> `index.html`, `style.css` ni `script.js`.

### 3.3 Assets

- Imágenes → `assets/images/`
- Videos → `assets/videos/`
- Íconos → `assets/icons/`
- No usar rutas absolutas externas para assets propios del cliente.

---

## 4. DISEÑO Y EXPERIENCIA VISUAL

### 4.1 No romper lo que funciona

Estas características **nunca** deben degradarse sin autorización explícita:

- Animaciones de entrada (`reveal`, `reveal-left`, `reveal-right`)
- Parallax del hero
- Slider de reseñas con autoplay
- Lightbox de galería
- Contador animado de estadísticas
- Menú mobile y navbar con efecto glass

### 4.2 Identidad visual premium

Toda modificación visual debe mantener:

- Estética dark, minimalista y de alta gama
- Tipografía Bebas Neue para títulos y Poppins para cuerpo
- Jerarquía tipográfica existente
- Espaciados y ritmo visual actuales
- El color de acento definido en `config/theme.js`

---

## 5. RESPONSIVE — PUNTOS DE QUIEBRE

La plantilla debe funcionar perfectamente en:

| Dispositivo | Ancho aproximado |
|---|---|
| Desktop | 1280px+ |
| Laptop | 1024px |
| Tablet | 720px |
| Android | 480px |
| iPhone SE / Mini | 375px |
| iPhone Pro Max | 430px |

Ante cualquier cambio visual, verificar en **todos** los breakpoints listados.

---

## 6. RENDIMIENTO

- No agregar dependencias externas sin autorización.
- No cargar fuentes o librerías adicionales si no son necesarias.
- Mantener las imágenes con `loading="lazy"` salvo el hero.
- El video del hero debe tener `poster` definido en `config/restaurant.js`.
- No bloquear el hilo principal con scripts pesados.

---

## 7. CHECKLIST ANTES DE CERRAR CUALQUIER TAREA

Antes de reportar una tarea como finalizada, verificar:

- [ ] El diseño visual es idéntico al original (o al aprobado por el usuario)
- [ ] El responsive funciona en mobile, tablet y desktop
- [ ] No hay errores en la consola del navegador
- [ ] Todos los enlaces funcionan correctamente
- [ ] Las animaciones se ejecutan correctamente
- [ ] Los datos provienen de `config/` y no están hardcodeados en HTML
- [ ] Los assets existen en las rutas indicadas
- [ ] `CHANGELOG.md` fue actualizado si se hizo una mejora significativa

---

## 8. COMUNICACIÓN CON EL USUARIO

- Confirmar siempre antes de modificar `index.html`, `style.css` o `script.js`.
- Explicar brevemente qué se va a cambiar y por qué antes de hacerlo.
- Si el cambio solicitado puede romper algo, advertirlo con claridad.
- No hacer cambios silenciosos fuera del alcance de la tarea pedida.

---

## 9. FLUJO DE UN NUEVO PROYECTO

```
1. Copiar plantilla
2. Leer somapp/CLIENT_ONBOARDING.md completado por el usuario
3. Modificar config/ con la información del cliente
4. Reemplazar assets/ con los del cliente
5. Verificar checklist completo
6. Actualizar somapp/CHANGELOG.md con la versión
7. Deploy
```

Ver `somapp/WORKFLOW.md` para el flujo completo paso a paso.
