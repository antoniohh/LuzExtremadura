# Sesión de Desarrollo — Luz Extremadura v1.0.0

Registro técnico de arquitectura, diseño, decisiones y despliegue del portal **Luz Extremadura**.

---

## 1. Contexto y Objetivos

El proyecto nace con el propósito de trasladar el modelo de éxito, rendimiento y servicio público de **Combustible Extremadura** al sector energético eléctrico:
- Ofrecer el precio oficial de la luz (**tarifa regulada PVPC 2.0TD**) hora a hora.
- Enfocar la herramienta en las necesidades y clima de **Extremadura** (Badajoz y Cáceres).
- Eliminar la publicidad abusiva, pop-ups y rastreo invasivo habituales en los portales nacionales.
- Crear una interfaz limpia, accesible y veloz basada en **Astro** y **Tailwind CSS**.

---

## 2. Decisiones Técnicas

### 2.1. Conexión de Datos Directa con Red Eléctrica (REE)
- Se utiliza el archivo abierto `archive 70` de e·sios (`https://api.esios.ree.es/archives/70/download_json?locale=es`).
- No requiere tokens API ni pasarelas comerciales de terceros.
- Descarga los precios de hoy y mañana en un único JSON local (`public/datos/precios_luz_hoy.json`), permitiendo generar un sitio 100% estático ultrarrápido.

### 2.2. Diseño de Semáforo y Tramos
- Tres niveles semánticos de claridad inmediata:
  - **Barata:** Fondo esmeralda suave con bordes y tipografía de alto contraste.
  - **Media:** Fondo ámbar dorado.
  - **Cara:** Fondo carmín suave para desaconsejar consumos intensivos.
- Detección en vivo de la hora en curso en la zona horaria `Europe/Madrid`.

### 2.3. Privacidad Estricta (RGPD / AEPD)
- Implementación de **Google Consent Mode v2** en `<head>`.
- Denegación previa de señales (`denied`) para visitantes del EEE hasta que interactúan con el banner de cookies.
- Etiqueta de Google Analytics 4: **`G-HEKMQY6G5E`** con anonimización de IP activa.

### 2.4. Automatización con GitHub Actions
- Cron diario a las **15:51 UTC** (16:51 CET en invierno) para capturar los precios del día siguiente, compensando el retardo de colas (~4h 54m) para desplegar sobre las **21:45 CET**.
- Cron diario de respaldo y refresco matinal a las **00:24 UTC** (01:24 CET en invierno).
- Despliegue automático en GitHub Pages bajo el dominio personalizado `luzextremadura.es`.

### 2.5. Ciclo de Releases y Control de Distribución
- Flujo de empaquetado y publicación automática mediante `.github/workflows/release.yml` en etiquetas `v*`.
- Consolidación de paquetes locales precompilados y sumas SHA-256 en la carpeta `release/` (`v1.0.0` a `v1.3.2`).
- Licencia formal MIT y directrices operativas documentadas en `AGENTS.md`.

---

## 3. Registro de Versiones Recientes

### 3.1. Versión 1.1.0 (2026-11-03)
- Incorporación del banner responsivo nativo de instalación PWA en Chrome móvil (`InstallPrompt.astro`).
- Configuración de Google Consent Mode v2 delimitado por región (bloqueo estricto por defecto en el EEE).
- Actualización de la política de privacidad y cookies (`/cookies/`).

### 3.2. Versión 1.1.1 (2026-11-05)
- Limpieza y reencuadre completo del activo corporativo Open Graph (`public/assets/og-image.png`).
- Eliminación de franjas negras laterales (pillarbox) y ajuste limpio y proporcional a la relación estándar 1200 × 630 px.
- Optimización de metadatos sociales para previsualizaciones en plataformas de mensajería y redes sociales.

### 3.3. Versión 1.1.2 (2026-11-05)
- Recalibración del cron de GitHub Actions de previsión del día siguiente a `14:51 UTC` (`51 14 * * *`).
- Compensación del retardo medido en las colas de GitHub Actions (~4 h 54 min) para asegurar la publicación efectiva de la previsión de precios a las 20:45 CET (8:45 PM).
- Sincronización del paquete de distribución local y notas de versión `v1.1.2`.

### 3.4. Versión 1.1.3 (2026-11-06)
- Retraso de una hora en el cron de GitHub Actions de previsión del día siguiente a `15:51 UTC` (`51 15 * * *`).
- Ajuste del tiempo de despliegue efectivo a las 21:45 CET tras compensar la latencia de colas.
- Sincronización del paquete de distribución local y notas de versión `v1.1.3`.

