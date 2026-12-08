# HANDOFF-DEV · Clautia sponsor · aichef.pro (web pública Astro)

Preparado por Holding DesignSEO el 8-dic-2026. Diseño aprobado por John para PRs en borrador. **No fusionar sin el OK literal de John.**

## Repo
- **Repo:** `chefbusiness/chefpro-modernize` · **rama base:** `main` (último commit visto: `a6646a2`)
- Despliegue: Netlify, autodeploy desde la rama base.
- Trabajar en una rama nueva `feat/clautia-sponsor` y abrir un **PR en borrador**.

## Alcance
- **Solo las páginas de contenido públicas:** los posts del blog `src/pages/{,en,de,fr,it,nl,pt}/blog/[slug].astro` → `src/layouts/BlogPost.astro` (es 346, en 100, de 47, más fr, it, nl y pt).
- **Excluido (nunca):** `app.aichef.pro` (Pickaxe), `precios`, `pago-cripto`, `*-access`, `*-library`, `kit-*`, `plan-negocio-*`, las landings de producto `guia-*`, `mentoria-online`, `formacion-presencial`, contacto, legales y home.
- Textos para chefs y cocinas profesionales.
- Locales (`astro-site/astro.config.mjs` i18n; `src/i18n/config.ts`, `translations.ts`): **es, en, fr, de, it, pt, nl**.

## Cambios
### Archivos que se añaden (están junto a este documento, en `files/`)

| Ruta en el repo | Qué es |
|---|---|
| `astro-site/src/components/sponsors/ClautiaSponsor.astro` | Componente único (variantes `megabanner`, `banner`, `tarjeta`, `topbar`). Sin JS en cliente. Importa su CSS. |
| `astro-site/src/components/sponsors/clautia-sponsor.css` | Estilos (~10 KB). Todo bajo `.clautia-sponsor` / `.cs-*`, no toca estilos del sitio. |
| `astro-site/src/components/sponsors/copy.json` | Textos de este sitio para cada locale + código y fecha de la oferta. |
| `astro-site/src/components/sponsors/ClautiaSponsorTracking.astro` | Handler GA4 inline (una vez en el layout). |
| `astro-site/public/images/sponsors/clautia/*.svg` | Logos del kit de prensa de clautia.com/prensa, sin modificar (`SHA256SUMS.txt` para comprobarlo). |

Copiar `files/` tal cual sobre la raíz del proyecto `astro-site/`. No hace falta ninguna dependencia nueva.

1. `astro-site/src/layouts/BlogPost.astro`: **justo después** del div del slot `.blog-prose …` (~líneas 396–398) y **antes** del bloque HowTo/FAQ y de `<BlogCTA>`:
   `<ClautiaSponsor variant="banner" content={post.id} locale={lang} />` (`const lang = post.data.lang`, línea 60).
2. Import: `import ClautiaSponsor from '../components/sponsors/ClautiaSponsor.astro';`
3. `<ClautiaSponsorTracking />` en `src/layouts/BaseLayout.astro`, junto a `GoogleTag.astro` (~línea 227).

### Enlaces, UTM y atributos
El componente construye el enlace; no hay que escribirlo a mano:

`https://clautia.com/<locale-clautia>?utm_source=aichef.pro&utm_medium=<megabanner|banner|tarjeta|topbar>&utm_campaign=holding_sponsor&utm_content=<content>`

- `utm_content` = la prop `content`: **el slug de la página** en los banners de contenido (`post.slug`, `entry.id`…), y el nombre de la ubicación en las demás (`aliados`, `topbar`).
- Siempre `target="_blank" rel="sponsored noopener"` y un texto oculto «(se abre en una pestaña nueva)» traducido.
- `<locale-clautia>`: clautia.com solo tiene `es`, `en`, `ca`, `eu`, `gl`. El resto de locales va a `/en`. Está en `copy.json → clautiaLocale`.
- EARLYBIRD30 y «−30 %» se escriben igual en todos los idiomas.

