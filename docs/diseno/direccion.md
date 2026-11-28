# Dirección de arte — Portafolio de Karla Brenes

**Tipo de negocio: Servicio profesional (portafolio y currículum de una analista programadora Oracle).**
Lidera: la persona, su forma de trabajar, su trayectoria verificable y una forma clara de contactarla.
No corresponde: barras de porcentaje de habilidades, cifras inventadas, fotos de banco, tarjetas decorativas.

---

## 1. Reconocimiento

### Estado actual del repo
- Next.js 15 + React 19 + Tailwind 3 + shadcn/ui (más de 40 componentes de `ui/` sin usar).
- Paleta actual: café vino `#634647` + dorado `#ddad81`, fondo degradado café con patrón de puntos y tarjetas blancas al 95 %.
- Tipografía: la del sistema (no se carga ninguna fuente).
- Secciones: Hero → Sobre mí → Experiencia → Educación → Habilidades → Certificaciones e idiomas → Referencias → Contacto.

### Problemas detectados (diseño, contenido y accesibilidad)
| Problema | Dónde | Por qué importa |
|---|---|---|
| `<html lang="en">` en un sitio en español | `app/layout.tsx` | Los lectores de pantalla leen con pronunciación inglesa (WCAG 3.1.1) |
| Formulario de contacto falso: solo hace `alert()` y no envía nada | `components/contact.tsx` | Los mensajes se pierden; engaña a quien escribe |
| Inputs sin `<label>` (solo placeholder) | `components/contact.tsx` | Falla WCAG 1.3.1 y 3.3.2 |
| Títulos de sección son `<button>` con tooltip en hover | `components/section-title.tsx` | No hay `<h2>`: la página no tiene estructura de encabezados; tooltip inaccesible por teclado |
| Barras de porcentaje ("Trabajo en equipo 90 %") | `components/skills.tsx` | Cifras sin base; resta credibilidad |
| Tarjeta "03 Habilidades destacadas" metida en Experiencia; numeración 01/02/03 | `components/experience.tsx` | Mezcla contenido; la numeración no es una secuencia |
| Colores sueltos de Tailwind (indigo, violet, blue, green, `#10b981`) | experiencia, educación, contacto | Rompen cualquier paleta; sin sistema |
| Botones con `window.location.href` en vez de enlaces | hero, about | No son enlaces reales; sin foco propio |
| Texto `text-justify` | about | Ríos de espacio, dificulta lectura (1.4.8) |
| Foto desde un blob de v0 (`hebbkx1anhila5yf...`) | hero | Puede desaparecer; debe ir en `/public` |
| `metadata.description: "Created with jasc"` | layout | SEO nulo |
| Fecha de nacimiento y teléfonos de referencias públicos | about, references | Datos personales expuestos; **decisión de Karla** |
| "Fullstack Developper" (errata) | references | Ortografía |
| README repetido cinco veces | README.md | Acabado |

### Sitios anteriores de Alonso (regla de diferencia: cambiar ≥ 3 de 5 ejes)
| Sitio | Tipografía | Paleta y tema | Hero | Orden | Imagen y forma |
|---|---|---|---|---|---|
| alonsosalguero.com | Editorial de agencia | Fondo animado de color, opción alto contraste | Nombre grande + rol + 2 botones + bloques | Proyectos → intereses → sobre mí → contacto | B/N granulado |
| habla-conmigo.com (y Wendy, misma base) | Sans comercial | Acento terracota `#b5533c`, claro | Etiqueta + título + 2 botones + fila de contadores + foto | Sobre → servicios → reseñas → FAQ → contacto | Fotos de la persona, tarjetas |
| Portafolio actual de Karla | Sistema | Café/dorado con degradado | Centrado, foto circular, 2 botones | Currículum lineal | Tarjetas blancas con sombra |

Ninguna de las tres direcciones usa hero centrado con dos botones, fila de contadores, terracota ni fondo animado.

---

## 2. Material real

