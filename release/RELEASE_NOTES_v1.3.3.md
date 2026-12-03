# Luz Extremadura 1.3.3

**Resolución integral de la caché obsoleta en navegador y en la PWA instalada en Android: el HTML y los datos PVPC se sirven ahora siempre con estrategia `network-first` + revalidación `ETag` (`cache: "no-cache"`), junto a un endpoint ligero `/datos/version.json` y auto-recarga transparente tanto al cambiar de día como al publicarse los precios de mañana (~21:45 CET).**

Versión de producción de **Luz Extremadura**, disponible en `https://luzextremadura.es/`.

---

## ⚡ Novedades y Mejoras en la versión 1.3.3

### 1. Service Worker con `network-first` para HTML y `/datos/` (`public/sw.js`)
- **Sin HTML congelado en la primera visita (`luz-extremadura-v1.3.3`):** Retirada de `/` de `STATIC_ASSETS` y cambio de las navegaciones HTML (`mode === "navigate"` / `text/html`) y `/datos/` a **`network-first` con `{ cache: "no-cache" }`**, revalidando siempre el `ETag` contra GitHub Pages y reservando la caché únicamente como respaldo offline.
- **Control seguro de redirecciones y origen:** Exclusión de peticiones externas y manejo seguro de redirecciones (`Response.redirect`) para URLs sin barra final.
- **Comprobación de versión sin caché:** `/datos/version.json` se atiende siempre en modo *network-only* para detectar cualquier nuevo despliegue al instante.

### 2. Auto-actualización Transparente para Navegador y PWA en Android
- **Endpoint ligero `/datos/version.json` (`src/pages/datos/version.json.ts`):** Fichero estático de ~85 bytes generado en compilación con `generadoEl`, `fechaHoy` y `tieneManana` directamente desde `precios_luz_hoy.json`, detectando tanto el cambio de día como la aparición nocturna de los precios de mañana.
- **Detección y recarga automática (`src/layouts/BaseLayout.astro`):** Registro del Service Worker con `{ updateViaCache: "none" }` y comprobación automática de frescura al cargar, al volver la PWA a primer plano (`visibilitychange`), al restaurar desde `bfcache` (`pageshow`) y ante cambios de controlador (`controllerchange`), con recarga única protegida contra bucles mediante `sessionStorage`.
- **Limpieza en `src/pages/index.astro`:** Retirada de la comprobación redundante sin protección anti-bucle (`verificarFechaActual`), conservando el refresco en vivo de la hora actual (`actualizarHoraActual`).

---

## 📦 Verificación del Paquete

- **Artefacto:** `luz-extremadura-v1.3.3.zip`
- **Generado:** `2026-12-04`
- **Hash SHA-256:** `db2e2af45345faac432612bdd1bbb86d1d4e6db0c529834df4080bd74e597bf8`
