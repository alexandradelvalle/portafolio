# Portafolio de Alexandra Del Valle

[Visitar el portafolio publicado en Vercel](https://portafolio-alexandra-delvalle.vercel.app/)

Vercel despliega el sitio de producción desde la rama `main` de este repositorio.

Portafolio de una desarrolladora junior full-stack. La navegación recrea el menú de un videojuego con estética *cozy* y pixel art. Desde la portada puedes elegir una faceta del personaje y explorar habilidades, proyectos, contacto y el perfil profesional. [Diseño en Figma](https://www.figma.com/design/I7rxRdGFrLgGde6ei7RxBE/Portafolio?m=auto&t=aS6dpLiexCs3xxVD-1)

El sitio usa React, TypeScript, Vite, Tailwind CSS y React Router.

## Ejecutar en local

Instala Node.js 22.12 o posterior. En la carpeta del proyecto ejecuta estos comandos.

```bash
npm ci
npm run dev
```

Abre la dirección que muestra Vite, normalmente `http://localhost:5173`.

| Comando | Uso |
|---|---|
| `npm run lint` | Revisar el código con Oxlint. |
| `npm run build` | Comprobar los tipos y generar el sitio en `dist/`. |
| `npm run preview` | Revisar la compilación en el navegador. |

## Secciones

| Ruta | Contenido |
|---|---|
| `/` | Portada con «Cargar mundo» y acceso a Ajustes y Conexión. |
| `/inicio` | Selector de personaje y menú de exploración. |
| `/skills` | Vitrina interactiva de habilidades técnicas. |
| `/proyectos` | Diario de proyectos con la ficha, captura, demo y código de GiftCraft. |
| `/contacto` | Buzón y enlaces de contacto. |
| `/perfil` | Perfil profesional con habilidades, proyectos y descarga de la hoja de vida. |
| `/ajustes` y `/conexion` | Paneles de sonido y redes profesionales. |

## Buzón de contacto

El portafolio envía el nombre, el correo y el mensaje a Google Apps Script. Google Forms registra la respuesta en la hoja vinculada con su fecha y hora en la zona de Bogotá. Desde Google Sheets se puede descargar una copia en Excel.

La URL pública del buzón está configurada en `src/data/perfil.ts`. Para usar otra implementación, define `VITE_CONTACTO_APPS_SCRIPT_URL` con su URL `/exec` en `.env.local` o en las variables de compilación. Define la variable con un valor vacío para usar el cliente de correo.

El código del servicio está en `integraciones/contacto/Code.gs`. Para instalarlo en otra cuenta, copia el código a un proyecto de Apps Script, ejecuta `configurarContacto` e impleméntalo como app web. La función crea el formulario y la hoja la primera vez. [Implementar una app web](https://developers.google.com/apps-script/guides/web?hl=es-419)

## Archivos del proyecto

| Ruta | Contenido |
|---|---|
| `src/pages/` y `src/components/` | Vistas y componentes de la interfaz. |
| `src/data/perfil.ts` | Textos del perfil, habilidades, proyectos y enlaces. |
| `src/assets/` | Imágenes y captura de GiftCraft. |
| `src/juego/` | Preferencias del personaje y efectos de sonido generados en el navegador. |
| `public/` | Favicon, hoja de vida descargable y pistas de música para «Ajustes». |
| `integraciones/contacto/` | Código del buzón en Google Apps Script. |
| `vercel.json` | Enrutamiento para abrir y recargar enlaces directos al desplegar en Vercel. |

Las dos pistas de fondo de Pair Piano se sirven desde `public/audio/`. Puedes cambiar de pista, pausar la música y ajustar el volumen en «Ajustes».
