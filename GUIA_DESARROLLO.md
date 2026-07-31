# Guia de desarrollo

Este documento explica como correr el proyecto y donde editar las partes principales de la interfaz.

## Requisitos

- Node.js instalado.
- npm instalado.
- Terminal abierta en la carpeta del proyecto.

Carpeta del proyecto:

```bash
/Users/joslu/Desktop/making_stuff/maestranza-club
```

## Instalar dependencias

La primera vez que trabajes con el proyecto, ejecuta:

```bash
npm install
```

Esto instala React, Vite, Tailwind CSS, React Router, Motion y Lucide React.

## Correr el servidor local

Desde la carpeta del proyecto:

```bash
npm run dev
```

Vite mostrara una URL parecida a:

```text
http://localhost:5173/
```

Abre esa URL en el navegador.

Para detener el servidor, vuelve a la terminal y presiona:

```text
Ctrl + C
```

## Rutas disponibles

```text
/        Landing publica
/login   Pantalla visual de login
/club    Dashboard del club con datos mock
```

Ejemplos:

```text
http://localhost:5173/
http://localhost:5173/login
http://localhost:5173/club
```

## Comandos utiles

Revisar errores de TypeScript:

```bash
npm run typecheck
```

Crear build de produccion:

```bash
npm run build
```

Ver la build de produccion localmente:

```bash
npm run preview
```

## Git y archivos que no se suben

El proyecto incluye `.gitignore` para evitar subir archivos pesados o generados:

```text
node_modules/
dist/
.DS_Store
.env
.env.local
```

Antes de hacer commit, revisa:

```bash
git status
```

No subas `node_modules` ni `dist`; se regeneran con `npm install` y `npm run build`.

## Donde cambiar colores

Los colores principales estan en:

```text
src/styles/globals.css
```

Busca estos bloques:

```css
:root {
  --background: #f5f5f2;
  --surface: #ffffff;
  --surface-muted: #d1d1cc;
  --foreground: #111111;
  --muted: #555551;
  --border: #d1d1cc;
  --accent: #111111;
  --accent-hover: #333333;
}

:root[data-theme="dark"] {
  --background: #111111;
  --surface: #1b1b1a;
  --surface-muted: #2d2d2a;
  --foreground: #f5f5f2;
  --muted: #c4c4be;
  --border: #4a4a46;
  --accent: #f5f5f2;
  --accent-hover: #d1d1cc;
}
```

Significado de cada variable:

```text
--background      fondo general
--surface         tarjetas y bloques principales
--surface-muted   areas secundarias y fondos internos suaves
--foreground      texto principal
--muted           texto secundario
--border          lineas y bordes
--accent          color principal de botones y progreso
--accent-hover    color del boton al pasar el mouse
```

Estos colores tambien se conectan con Tailwind en el bloque `@theme` del mismo archivo.

## Tema claro y oscuro

El cambio de tema esta en:

```text
src/theme.tsx
```

El boton visual esta en:

```text
src/components/ui/ThemeToggle.tsx
```

El tema se aplica poniendo `data-theme="light"` o `data-theme="dark"` en el elemento `html`.
La preferencia se guarda en `localStorage` con la llave:

```text
maestranza-theme
```

El boton de tema aparece actualmente en:

```text
src/components/layout/PublicHeader.tsx
src/components/layout/ClubHeader.tsx
src/pages/LoginPage.tsx
```

## Donde cambiar fuentes

Las fuentes estan importadas en:

```text
src/styles/globals.css
```

Bloque principal:

```css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Newsreader:opsz,wght@6..72,400..700&display=swap");
```

Actualmente se usa:

```text
Newsreader       marca Maestranza, titulos de libros y textos editoriales
Instrument Sans  navegacion, botones, etiquetas, campos y titulos funcionales
```

Regla general:

```text
Si el texto ayuda a usar la interfaz, usa Instrument Sans.
Si el texto se siente como lectura, libro, cita o marca editorial, usa Newsreader.
```

## Donde cambiar contenido

Datos mock del libro, reunion, integrantes y progreso:

```text
src/data/mockData.ts
```

Ahi puedes cambiar:

```text
title
author
totalPages
coverUrl
meetingAt
location
description
memberProgress
```

## Hero de la landing

El hero actual vive en:

```text
src/pages/LandingPage.tsx
```

Estructura actual:

```text
Eyebrow:  Club de lectura privado
Titulo:   Un club para leer con otros.
Texto:    Explica Maestranza como la gente que te ayuda a leer.
Visual:   Monograma M grande en Newsreader.
Widget:   Estado del club con 10 miembros, 1 libro actual y Tlaxcala.
```

Recomendaciones para cambiar esta zona:

