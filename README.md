# Maestranza

Maestranza es una landing editorial para un club de lectura. La base actual prioriza una experiencia publica sobria: lectura actual, proximo encuentro, historia del club, integrantes, archivo de lecturas e imagenes del club.

El login y la conexion con Supabase quedan para una etapa posterior.

## Estado Actual

- Landing publica en `/`.
- Login visual en `/login`, sin autenticacion real.
- Vista privada provisional en `/club`, sin datos persistentes.
- Contenido editable centralizado en `src/data/mockData.ts`.
- Lectura actual con portada local.
- Widget del hero con imagen real del club, numero de integrantes y ubicacion.
- Seccion de historia con creditos discretos de integrantes.
- Archivo de lecturas con emoji, autor y fechas cuando existen.
- Galeria visual de momentos del club.
- Tema claro/oscuro.

El proyecto todavia no incluye backend, Supabase, autenticacion real, registro publico, comentarios, chat, notificaciones, analytics ni panel de administracion.

## Direccion Visual

- Tono editorial, sobrio y cercano.
- Paleta base: blanco roto, negro y grises neutros.
- Fuente funcional: Instrument Sans.
- Fuente editorial: Newsreader.
- Los emojis se usan como acentos pequenos en metadatos, no como decoracion principal.
- Las imagenes deben sentirse reales o documentales; evitar imagenes genericas si no aportan memoria del club.
- Usar bordes con moderacion: lineas para estructura, no cuadros en exceso.

## Contenido Editable

El contenido principal vive en:

```text
src/data/mockData.ts
```

Ahi se edita:

- `landingContent`: textos de la landing, labels, botones y metadatos.
- `currentReading`: lectura actual.
- `members`: integrantes del club.
- `clubHistory`: historia/rituales del club.
- `pastReadings`: archivo de libros, emojis y fechas.
- `clubMoments`: imagenes del carrusel visual.

La landing que consume esos datos esta en:

```text
src/pages/LandingPage.tsx
```

## Imagenes

Durante esta etapa, las imagenes estables viven en:

```text
public/images/
```

Se referencian con rutas publicas absolutas:

```ts
coverUrl: "/images/current-reading-cover.webp"
```

Imagenes actuales importantes:

```text
public/images/current-reading-cover.webp
public/images/m1.webp
public/images/m2.webp
public/images/m3.webp
public/images/m4.webp
```

Recomendaciones:

- Portadas: proporcion `2:3`, ideal `1200 x 1800 px`, formato WebP.
- Fotos del club: proporcion `3:2` o `16:9`, formato WebP, ideal menor a 350 KB.
- Nombres en minusculas, descriptivos y sin espacios.
- No guardar originales pesados dentro de `public/`.

Cuando Supabase este conectado, las imagenes editables por contenido pueden moverse a Supabase Storage. Ver [DEPLOY.md](./DEPLOY.md).

## Scripts

```bash
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Rutas

```text
/        Landing publica
/login   Pantalla visual de login
/club    Vista privada provisional
```

## Deploy

La app es una SPA hecha con Vite + React. Para produccion:

```text
Build command: npm run build
Output dir:    dist
```

Recomendacion inicial: Vercel o Netlify por simplicidad. Cloudflare Pages tambien funciona bien si quieres CDN y bajo costo.

Ver detalles en:

```text
DEPLOY.md
```

## Tecnologias

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Motion
- Lucide React

## Siguiente Etapa

- Conectar Supabase Auth para miembros invitados.
- Proteger `/club`.
- Mover lecturas a Supabase.
- Decidir si las imagenes publicas siguen en `public/images/` o pasan a Supabase Storage.
