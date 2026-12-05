# Handoff — 05-dic-2026 · Altas y bienvenida por idioma (sesión Claude Code, Mac)

## Qué se hizo

Hasta hoy solo el español tenía el circuito «alta en la app → segmento de Resend → secuencia de bienvenida».
Desde hoy lo tienen los **siete idiomas** (ES, EN, FR, IT, DE, PT, NL).

- **n8n**: 6 workflows nuevos «AI Chef Pro - Pickaxe to Resend (XX)», clonados del español real y activos. Cada uno da
  de alta el contacto, lo asigna a su segmento por email y lanza el evento `aichef.signup.<lang>`.
- **Pickaxe**: webhook «Sign Up» configurado y verificado en los 6 workspaces de idioma.
- **Resend**: 60 plantillas nuevas (10 por idioma, alias `aichef-welcome-<lang>-NN`) y 6 automations
  «AI Chef Pro - Welcome XX» **activas**, con el calendario del español (días 0, 2, 6, 9, 12, 16, 21, 26, 31, 35).
- **Contenido**: adaptación (no traducción literal) con un subagente `sonnet` por idioma y auditoría adversarial
  `opus` por idioma (26-52 correcciones cada una). Sin cuenta gratuita, sin prueba gratis, sin plan de 10 €.
- **Pruebas**: alta simulada por idioma con la dirección de pruebas de Resend; primer correo entregado en los seis.
  Contactos de prueba borrados.

## Arreglos en lo que ya existía

- **Correos ES**: el enlace «Darme de baja» salía roto en 9 de 10 (una o dos llaves en vez de tres). Corregido y
  republicado. Eliminado «tu cuenta gratuita» del correo 9. Correo 7: «50 minutos» → «40 minutos largos» (en todos
  los idiomas), porque no cuadraba con sus propias cifras.
- **Workflow ES de n8n**: asigna el segmento por email y no se corta si el contacto ya existía.
- **n8n actualizado** de 2.19.5 a **3.4.4** desde el Administrador de Docker de Hostinger (salto de versión mayor).
  Verificado después: 7 workflows activos, credencial intacta, alta completa de prueba correcta.

## Decisiones

- **Correo 10 de FR/IT/DE/PT/NL**: enlaza las versiones en inglés de ChefBusiness, GastroSEO y Timlup; Hosply, en español.
- **Resend Forge: aparcado** (John). Irreversible, solo región EE. UU., sin fecha de retirada de lo actual.
- «Más de 100 asistentes» en los correos (cada workspace tiene 116). La web sigue diciendo «75+» / «55+».
- Nombres de herramientas descritos en genérico; el testimonio de Ana (Sevilla) se traduce pero no se localiza.

## Pendiente

1. ~~`gastrolocal.pro`~~ HECHO: el dominio ya no resuelve. El correo 10 en español presenta Clautia en su lugar, y en la
   web se cambió el pie (Astro y React), la ficha del grupo y 71 artículos del blog (68 banners retirados, 57
   menciones pasadas a Clautia). En los 68 huecos va ahora el banner de Clautia
   (`astro-site/public/blog-assets/2026/12/clautia-aichefpro.jpg`, enlace a `clautia.com/es`); la imagen antigua se borró.
   El banner lleva «CLAUTIA» en texto, no el logotipo oficial: recomponer si John pasa el logo.
2. FR/IT/DE/PT/NL: el hub de productos digitales aún no tiene ninguna edición en esos idiomas. Cuando se publique
   alguna, actualizar los correos 01, 05 y 09 de ese idioma.
3. Unificar en la web la cifra de asistentes («75+» / «55+» frente a los 116 reales).
4. La API key de Resend sigue en texto plano en una nota de memoria: sacarla y rotarla.
5. Mirar en unos días las primeras altas reales de cada idioma en Resend (automation → Runs).

## GastroLocal → Clautia en el resto del grupo (misma sesión)

Sustituido y verificado en producción también en chefbusiness.co, gastroseo.com, hosply.pro, stratoai.pro,
elcanaveral.info y en la plantilla de descripciones de `opus-video-scout` (commits firmados en cada repo).

- Retirados después por orden de John: el caso de GastroLocal del portfolio de gastroseo.com (ficha ES y EN, capturas
  y 301 a `/portfolio/`) y su ficha de proveedor en Hosply, junto con la categoría «Marketing gastronómico», que
  quedaba vacía (301 a `/categoria`; el pie enlaza «Limpieza e higiene» en su lugar).
- Trampa: en `gastroseo-astro`, cada texto del pie necesita su traducción EN en `src/i18n/chrome.ts` y en
  `src/pages/en/about.astro`; si falta, el build falla.

## Dónde está todo

- Fuentes, encargos (`BRIEF.md`, `AUDITORIA.md`) y scripts: `scripts/productos-digitales/emails/welcome-idiomas/`.
- IDs de segmentos y automations + receta para un idioma nuevo + gotchas: skill local `resend-aichef`.