```text
Mantener el titulo corto.
Mover explicaciones largas al parrafo secundario.
Evitar textos largos dentro del cuadro visual.
Usar el monograma M como recurso generico de marca.
Mantener el widget pequeno, discreto y con pocos datos.
No usar imagenes en el hero si compiten con la portada del libro actual.
```

Si quieres cambiar el monograma:

```text
Busca el texto "M" en src/pages/LandingPage.tsx.
Mantenerlo con font-serif para conservar el tono editorial.
```

Si quieres cambiar los datos del widget:

```text
Busca "Estado del club" en src/pages/LandingPage.tsx.
Actualiza solo las tres lineas visibles si el cambio es temporal.
Si el dato debe venir de datos reales, conectarlo despues desde src/data/mockData.ts o backend.
```

## Donde subir imagenes

Las imagenes publicas del proyecto deben vivir en:

```text
public/images/
```

Ejemplo actual:

```text
public/images/current-reading-cover.webp
```

Para usar una imagen desde React o desde los datos mock, referencia la ruta publica asi:

```ts
coverUrl: "/images/current-reading-cover.webp"
```

No uses rutas relativas como `../../public/images/...` dentro de componentes.

## Recomendaciones para imagenes

Portadas de libros:

```text
Proporcion recomendada: 2:3 vertical
Tamano ideal:           1200 x 1800 px
Tamano minimo util:     800 x 1200 px
Formato final UI:       WebP
Formato fuente:         PNG si necesitas conservar arte sin perdida
Formato foto:           WebP o JPG
Nombre de archivo:      minusculas, sin espacios
```

Ejemplos de nombres:

```text
current-reading-cover.webp
el-concepto-de-la-angustia-cover.png
meeting-location.webp
```

Lineamientos visuales:

```text
Usar imagenes sobrias, editoriales y con buena composicion.
Evitar portadas reales con copyright si no hay permiso.
Evitar texto falso ilegible dentro de imagenes generadas.
Mantener blanco, negro, grises y papel/off-white como base.
Priorizar imagenes que se lean bien en tamanos pequenos.
```

Uso recomendado en esta base:

```text
Hero landing:          monograma M, no imagen.
Lectura actual:        portada referencial del libro.
Futuras ubicaciones:   imagenes solo si ayudan a entender lugar, libro o evento.
```

El componente que muestra la portada del libro actual esta en:

```text
src/components/reading/CurrentReading.tsx
```

Si `coverUrl` existe, se muestra la imagen. Si no existe, el componente usa una portada tipografica de respaldo.

## Emojis

Los emojis son parte del tono visual, pero deben usarse con moderacion:

```text
Si: metadatos como integrantes, ubicacion, paginas, hora o cafe.
No: titulos principales, botones, labels de formularios o navegacion.
```

Cuando un emoji sea solo decorativo, debe llevar:

```tsx
aria-hidden="true"
```

Y preferentemente clases sutiles:

```text
mr-1 opacity-70
```

## Donde editar cada pagina

Landing publica:

```text
src/pages/LandingPage.tsx
```

Login visual:

```text
src/pages/LoginPage.tsx
```

Dashboard del club:

```text
src/pages/ClubPage.tsx
```

## Componentes principales

Componentes de interfaz:

```text
src/components/ui/Button.tsx
src/components/ui/Container.tsx
src/components/ui/SectionHeading.tsx
src/components/ui/ProgressTrack.tsx
```

Componentes de layout:

```text
src/components/layout/PublicHeader.tsx
src/components/layout/ClubHeader.tsx
src/components/layout/Footer.tsx
```

Componentes de lectura:

```text
src/components/reading/CurrentReading.tsx
src/components/reading/PersonalProgress.tsx
src/components/reading/ReadingProgressBoard.tsx
src/components/reading/MemberProgressRow.tsx
src/components/reading/NextMeeting.tsx
```

## Cambios comunes

Cambiar estilo base de botones:

```text
src/components/ui/Button.tsx
```

Cambiar ancho maximo del sitio:

```text
src/components/ui/Container.tsx
```

Cambiar barras de progreso:

```text
src/components/ui/ProgressTrack.tsx
src/components/reading/MemberProgressRow.tsx
```

Cambiar encabezado publico:

```text
src/components/layout/PublicHeader.tsx
```

Cambiar encabezado del club:

```text
src/components/layout/ClubHeader.tsx
```

## Estado actual del proyecto

- No hay backend.
- No hay Supabase conectado.
- No hay autenticacion real.
- El login navega temporalmente a `/club`.
- Los datos son mock y viven en `src/data/mockData.ts`.
- El progreso personal se guarda solo en estado local de React mientras la pagina esta abierta.

## Proximo paso planeado

Integrar Supabase para:

- autenticacion de miembros;
- lectura de integrantes;
- guardado persistente del progreso;
- proteccion real de la ruta `/club`.