### GA4
- **Sí hay GA4:** `G-7SWN171DEX`, en vivo, desde `src/components/GoogleTag.astro` en `BaseLayout.astro:227`. Según su comentario, `app.aichef.pro` también lleva el tag, pero aquí no se toca la app.
- Añadir **una sola vez** `<ClautiaSponsorTracking />` (en `src/components/sponsors/`) en el layout base, antes de `</body>`.
- Envía `clautia_sponsor_click` con `{page, location, variant}`, **solo si `window.gtag` existe**. Así respeta el Consent Mode y la falta de GA4 sin errores. Es un script inline mínimo, sin terceros.
- **Dev: confirme en la build de preview que GA4 carga en este repo** (en DebugView o en la pestaña Red, con `collect?…en=clautia_sponsor_click`). Si no carga, no añada nada más: el handler no hace nada sin `gtag`.

### Caducidad de la oferta (8-feb-2027)
- El bloque de la oferta (−30 % · EARLYBIRD30 · condiciones) **se oculta solo** cuando la fecha de la build es posterior al `2027-02-08 23:59 (hora de Madrid, UTC+1)` (`copy.json → offer.until`). El resto del banner sigue igual.
- El sitio es estático, así que **hay que hacer un rebuild/redeploy el 9-feb-2027** para que desaparezca. Programe un build hook de Netlify ese día o lancen un "Clear cache and deploy" manual.
- Las condiciones se comprobaron el 8-dic-2026 en clautia.com/es/pricing y /pricing: −30 % los 3 primeros meses en planes mensuales, primera suscripción de cada espacio, contratada hasta el 8-feb-2027. No se publica ningún precio.

## Textos por locale
- **es, en, de, fr, it, pt, nl**. Todos nuevos (Opus 5.5 high).

Todos los textos están en `copy.json`. Están adaptados con Opus 5.5 (high), no traducidos palabra por palabra. Trato de «ustedes» o neutro, sin «tú». No mencionan precios ni «beta». **No cambien EARLYBIRD30 ni «−30 %».**

#### `es` → enlace `https://clautia.com/es`

| Campo | Texto |
|---|---|
| Etiqueta | Patrocinado |
| Antetítulo | Clautia · Para chefs y cocinas |
| Megabanner · titular | Clautia, el gestor agéntico de redes sociales para su cocina |
| Megabanner · texto | El menú degustación, los eventos, el trabajo del equipo: un agente de IA los redacta y programa en 10 redes, para ayudar a llevar tráfico y clientes. |
| Megabanner · CTA | Descubrir Clautia |
| Banner en contenido · titular | Del pase a sus redes, con un agente de IA |
| Banner en contenido · texto | Clautia redacta, programa y publica el plato del día en 10 redes; el agente confirma antes de publicar al momento. |
| Banner en contenido · CTA | Conocer Clautia |
| Chips | 10 redes sociales · Marcas ilimitadas · Calendario por marca · LinkedIn: perfil o Página |
| Oferta · etiqueta | Oferta de lanzamiento |
| Oferta · cifra | −30 % |
| Oferta · línea | los 3 primeros meses en los planes mensuales |
| Oferta · línea con código | los 3 primeros meses en planes mensuales con el código EARLYBIRD30 |
| Oferta · letra pequeña | Para la primera suscripción de cada espacio, contratada hasta el 8 de febrero de 2027. |
| Alt del logo | Logotipo de Clautia, gestor agéntico de redes sociales |
| Pestaña nueva (oculto) | (se abre en una pestaña nueva) |

#### `en` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Sponsored |
| Antetítulo | Clautia · For chefs and kitchens |
| Megabanner · titular | Clautia, the agentic social media manager for your kitchen |
| Megabanner · texto | Tasting menus, events, your kitchen team at work: an AI agent drafts and schedules them on 10 networks, to help bring traffic and guests in. |
| Megabanner · CTA | See Clautia |
| Banner en contenido · titular | From the pass to your social media, with an AI agent |
| Banner en contenido · texto | Clautia drafts, schedules and posts today's special to 10 networks; the agent checks with you before publishing right away. |
| Banner en contenido · CTA | Discover Clautia |
| Chips | 10 social networks · Unlimited brands · One calendar per brand · LinkedIn: profile or Page |
| Oferta · etiqueta | Launch offer |
| Oferta · cifra | −30 % |
| Oferta · línea | off the first 3 months on monthly plans |
| Oferta · línea con código | off the first 3 months on monthly plans with code EARLYBIRD30 |
| Oferta · letra pequeña | For each workspace's first subscription, purchased until February 8, 2027. |
| Alt del logo | Clautia logo, the agentic social media manager |
| Pestaña nueva (oculto) | (opens in a new tab) |