**Disponible**
- Nombre: Karla Tatiana Brenes Campos. Rol: Analista Programadora.
- Foto (blob de v0, hay que descargarla a `/public`).
- Objetivo profesional (texto en `about.tsx`).
- Experiencia: Coopealianza R.L. (2021 – actualidad): PL/SQL, Oracle Forms, Visual Basic .NET, IIS básico. AVS Solutions (2019 – 2020): app móvil MVC de inventario con web services.
- Educación: UNED, Licenciatura en Desarrollo de Aplicaciones Web (2022 – en curso). UNA, Bachillerato en Ingeniería en Sistemas de Información (2015 – 2020).
- Certificaciones: Scrum Master (2024), Scrum (2024). Idiomas: español nativo, inglés B1.
- Contacto: correo karlatatianabc@gmail.com, WhatsApp, Instagram. Ubicación: Daniel Flores, Pérez Zeledón.
- Referencias: tres personas con puesto y teléfono.

**Pendiente de Karla (marcado como supuesto en el diseño)**
- Proyectos o logros concretos en Coopealianza (sin datos confidenciales): módulos, procesos que mejoró, volumen.
- LinkedIn y CV en PDF descargable.
- Foto en mejor resolución (idealmente de medio cuerpo, fondo neutro).
- Si quiere publicar fecha de nacimiento y teléfonos de referencias (recomendación: quitarlos y poner "Referencias a solicitud").
- Servicio para el formulario (Formspree, Resend o simplemente `mailto:` + WhatsApp).

---

## 3. Texto base

- **h1:** Karla Brenes, analista programadora Oracle.
- **Bajada:** Desarrollo y mantengo sistemas financieros en PL/SQL y Oracle Forms desde 2021. Vivo en Pérez Zeledón y trabajo con equipos de todo el país.
- **Acción principal:** "Escribirme por correo" (secundaria discreta: "Descargar CV" cuando exista).
- **Voz:** primera persona, tuteo con quien visita, frases cortas, sin adjetivos de autoelogio.
- **Habilidades:** lista de herramientas con años de uso o contexto ("PL/SQL — diario desde 2021 en Coopealianza"), no porcentajes.

---

## 4. Tres direcciones

### Dirección A — «Registro»
**Concepto:** su trabajo diario son datos bien estructurados; el portafolio se lee como un registro limpio, con campos, columnas y nada de relleno.

**Paleta**
| Nombre | Hex | Rol |
|---|---|---|
| Papel | `#F3F4F1` | Fondo |
| Bruma | `#E3E7E4` | Filas alternas, bloques |
| Tinta | `#17202B` | Texto principal |
| Pizarra | `#4A5563` | Texto secundario, etiquetas |
| Petróleo | `#155E63` | Enlaces, acción principal |
| Señal ámbar | `#B45309` | Foco y estado activo (solo con subrayado o borde, nunca solo color) |
| Borde de control | `#6B737C` | Bordes de inputs |

| Par | Contraste |
|---|---|
| Tinta / Papel | 14.88:1 ✅ |
| Pizarra / Papel | 6.87:1 ✅ |
| Petróleo / Papel | 6.76:1 ✅ |
| Papel / Petróleo (botón) | 6.76:1 ✅ |
| Señal ámbar / Papel | 4.55:1 ✅ |
| Tinta / Bruma | 13.16:1 ✅ |
| Borde de control / Papel | 4.35:1 ✅ (no textual ≥ 3:1) |
| Línea decorativa `#8C949C` / Papel | 2.78:1 — solo separadores decorativos, nunca bordes de control |

**Tipografía:** IBM Plex Sans (texto y títulos, 400/500/600) + IBM Plex Mono (etiquetas de campo, fechas, tecnologías, 400/500). Ambas en Google Fonts con subset latin-ext (tildes, ñ, ¿ ¡). Escala 1.25: 16 / 20 / 25 / 31 / 39 / 49 px.

