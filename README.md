# Luz Extremadura

[![Versión](https://img.shields.io/badge/versi%C3%B3n-1.3.3-047857?style=for-the-badge)](CHANGELOG.md)
[![Astro](https://img.shields.io/badge/Astro-7.4.2-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-green?style=for-the-badge)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub_Pages-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://luzextremadura.es/)

Aplicación web estática (SPA) para la consulta diaria y en tiempo real del **precio de la luz regulado en Extremadura (Tarifa PVPC 2.0TD)** en las provincias de Badajoz y Cáceres, con semáforo energético por horas, avance de mañana y calculadora de ahorro.

- **Sitio web en producción:** [https://luzextremadura.es](https://luzextremadura.es)
- **Repositorio:** [https://github.com/antoniohh/LuzExtremadura](https://github.com/antoniohh/LuzExtremadura)
- **Autor:** Antonio Horrillo ([antoniohorrillo.com](https://antoniohorrillo.com) · [info@antoniohorrillo.com](mailto:info@antoniohorrillo.com))

---

## 🎯 Características Principales

1. **Termómetro en Vivo (Hora Actual) y Curva Horaria 24h:**
   - Captura diaria de los precios horarios oficiales desde el archivo de **Red Eléctrica de España (REE / e·sios archive 70)**.
   - Compilación y publicación automática mediante GitHub Actions (`.github/workflows/deploy.yml`) a las **15:51 UTC** (16:51 CET) para compensar el retardo de colas y desplegar sobre las **21:45 CET** los precios de mañana recién emitidos por REE, con refresco de seguridad diario a las **00:24 UTC** (01:24 CET).
   - Semáforo energético de 3 colores con alto contraste: **Barata** (Verde), **Media** (Amarillo) y **Cara** (Rojo).
   - Tramos regulados oficiales (**Valle**, **Llano** y **Punta**) identificados hora a hora con precios en **€/kWh**.
2. **Precios para Mañana (Anticipación Diaria):**
   - Módulo interactivo disponible desde las 20:20 h de la tarde anterior para que los hogares y empresas puedan planificar sus consumos (lavadoras, termos, climatización o carga de vehículo).
3. **Calculadora Extremeña de Consumos Reales:**
   - Estimación en euros del coste por ciclo o por hora adaptado a la climatología y hogares de Badajoz y Cáceres:
     - **Aire Acondicionado:** Split Inverter (1,2 kW) en las olas de calor veraniegas.
     - **Termo Eléctrico (80L):** Ahorro crítico en poblaciones rurales y municipios sin gas natural canalizado.
     - **Lavadora Eco/60ºC:** Comparativa inmediata entre ponerla en hora punta vs. hora valle.
     - **Vehículo Eléctrico:** Coste para 100 km en carga nocturna doméstica vs. combustible tradicional.
4. **Dossier «Extremadura, potencia limpia»:**
   - Contexto editorial y técnico sobre la generación fotovoltaica, hidroeléctrica y nuclear en la región, su balance exportador (+400% respecto a la demanda) y el funcionamiento marginalista peninsular.
5. **SEO Técnico, Textos Legales (LSSI-CE) y Privacidad (RGPD / AEPD):**
   - Marcado estructurado Schema.org (`WebSite`, `WebPage`, `Dataset`, `FAQPage` y `BreadcrumbList`).
   - Activos vectoriales y Open Graph (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `logo.svg`, `og-image.png`, `robots.txt`, `sitemap.xml`, `site.webmanifest` y `CNAME`).
   - Cumplimiento estricto de normativa legal y privacidad con **Google Consent Mode v2** (bloqueo analítico previo por defecto para RGPD), banner y modal de configuración (`CookieBanner.astro`) y páginas de [Aviso Legal](/aviso-legal/) (`src/pages/aviso-legal.astro`), [Política de Privacidad](/privacidad/) (`src/pages/privacidad.astro`), [Política de Cookies](/cookies/) (`src/pages/cookies.astro`) y [Contacto y Soporte](/contacto/) (`src/pages/contacto.astro`) con Google Analytics 4 (`G-HEKMQY6G5E`).
6. **Ecosistema y Red de Proyectos Abiertos:**
   - Barra superior unificada (`NetworkBar.astro`) 100% responsiva con acceso directo y navegación táctil fluida entre herramientas hermanas: *Luz Extremadura*, *Gasolineras Extremadura*, *Embalses Extremadura* y *GlucoLuna*.
   - Módulo enlazado en pie de página con *anchor texts* semánticos optimizados para SEO y transmisión de autoridad (*link equity*).

---

## 🛠️ Comandos de Desarrollo y Scripts de Datos

```bash
# Instalar dependencias (requiere Node.js >= 22.0.0)
npm install

# Actualizar los precios de hoy y mañana desde la API de Red Eléctrica
npm run actualizar:hoy

# Iniciar servidor de desarrollo local
npm run dev

# Compilar para producción (actualiza precios de hoy + genera dist/)
npm run build

# Compilar rápidamente usando los JSON actuales en disco
npm run build:fast

# Previsualizar el sitio compilado localmente
npm run preview
```

---

## 📁 Estructura del Proyecto

```text
LuzExtremadura/
├── .github/
│   └── workflows/
│       ├── deploy.yml                             # Build diario a las 21:30 h y 06:00 h y deploy en Pages
│       └── release.yml                            # Empaquetado ZIP y publicación de release en tags v*
├── docs/
│   ├── guia-api-esios-ree.md                      # Documentación técnica de la API oficial de Red Eléctrica
│   └── sesion-desarrollo.md                       # Registro técnico del desarrollo y arquitectura
├── public/
│   ├── assets/
│   │   ├── apple-touch-icon.png
│   │   ├── favicon.svg
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   ├── logo.svg
│   │   └── og-image.png                           # Tarjeta social de 1200x630 px
│   ├── datos/
│   │   └── precios_luz_hoy.json                   # Precios del día y de mañana de REE (archive 70)
│   ├── .nojekyll
│   ├── CNAME                                      # Dominio personalizado: luzextremadura.es
│   ├── favicon.ico
│   ├── robots.txt
│   ├── site.webmanifest                           # PWA Webmanifest
│   ├── sitemap.xml
│   └── sw.js                                      # Service Worker PWA (instalación y caché offline)
├── release/
│   ├── RELEASE_NOTES_v1.0.0.md                    # Notas y detalles de la versión 1.0.0
│   ├── RELEASE_NOTES_v1.0.1.md                    # Notas y detalles de la versión 1.0.1
│   ├── RELEASE_NOTES_v1.0.2.md                    # Notas y detalles de la versión 1.0.2
│   ├── RELEASE_NOTES_v1.0.3.md                    # Notas y detalles de la versión 1.0.3
│   ├── luz-extremadura-v1.0.0.zip                 # Paquete precompilado de producción v1.0.0
│   ├── luz-extremadura-v1.0.0.zip.sha256          # Checksum SHA-256 v1.0.0
│   ├── luz-extremadura-v1.0.1.zip                 # Paquete precompilado de producción v1.0.1
│   ├── luz-extremadura-v1.0.1.zip.sha256          # Checksum SHA-256 v1.0.1
│   ├── luz-extremadura-v1.0.2.zip                 # Paquete precompilado de producción v1.0.2
│   ├── luz-extremadura-v1.0.2.zip.sha256          # Checksum SHA-256 v1.0.2
│   ├── luz-extremadura-v1.0.3.zip                 # Paquete precompilado de producción v1.0.3
│   └── luz-extremadura-v1.0.3.zip.sha256          # Checksum SHA-256 v1.0.3
├── scripts/
│   └── actualizar_precios_luz.mjs                 # Extracción y cálculo horario del PVPC desde e·sios
├── src/
│   ├── components/
│   │   ├── CookieBanner.astro                     # Aviso y configuración de cookies (Consent Mode v2)
│   │   ├── Footer.astro
│   │   └── Header.astro                           # Cabecera sticky con menú móvil y badge 'PVPC REE'
│   ├── data/
│   │   └── faqs.ts                                # Preguntas frecuentes con Schema.org
│   ├── layouts/
│   │   └── BaseLayout.astro                       # SEO, Open Graph, Consent Mode v2 y JSON-LD Schema.org
│   ├── lib/
│   │   └── site.ts                                # Constantes canónicas y dominio
│   ├── pages/
│   │   ├── datos/
│   │   │   └── version.json.ts                    # Endpoint estático ligero con generadoEl para auto-refresco PWA
│   │   ├── aviso-legal.astro                      # Página de Aviso Legal y Condiciones (/aviso-legal/)
│   │   ├── contacto.astro                         # Página de Contacto y Soporte (/contacto/)
│   │   ├── cookies.astro                          # Página de Política de Cookies (/cookies/)
│   │   ├── index.astro                            # SPA principal
│   │   └── privacidad.astro                       # Página de Política de Privacidad RGPD (/privacidad/)
│   └── styles/
│       ├── base.css
│       └── global.css
├── .gitignore
├── .nvmrc                                         # Versión LTS fijada de Node.js (22.23.4)
├── AGENTS.md
├── CHANGELOG.md
├── LICENSE
├── README.md
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 🌐 Despliegue en GitHub Pages (`luzextremadura.es`)

El repositorio está configurado para desplegarse automáticamente bajo el dominio propio `https://luzextremadura.es/`:

1. Sube los cambios a la rama `main`.
2. En GitHub, entra en **Settings → Pages** y en **Build and deployment** selecciona **GitHub Actions**.
3. Configura los registros DNS de `luzextremadura.es` (`A`/`AAAA` en la raíz `@` apuntando a las IPs de GitHub Pages y `CNAME` para `www` apuntando a `antoniohh.github.io`).
4. El workflow `.github/workflows/deploy.yml` se ejecuta automáticamente en cada `push` a `main` y todos los días a las **15:51 UTC (16:51 CET)** para compensar el retardo de colas y publicar sobre las **21:45 CET** los precios de mañana recién emitidos por REE, más una ejecución de respaldo a las **00:24 UTC (01:24 CET)**, publicando `dist/` con el archivo `CNAME` incluido.

Si necesitas cambiar el dominio en el futuro, actualiza `src/lib/site.ts`, `astro.config.mjs`, `public/CNAME`, `public/robots.txt` y `public/sitemap.xml`.

---

## 📦 Control de Versiones

Versión actual: **1.3.3** · [Historial completo en CHANGELOG.md](CHANGELOG.md)

| Versión | Fecha | Cambios principales |
|---|---|---|---|
| **1.3.3** | 2026-12-04 | Estrategia `network-first` + `{ cache: "no-cache" }` para HTML y `/datos/` en `public/sw.js` (`luz-extremadura-v1.3.3`), endpoint ligero `/datos/version.json` y auto-recarga transparente en navegador y PWA Android al detectar nuevo día o publicación de precios de mañana (`visibilitychange`, `pageshow` y `controllerchange`) |
| **1.3.2** | 2026-11-18 | Actualización del dominio rotulado en la tarjeta social Open Graph (`public/assets/og-image.png`, `1200×630 px`) a `luzextremadura.es` y puesta al día de documentación y paquete de release |
| **1.3.1** | 2026-11-17 | Actualización del dominio oficial y denominación de *Gasolineras Extremadura* (`https://gasolinerasextremadura.es/`) en la barra de navegación de red (`NetworkBar.astro`), pie de página (`Footer.astro`) y Aviso Legal |
| **1.3.0** | 2026-11-16 | Migración al dominio propio `https://luzextremadura.es`, creación del bloque legal y de contacto completo (`/aviso-legal/`, `/privacidad/`, `/cookies/`, `/contacto/` con correo `info@antoniohorrillo.com`), actualización de sitemap y Service Worker `v2` |
| **1.2.1** | 2026-11-13 | Renovación integral de recursos gráficos, isotipo vectorial SVG (`Logo.astro`, `favicon.svg`, `logo.svg`), familia de iconos PWA/móvil de alta resolución (`icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon.ico`) y nueva tarjeta social Open Graph (`og-image.png`) estilo observatorio de datos |
| **1.2.0** | 2026-11-12 | Barra de navegación de red responsive (`NetworkBar.astro`) y módulo de enlazado SEO entre proyectos en el pie de página (`Footer.astro`) |
| 1.1.4 | 2026-11-08 | Desacoplamiento de fechas fijas en `<title>` y `<meta description>`, prevención de desfase en SERPs de Google, tarjetas Open Graph perennes y automatización de `<lastmod>` en el sitemap |
| 1.1.3 | 2026-11-06 | Retraso de una hora en el cron de GitHub Actions a las 15:51 UTC (16:51 CET) para la publicación de la previsión horaria del día siguiente |
| 1.1.2 | 2026-11-05 | Recalibración del cron de GitHub Actions a las 14:51 UTC (15:51 CET) para compensar el retardo de colas y desplegar la previsión horaria a las 20:45 CET |
| 1.1.1 | 2026-11-05 | Optimización y limpieza de la imagen Open Graph (`og-image.png`), retirando bordes negros laterales y ajustándola limpiamente a 1200×630px |
| 1.1.0 | 2026-11-03 | Banner de instalación nativa PWA en Chrome móvil, arquitectura Google Consent Mode v2 delimitada por región y actualización de cookies |
| 1.0.3 | 2026-11-03 | Soporte PWA en Google Chrome (Service Worker y manifest), dinamización en tiempo real del tramo «AHORA», eliminación total del scroll horizontal en móvil y cron a las 21:30 CET |
| 1.0.2 | 2026-11-02 | Consolidación del directorio `release/` (v1.0.0, v1.0.1 y v1.0.2), workflow automático de releases `.github/workflows/release.yml`, licencia formal MIT, `.nvmrc` y `AGENTS.md` |
| 1.0.1 | 2026-11-02 | Navegación global multiruta (`/#`), menú móvil desplegable, unificación tipográfica responsiva de encabezados `<h2>` y protección de badge `PVPC REE` en móvil |
| 1.0.0 | 2026-11-02 | Lanzamiento inicial en `luz.antoniohorrillo.com`: precios diarios y de mañana desde Red Eléctrica (e·sios archive 70), semáforo 24h, tramos valle/llano/punta, calculadora de consumo extremeño, dossier solar y Consent Mode v2 |

El workflow `.github/workflows/release.yml` compila el sitio y adjunta automáticamente `luz-extremadura-v1.3.3.zip` al publicar una etiqueta `v*` en GitHub. Además, los paquetes precompilados locales se encuentran disponibles en la carpeta `release/`.

---

## 📄 Licencia y Autoría

Desarrollado por **[Antonio Horrillo](https://antoniohorrillo.com)** ([github.com/antoniohh](https://github.com/antoniohh)).

Este proyecto se distribuye bajo la Licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles. Los datos de precios de la electricidad proceden del catálogo oficial de datos abiertos de Red Eléctrica de España (REE / e·sios).