### 3.5. Versión 1.1.4 (2026-11-08)
- Desacoplamiento de fechas estáticas en las etiquetas `<title>` y `<meta name="description">` en `src/pages/index.astro`.
- Resolución de pérdida de CTR en Google SERP provocada por snippets desfasados guardados en caché por Googlebot.
- Saneamiento y coherencia de tarjetas sociales Open Graph y Twitter Cards sin variables temporales caducables.
- Automatización de la señal de frescura de contenido mediante actualización diaria de `<lastmod>` en `public/sitemap.xml` vía `scripts/actualizar_precios_luz.mjs`.
- Sincronización del paquete de distribución local y notas de versión `v1.1.4`.

### 3.6. Versión 1.2.0 (2026-11-12)
- Incorporación de la barra superior transversal `NetworkBar.astro` 100% responsiva y módulo de enlazado SEO en `Footer.astro` para interconectar *Luz*, *Combustible*, *Embalses* y *GlucoLuna*.

### 3.7. Versión 1.2.1 (2026-11-13)
- Renovación completa de la identidad visual y activos de marca con Nano Banana y trazado vectorial de alta precisión (`Logo.astro`, `favicon.svg`, `logo.svg`, `logo.png`, `icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon.ico` y `og-image.png` de 1200×630 px).

### 3.8. Versión 1.3.0 (2026-11-16) — Dominio Propio `luzextremadura.es` y Bloque Legal
- Migración de configuración canónica al dominio propio `https://luzextremadura.es` (`public/CNAME`, `astro.config.mjs`, `src/lib/site.ts`, `NetworkBar.astro`, `robots.txt`, `sitemap.xml` y `scripts/actualizar_precios_luz.mjs`).
- Creación e integración del bloque legal y de contacto completo: `/aviso-legal/`, `/privacidad/`, `/cookies/` y `/contacto/` con correo oficial `info@antoniohorrillo.com`.
- Documentación detallada en [`docs/migracion-dominio-y-paginas-legales.md`](migracion-dominio-y-paginas-legales.md).

### 3.9. Versión 1.3.1 (2026-11-17) — Sincronización del Dominio `gasolinerasextremadura.es`
- Actualización del enlace y denominación de *Gasolineras Extremadura* (`https://gasolinerasextremadura.es/`) en `src/components/NetworkBar.astro`, `src/components/Footer.astro` y `src/pages/aviso-legal.astro`.

### 3.10. Versión 1.3.2 (2026-11-18) — Actualización del Dominio en Tarjeta Social Open Graph
- Actualización del dominio rotulado en la creatividad social Open Graph (`public/assets/og-image.png`, `1200×630 px`), sustituyendo `luz.antoniohorrillo.com` por `luzextremadura.es` con tipografía corporativa `Inter` y preservación íntegra del diseño original.
- Actualización de `AGENTS.md`, `README.md`, `CHANGELOG.md` y artefactos de distribución en `release/`.

### 3.11. Versión 1.3.3 (2026-12-04) — Frescura Automática de Datos en Navegador y PWA Android
- Refactorización de `public/sw.js` (`CACHE_NAME = "luz-extremadura-v1.3.3"`): retirada de `/` de `STATIC_ASSETS`, estrategia `network-first` con `{ cache: "no-cache" }` para navegación HTML (`mode === "navigate"`) y `/datos/` (revalidación inmediata de `ETag` en GitHub Pages con respaldo offline), modo *network-only* para `/datos/version.json` y manejo seguro de redirecciones.
- Creación del endpoint estático ligero `src/pages/datos/version.json.ts` (`/datos/version.json`) sincronizado en compilación con `generadoEl`, `fechaHoy` y `tieneManana` de `precios_luz_hoy.json`.
- Incorporación en `src/layouts/BaseLayout.astro` del registro del SW con `{ updateViaCache: "none" }` y comprobación automática de frescura en `load`, `visibilitychange`, `pageshow` y `controllerchange`, con recarga automática única protegida contra bucles mediante `sessionStorage` para detectar sin F5 tanto el cambio de día como la publicación nocturna de mañana.
- Retirada de la comprobación redundante sin protección anti-bucle en `src/pages/index.astro`, manteniendo el refresco en vivo de la hora actual (`actualizarHoraActual`).
- Empaquetado final en `release/luz-extremadura-v1.3.3.zip`, `release/luz-extremadura-v1.3.3.zip.sha256` y `release/RELEASE_NOTES_v1.3.3.md`.