**Composición**
```
HERO (alineado a la izquierda, 2 columnas en desktop)
┌───────────────────────────────────────────────────────────┐
│ KB  Experiencia  Formación  Contacto          [Correo →]  │
├───────────────────────────────┬───────────────────────────┤
│ Karla Brenes,                 │  ┌─────────────────────┐  │
│ analista programadora Oracle. │  │      foto 4:5       │  │
│                               │  │   (sin círculo)     │  │
│ Bajada en 2 líneas…           │  └─────────────────────┘  │
│                               │  nombre    Karla T. Brenes│
│ [Escribirme por correo]       │  base      Pérez Zeledón  │
│                               │  stack     PL/SQL · Forms │
└───────────────────────────────┴───────────────────────────┘
EXPERIENCIA (tabla real, no tarjetas)
 PERIODO        ENTIDAD             QUÉ HICE                 STACK
 2021 — hoy     Coopealianza R.L.   Programación y gestión…  PL/SQL Forms VB.NET
 2019 — 2020    AVS Solutions       App móvil de inventario… MVC · Web services
```
**Elemento memorable:** la «ficha» junto a la foto: pares campo/valor en mono, como un registro de base de datos que la describe. Es lo único con carácter; el resto es tipografía y aire.

**Movimiento:** ninguno. Solo transiciones de color en hover/foco.

---

### Dirección B — «Valle del General»
**Concepto:** trabaja desde Pérez Zeledón para el resto del país; el sitio toma el verde del valle, la niebla del Chirripó y el café de altura de la zona.

**Paleta**
| Nombre | Hex | Rol |
|---|---|---|
| Niebla | `#EDF1EC` | Fondo |
| Bosque | `#183A2E` | Texto y bloque del hero |
| Musgo | `#46603F` | Texto secundario |
| Café de altura | `#7A4A2A` | Acento: enlaces y fechas |
| Liquen | `#C9D8A8` | Texto/acento sobre bosque |
| Curva de nivel | `#8FA393` | Solo líneas decorativas del mapa |

| Par | Contraste |
|---|---|
| Bosque / Niebla | 10.93:1 ✅ |
| Musgo / Niebla | 6.12:1 ✅ |
| Café de altura / Niebla | 6.48:1 ✅ |
| Niebla / Bosque | 10.93:1 ✅ |
| Liquen / Bosque | 8.24:1 ✅ |
| Curva de nivel / Niebla | 2.35:1 — decorativo, sin información |

**Tipografía:** Source Serif 4 (títulos, 600) + Source Sans 3 (texto, 400/600). Google Fonts, latin-ext.

**Composición**
```
HERO (bloque verde a sangre, texto abajo a la izquierda)
┌───────────────────────────────────────────────────────────┐
│░░░░ curvas de nivel del Chirripó (SVG estático) ░░░░░░░░░░│
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░┌──────────┐░░░░░░│
│ Karla Brenes                           │ foto 3:4 │      │
│ analista programadora Oracle           └──────────┘      │
│ Daniel Flores, Pérez Zeledón · 9°20′ N                   │
│ [Escribirme por correo]                                  │
└───────────────────────────────────────────────────────────┘
TRAYECTORIA (línea vertical tipo sendero, fechas en café)
 2021 ●── Coopealianza R.L.
 2019 ●── AVS Solutions
 2015 ●── UNA
```
**Elemento memorable:** las curvas de nivel del cerro Chirripó dibujadas en SVG detrás del hero (estáticas). Atan a la persona a su lugar.

**Movimiento:** ninguno o, como máximo, Blur al abrir el menú móvil.

---

### Dirección C — «Resaltador»
**Concepto:** quien revisa código y requerimientos subraya lo importante; el sitio es blanco, sobrio y usa un solo resaltador amarillo para marcar lo que de verdad importa.

**Paleta**
| Nombre | Hex | Rol |
|---|---|---|
| Blanco frío | `#F7F8FA` | Fondo |
| Carbón | `#1C1F24` | Texto |
| Gris acero | `#525A66` | Texto secundario |
| Verde cooperativa | `#0B6B4F` | Acción principal y enlaces |
| Resaltador | `#F5D25A` | Fondo detrás de 1 frase por sección |
| Borde de control | `#7A828E` | Inputs |

| Par | Contraste |
|---|---|
| Carbón / Blanco frío | 15.55:1 ✅ |
| Gris acero / Blanco frío | 6.56:1 ✅ |
| Verde cooperativa / Blanco frío | 6.12:1 ✅ |
| Blanco / Verde cooperativa (botón) | 6.50:1 ✅ |
| Carbón / Resaltador | 11.21:1 ✅ |
| Borde de control / Blanco frío | 3.65:1 ✅ (no textual) |