#### `de` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Gesponsert |
| Antetítulo | Clautia · Für Profiküchen |
| Megabanner · titular | Clautia, der agentische Social-Media-Manager für Ihre Küche |
| Megabanner · texto | Degustationsmenü, Events, Ihr Küchenteam in Aktion: Ein KI-Agent verfasst und plant Posts in 10 Netzwerken und hilft, Traffic und Gäste zu gewinnen. |
| Megabanner · CTA | Clautia ansehen |
| Banner en contenido · titular | Vom Pass in Ihre Netzwerke – mit einem KI-Agenten |
| Banner en contenido · texto | Clautia schreibt, plant und postet Ihr Tagesgericht in 10 Netzwerken; vor dem Sofort-Posten fragt der Agent bei Ihnen nach. |
| Banner en contenido · CTA | Clautia entdecken |
| Chips | 10 soziale Netzwerke · Unbegrenzt viele Marken · Ein Kalender pro Marke · LinkedIn: Profil oder Seite |
| Oferta · etiqueta | Einführungsangebot |
| Oferta · cifra | −30 % |
| Oferta · línea | in den ersten 3 Monaten bei monatlichen Tarifen |
| Oferta · línea con código | in den ersten 3 Monaten bei monatlichen Tarifen mit dem Code EARLYBIRD30 |
| Oferta · letra pequeña | Für das erste Abonnement je Workspace, abgeschlossen bis zum 8. Februar 2027. |
| Alt del logo | Clautia-Logo, der agentische Social-Media-Manager |
| Pestaña nueva (oculto) | (öffnet in einem neuen Tab) |

#### `fr` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Sponsorisé |
| Antetítulo | Clautia · Pour chefs et brigades |
| Megabanner · titular | Clautia, le gestionnaire agentique de vos réseaux sociaux |
| Megabanner · texto | Menu dégustation, événements, brigade à l’œuvre : un agent d’IA les rédige et les programme sur 10 réseaux, pour aider à attirer trafic et clients. |
| Megabanner · CTA | Voir Clautia |
| Banner en contenido · titular | Du passe à vos réseaux, avec un agent d’IA |
| Banner en contenido · texto | Clautia rédige, programme et publie le plat du jour sur 10 réseaux ; l’agent vous consulte avant de publier sur-le-champ. |
| Banner en contenido · CTA | Découvrir Clautia |
| Chips | 10 réseaux sociaux · Marques illimitées · Un calendrier par marque · LinkedIn : profil ou Page |
| Oferta · etiqueta | Offre de lancement |
| Oferta · cifra | −30 % |
| Oferta · línea | les 3 premiers mois sur les forfaits mensuels |
| Oferta · línea con código | les 3 premiers mois sur les forfaits mensuels avec le code EARLYBIRD30 |
| Oferta · letra pequeña | Pour le premier abonnement de chaque espace, souscrit jusqu’au 8 février 2027. |
| Alt del logo | Logo de Clautia, le gestionnaire agentique de réseaux sociaux |
| Pestaña nueva (oculto) | (s’ouvre dans un nouvel onglet) |

#### `it` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Sponsorizzato |
| Antetítulo | Clautia · Per chef e brigate |
| Megabanner · titular | Clautia, il social media manager agentico della sua cucina |
| Megabanner · texto | Menù degustazione, eventi, la brigata al lavoro: un agente di IA li scrive e li programma su 10 social, per aiutare a portare traffico e clienti. |
| Megabanner · CTA | Scopra Clautia |
| Banner en contenido · titular | Dal pass ai social, con un agente di IA |
| Banner en contenido · texto | Clautia scrive, programma e pubblica il piatto del giorno su 10 social; l’agente chiede conferma prima di pubblicare subito. |
| Banner en contenido · CTA | Visiti Clautia |
| Chips | 10 social network · Brand illimitati · Un calendario per brand · LinkedIn: profilo o Pagina |
| Oferta · etiqueta | Offerta di lancio |
| Oferta · cifra | −30 % |
| Oferta · línea | i primi 3 mesi sui piani mensili |
| Oferta · línea con código | i primi 3 mesi sui piani mensili con il codice EARLYBIRD30 |
| Oferta · letra pequeña | Per il primo abbonamento di ogni spazio, sottoscritto fino all’8 febbraio 2027. |
| Alt del logo | Logo di Clautia, il social media manager agentico |
| Pestaña nueva (oculto) | (si apre in una nuova scheda) |

