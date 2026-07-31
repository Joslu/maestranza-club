# Maestranza

Maestranza es un prototipo web para un club de lectura privado. La base actual es una interfaz editorial, sobria y en blanco y negro, con landing minimalista, progreso de lectura, detalles del encuentro y una portada referencial para el libro actual.

## Alcance Actual Del MVP

- Landing publica.
- Pantalla visual de login sin autenticacion real.
- Dashboard privado del club usando datos mock locales.
- Tarjeta de lectura actual con portada local.
- Hero de landing con monograma editorial `M` y widget sutil de estado del club.
- Componentes reutilizables para layout, botones, detalles de lectura y progreso.

El proyecto todavia no incluye backend, Supabase, autenticacion real, registro, comentarios, chat, notificaciones, analytics ni panel de administracion.

## Direccion Visual

- Interfaz y titulos funcionales: Instrument Sans.
- Titulos de libros, marca Maestranza y textos editoriales: Newsreader.
- Fondo principal: `#F5F5F2`.
- Superficies suaves y divisores: `#D1D1CC`.
- Paleta: negro, blanco y grises neutros.
- Los botones siempre deben mantener buen contraste entre texto y fondo.
- Los emojis solo se usan como acentos sutiles en metadatos, no en titulos principales ni botones.

## Hero De La Landing

El hero actual es intencionalmente minimalista:

- Eyebrow: `Club de lectura privado`.
- Titulo principal: `Un club para leer con otros.`
- El texto secundario explica la acepcion preferida de Maestranza: la gente que te ayuda a leer y volver a los libros.
- El panel visual usa un monograma grande `M` en Newsreader.
- El widget de estado muestra solo: `10 miembros`, `1 libro actual`, `Tlaxcala`.

Esta zona debe mantenerse tranquila. Evita parrafos largos dentro del panel visual, bordes pesados, colores brillantes o imagenes decorativas, salvo que se cambie intencionalmente toda la direccion.

## Imagenes

Usa imagenes locales del proyecto para assets estables de la interfaz.

- Coloca assets publicos en `public/images/`.
- Referencia las imagenes con rutas publicas absolutas, por ejemplo `/images/current-reading-cover.webp`.
- Las portadas de libros deben usar proporcion vertical `2:3`.
- Tamano recomendado para portadas: `1200 x 1800 px` o mayor.
- Tamano minimo util para portadas: `800 x 1200 px`.
- Usa WebP para imagenes finales de UI cuando sea posible.
- Conserva PNG solo si necesitas una fuente de arte sin perdida.
- Usa WebP o JPG para imagenes fotograficas.
- Usa nombres en minusculas, descriptivos y sin espacios, por ejemplo `current-reading-cover.webp`.
- Evita usar portadas reales con copyright si no hay permiso.
- Para portadas referenciales, usa arte editorial abstracto sin texto falso legible.
- El hero actual usa un monograma tipografico, no una imagen. Las portadas pertenecen a la tarjeta de lectura actual.

Imagen actual del libro:

```text
public/images/current-reading-cover.webp
```

La ruta activa de la imagen se configura en:

```text
src/data/mockData.ts
```

## Tecnologias

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Motion
- Lucide React

## Instalacion Local

```bash
npm install
npm run dev
```

## Scripts Disponibles

```bash
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Rutas

- `/` - landing publica
- `/login` - pantalla visual de login
- `/club` - dashboard privado del club en prototipo

## Estructura De Carpetas

```text
public/
└── images/
src/
├── components/
│   ├── ui/
│   ├── layout/
│   └── reading/
├── data/
├── pages/
├── styles/
├── App.tsx
├── main.tsx
└── router.tsx
```

## Datos Y Autenticacion

Los datos de lectura, integrantes y progreso estan mockeados localmente. El formulario de login es visual y por ahora enlaza directamente a `/club`.

## Siguiente Paso Planeado

Integrar Supabase para autenticacion y persistencia del progreso de lectura.