**Tipografía:** Atkinson Hyperlegible (todo el texto, 400/700; diseñada para baja visión) + JetBrains Mono (tecnologías y fechas). Google Fonts, latin-ext.

**Composición**
```
HERO (una columna ancha, alineada a la izquierda, sin foto grande)
┌───────────────────────────────────────────────────────────┐
│ (foto 64px) Karla Brenes                 Correo  WhatsApp │
│                                                           │
│ Desarrollo y mantengo ▓▓sistemas financieros▓▓            │
│ en PL/SQL y Oracle Forms desde 2021.                      │
│                                                           │
│ [Escribirme por correo]                                   │
└───────────────────────────────────────────────────────────┘
SECCIÓN INTERIOR (columna de etiqueta + contenido)
 Experiencia │ Coopealianza R.L. · 2021 — hoy
             │ Programación y gestión de requerimientos…
             │ PL/SQL  Oracle Forms  VB.NET  IIS
```
**Elemento memorable:** el trazo de resaltador detrás de una sola frase por sección (con `mark`, no solo color: también cambia el peso a 700).

**Movimiento:** Magnification suave en el trazo al entrar en pantalla, desactivado con `prefers-reduced-motion`. Nada más.

---

## 5. Prueba anti-genérico

| Lugar común | A | B | C |
|---|---|---|---|
| Crema + serif + terracota | No | Serif sí, pero sobre verde niebla; sin terracota | No |
| Casi negro + acento ácido | No | No | No |
| Degradado morado/azul; Inter/Roboto/Space Grotesk | No (Plex, justificado: sistemas empresariales) | No | No |
| Hero centrado + 2 botones + cifras | No: izquierda, 1 acción | No | No |
| Todo en tarjetas iguales con sombra | No: tabla | No: sendero | No: columnas |
| Etiqueta en mayúsculas sobre cada título / palabra en otro color | Encabezados de tabla en mono, son datos reales | No | El resaltador es la única marca, 1 por sección |
| Numeración 01/02/03 sin secuencia | Eliminada | Eliminada | Eliminada |
| Fade + slide en cada sección | Eliminado | Eliminado | Eliminado |
| Íconos de línea como ilustración | Eliminados | Eliminados | Eliminados |

**Prueba del logo:** A depende de su oficio (bases de datos), B de su lugar (Pérez Zeledón), C de su forma de trabajar (revisión, QA, Scrum). Ninguna sirve tal cual para otra persona cambiando solo el nombre.

---

## 6. Presupuesto de accesibilidad (aplica a las tres)

| Criterio WCAG 2.2 | Cómo se cumple |
|---|---|
| 1.4.3 Contraste | Tablas de arriba, todo texto ≥ 4.5:1 |
| 1.4.11 No textual | Bordes de control ≥ 3:1; foco ≥ 3:1 |
| 2.4.7 / 2.4.11 Foco | Contorno de 3 px con el color de foco de cada dirección, `scroll-padding-top` igual a la altura del header |
| 2.5.8 Objetivo | Enlaces del menú y botones ≥ 44 px de alto en móvil |
| 1.4.10 / 1.4.4 Reflow y zoom | Tabla de A pasa a lista apilada bajo 640 px; sin scroll horizontal a 320 px |
| 1.4.12 Espaciado | Sin alturas fijas en tarjetas ni inputs (`h-14` actual se elimina) |
| 2.2.2 / 2.3.3 Movimiento | Sin animaciones automáticas; `prefers-reduced-motion` respetado |
| 1.4.1 Color | Estado actual del menú con subrayado; "En curso" con texto |
| 1.3.1 / 2.4.6 Estructura | Un `h1`, un `h2` por sección, `label` en cada campo, `lang="es-CR"` |
| 2.4.1 Saltar | Enlace "Saltar al contenido" |

Validación final con [[wcag-agent]] y `critica-diseno-web`.

---

## 7. Siguiente paso
Karla/Alonso eligen A, B o C → se generan tokens en `globals.css` y `tailwind.config.js` → se construye con `frontend-design` → `motion-gestures-integrator` solo si la dirección lo pide → revisión con `critica-diseno-web`.