#### `pt` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Patrocinado |
| Antetítulo | Clautia · Para chefs e cozinhas |
| Megabanner · titular | Clautia, o gestor agêntico de redes sociais da sua cozinha |
| Megabanner · texto | Menu de degustação, eventos, a equipa de cozinha em ação: um agente de IA redige-os e agenda-os em 10 redes, para ajudar a atrair tráfego e clientes. |
| Megabanner · CTA | Descobrir Clautia |
| Banner en contenido · titular | Do passe às redes sociais, com um agente de IA |
| Banner en contenido · texto | Clautia redige, agenda e publica o prato do dia em 10 redes; o agente confirma consigo antes de publicar de imediato. |
| Banner en contenido · CTA | Conhecer Clautia |
| Chips | 10 redes sociais · Marcas ilimitadas · Calendário por marca · LinkedIn: perfil ou Página |
| Oferta · etiqueta | Oferta de lançamento |
| Oferta · cifra | −30 % |
| Oferta · línea | nos 3 primeiros meses nos planos mensais |
| Oferta · línea con código | nos 3 primeiros meses nos planos mensais com o código EARLYBIRD30 |
| Oferta · letra pequeña | Para a primeira subscrição de cada espaço, contratada até 8 de fevereiro de 2027. |
| Alt del logo | Logótipo Clautia, gestor agêntico de redes sociais |
| Pestaña nueva (oculto) | (abre num novo separador) |

#### `nl` → enlace `https://clautia.com/en`

| Campo | Texto |
|---|---|
| Etiqueta | Gesponsord |
| Antetítulo | Clautia · Voor chefs en keukens |
| Megabanner · titular | Clautia, de agentische socialmediamanager voor uw keuken |
| Megabanner · texto | Proefmenu, evenementen, uw keukenteam aan het werk: een AI-agent schrijft en plant de posts op 10 netwerken en helpt verkeer en klanten te trekken. |
| Megabanner · CTA | Bekijk Clautia |
| Banner en contenido · titular | Van de pass naar uw socials, met een AI-agent |
| Banner en contenido · texto | Clautia schrijft, plant en publiceert de dagschotel op 10 netwerken; de agent vraagt eerst uw akkoord bij direct publiceren. |
| Banner en contenido · CTA | Ontdek Clautia |
| Chips | 10 sociale netwerken · Onbeperkt merken · Eén kalender per merk · LinkedIn: profiel of Pagina |
| Oferta · etiqueta | Introductieaanbod |
| Oferta · cifra | −30 % |
| Oferta · línea | de eerste 3 maanden op maandabonnementen |
| Oferta · línea con código | de eerste 3 maanden op maandabonnementen met de code EARLYBIRD30 |
| Oferta · letra pequeña | Voor het eerste abonnement van elke workspace, afgesloten tot en met 8 februari 2027. |
| Alt del logo | Logo van Clautia, de agentische socialmediamanager |
| Pestaña nueva (oculto) | (opent in een nieuw tabblad) |

### Definición de terminado
1. `npm run build` (o el script de build del repo) en verde, sin avisos nuevos.
2. **PR en borrador** contra `main`, con el título `feat(sponsor): Clautia banner (aichef.pro)`. **No se fusiona.**
3. Enlace a la preview de Netlify en el PR.
4. Capturas de escritorio (1440 px) y móvil (390 px) de:
   - una página de contenido con el banner (un post ES `/blog/<slug>/` y uno DE `/de/blog/<slug>/`);
   - una página excluida (`/precios/` y una landing `guia-*`) donde se vea que **no hay banner**.
5. Sin desplazamiento de layout (CLS ≈ 0; las imágenes llevan width y height) y **sin scroll horizontal a 390 px**.
6. En el PR, una lista de las URLs de preview que comprobaron y de cada locale probado, con el `href` final de un enlace por locale.
7. **Fusionar necesita el OK literal de John.** Ningún bot ni ninguna persona puede aprobarlo en su nombre.

## Notas y bloqueos
- La config de Netlify está en `chefpro-modernize/netlify.toml` (publica `astro-site/dist`).
- Con 346 posts ES, comprueben el tiempo de build. El componente es estático y no añade imágenes nuevas por post.
- Enlaces Clautia: es → `/es`, en → `/en`, de, fr, it, pt y nl → `/en`.
