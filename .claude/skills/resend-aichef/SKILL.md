---
name: resend-aichef
description: Valores LOCALES de AI Chef Pro para operar Resend (broadcasts, segmentos, remitente, dónde vive la credencial). Complementa la skill agnóstica del grupo `resend-operaciones-grupo`. Usar SIEMPRE que haya que enviar o programar un mailing de aichef.pro, dar de alta contactos o comprobar deliverability.
---

# Resend — valores de AI Chef Pro (skill local)

La cuenta de Resend es **una para todo el grupo** (ver `~/.claude/skills/resend-operaciones-grupo`).
Aquí solo lo concreto de esta marca.

## Credencial (no pedirla a John: ya existe en local)

Orden de resolución que usa `scripts/productos-digitales/emails/resend-broadcast.py`:

1. `RESEND_API_KEY` en el entorno.
2. `~/.config/resend/claude-code-local.key` (si alguna sesión la creó).
3. **`~/michelin-leads/.env` → `RESEND_API_KEY`** (la key de AI Chef que usan las sesiones de
   prospección; acceso completo verificado el 2026-09-04: dominios, segmentos y broadcasts).

También valen `~/chefbusiness-prospecting/.env` (`MISELUP_RESEND_API_KEY`) y
`~/timlup-pro/web/.env.local` (`RESEND_API_KEY`): misma cuenta. **Nunca imprimir ni commitear.**

## HTTP: curl, no urllib

El `python3` de este Mac falla el handshake TLS (`CERTIFICATE_VERIFY_FAILED`). Toda llamada a
`api.resend.com` va por `curl` (el script ya lo hace así).

## Valores de la marca

| Parámetro | Valor |
|---|---|
| Segmento «AI Chef Pro ES» | `b2c581bd-81db-4ded-a174-2b339f7d3cc3` |
| Segmento «AI Chef Pro EN» | `d06ed053-4327-4bec-9e3b-25a9ee9f6704` |
| From (marketing) | `AI Chef Pro <hola@news.aichef.pro>` (dominio `news.aichef.pro` verificado) |
| From (segmento EN) | `AI Chef Pro <hello@news.aichef.pro>` → `resend-broadcast.py --from "…"` (el script usa `hola@` por defecto) |
| Reply-To | `info@aichef.pro` |
| Baja en el cuerpo | `{{{RESEND_UNSUBSCRIBE_URL}}}` (obligatorio en todo broadcast) |
| Estética | negro `#111111` + dorado `#FFD700`; nada de marrón/naranja (orden de John 2026-08-24) |
| Plantillas vivas | `scripts/productos-digitales/emails/*.html` |

## Programar un broadcast (API, sin panel)

```
python3 scripts/productos-digitales/emails/resend-broadcast.py \
  --html scripts/productos-digitales/emails/<fichero>.html \
  --subject "…" --name "…" \
  --scheduled-at 2026-09-04T08:00:00Z        # UTC; Madrid en verano = UTC+2
  [--test john@chefbusiness.co]              # prueba transaccional antes
  [--dry-run]
```

`POST /broadcasts` admite `segment_id`, `send: true` y `scheduled_at` (ISO 8601 o «in 1 hour»).
**Hueco a más de 30 días** (Resend no programa más allá): `--borrador` (mismas guardas) crea el broadcast en draft y una routine de un solo disparo lo programa a ≤ 30 días (molde: `trig_01KYPEeGdcVJbsnb8qCXbFrV`, prompt con «NUNCA send-broadcast sin scheduledAt»).
El script aborta si quedan tokens `__PAGINAS__`, si falta el bloque de baja, si algún enlace o
imagen `https://aichef.pro/…` no responde 200, o si la hora está en el pasado.

## Novedades del SaaS a ES + EN a la vez (no son correos de producto)

Precedentes: «2026-08-17 Modelos open source» y «2026-09-16 Integraciones de los agentes»
(`broadcast-integraciones-agentes-es.html` / `-en.html`). Un HTML por idioma, mismo `scheduled_at`,
EN con `--segment d06ed053-… --from "AI Chef Pro <hello@news.aichef.pro>"`, enlaces a la plataforma de
cada idioma (`app.aichef.pro` / `enapp.aichef.pro`; el guard del script no los comprueba, hacer `curl -L`).
No entran en la cola de 5 días de productos, pero tampoco se mandan el mismo día que uno de ellos.

## 🔴 Saludo: NUNCA «Hola, chef» (John, 2026-09-21)

La lista es transversal: dueños de negocio, managers, panaderos, pasteleros, chocolateros, bartenders y consultores,
no solo chefs. «Hola, chef» hace que la mitad pase de largo. En TODOS los correos y en TODOS los idiomas el saludo es
abierto: **«Hola, colegas:» · «Hola, amigos:» · «Hola, comunidad:»** (EN «Hi everyone,» · FR «Bonjour à tous,» ·
DE «Hallo zusammen,» · IT «Ciao a tutti,» · PT «Olá a todos,» · NL «Hallo allemaal,»). Los moldes de
`scripts/productos-digitales/emails/` ya lo llevan corregido; al copiar uno, comprobar el saludo. El cuerpo sigue el mismo
criterio: «profesionales», «chefs, pasteleros, panaderos, gestores…», nunca solo «chefs».

## Antes de cada envío

Revisar deliverability en resend.com/emails (bounces < 4 %, spam < 0,08 %) — memoria
`reference_resend` del proyecto de prospección.

## Cola de correos de producto (regla de John, 2026-09-05)

Por **cada producto actualizado de versión o creado** se programa un broadcast individual; la cola lleva **5 días entre
correos**. Procedimiento:

1. Hueco: `curl -s -H "Authorization: Bearer $KEY" https://api.resend.com/broadcasts` → el `scheduled_at` más tardío
   (o el último `sent_at`) **+ 5 días a las 08:00Z**. Nunca dos el mismo día. Ejemplo: Manual del Manager el 7-sep → Plan
   Bar-Restaurante 2.1 el 12-sep → siguiente el 17-sep…
2. HTML individual en `scripts/productos-digitales/emails/broadcast-<pid>-v<version>-es.html` (actualización: copiar
   `broadcast-kits-tareas-v2-es.html`; lanzamiento: `broadcast-manual-manager-lanzamiento-es.html`). Qué trae la versión
   sale del changelog del producto (`src/data/productos-changelog.ts`), en lenguaje de cliente; CTA a la landing con UTM
   `utm_source=email&utm_medium=broadcast&utm_content=<pid>-v<version>`; párrafo «¿Ya lo compraste?» con la página
   `-access`; bloque de baja `{{{RESEND_UNSUBSCRIBE_URL}}}`.
3. `resend-broadcast.py --html … --subject … --name "Actualización <producto> <versión> (ES)" --test john@chefbusiness.co`
   y, acto seguido, el mismo comando con `--scheduled-at <slot>`. El script bloquea si un enlace no responde 200.
4. Anotar el slot en el handoff de la sesión y en `CALENDARIO-V2-SEMANAL.md`.

## Cola del segmento EN (desde el 25-sep-2026)

Los lanzamientos de la Tienda internacional en inglés van al segmento «AI Chef Pro EN» con
`--segment d06ed053-4327-4bec-9e3b-25a9ee9f6704 --from "AI Chef Pro <hello@news.aichef.pro>"`. Ese segmento **no recibe**
los correos de producto ES, así que tiene **su propia cola**: hueco = último envío AL SEGMENTO EN + 5 días, nunca el mismo
día que un correo de producto ES, a las **14:00 UTC** (10:00 Nueva York, 15:00 Londres). Los broadcasts «Growth …» los
envía un agente independiente de John (Grokbot): no cuentan para la cola ni se tocan. Precedente: Food Cost Kit Pro,
`broadcast-food-cost-templates-lanzamiento-en.html`, 28-sep 14:00Z. Saludo «Hi everyone,»; pie «You’re receiving this email…
Unsubscribe». Las ráfagas de la IP del Mac contra Netlify daban «no vivo» en falso: desde el 25-sep `vivo()` reintenta
3 veces con 8 s de espera (un 404 es definitivo).

## Bienvenida por idioma (alta en Pickaxe → n8n → Resend) — desde el 05-dic-2026

Los 7 idiomas tienen el mismo circuito: el workspace de Pickaxe lanza su webhook «Sign Up», un workflow de n8n
(«AI Chef Pro - Pickaxe to Resend (XX)», uno por idioma) da de alta el contacto, lo asigna a su segmento **por email**
y envía el evento `aichef.signup.<lang>`, que arranca la automation «AI Chef Pro - Welcome XX» (10 correos, días
0, 2, 6, 9, 12, 16, 21, 26, 31, 35). Las URL de los webhooks NO se escriben en este repo (es público).

| Idioma | Segmento | Automation |
|---|---|---|
| ES | `b2c581bd-81db-4ded-a174-2b339f7d3cc3` | `019e1999-117f-7321-a3ed-1f320b8b6421` |
| EN | `d06ed053-4327-4bec-9e3b-25a9ee9f6704` | `01a245de-279c-747d-93da-28dafc2af226` |
| FR | `14428bf3-e3bf-47b7-a496-b4113a260a98` | `01a245dd-a06d-73cf-b548-d66b8cdf0803` |
| IT | `4a4ccf02-9238-4dcd-91e9-17e94e2e3d50` | `01a245de-aeb9-7119-b583-04e4e24425e0` |
| PT | `a0362ca3-7bb6-4b19-bbd2-d611bb11727a` | `01a245df-1361-7798-b0ba-4c424cfdffeb` |
| DE | `fadefd88-6a03-42ab-949b-3416a32043da` | `01a245e2-3a54-719b-ba4f-7cc7098b791d` |
| NL | `b5f7530d-3bc2-45b8-abe3-e6bd60ae9858` | `01a245e2-bd9e-763c-b64c-78a29e53a587` |

- Fuentes, encargo de redacción, encargo de auditoría y scripts: `scripts/productos-digitales/emails/welcome-idiomas/`
  (`subir.py <lang>` sube/actualiza y publica las plantillas, alias `aichef-welcome-<lang>-NN`; `automation.py <lang>`
  crea la automation). Remitente de los no españoles: `hello@news.aichef.pro`.
- **Idioma nuevo** = segmento en Resend + clon del workflow de n8n + webhook Sign Up en el workspace de Pickaxe +
  redactar con `BRIEF.md` (sonnet) + auditar con `AUDITORIA.md` (opus) + `subir.py` + `automation.py` + activar + alta
  de prueba con `delivered+…@resend.dev`.
- Gotchas cazados: (1) la API REST de automations pide `steps` + `connections` y claves en snake_case
  (`event_name`, `reply_to`), no el formato `next` del conector; (2) nombre de plantilla ≤ 50 caracteres; (3) la baja
  solo funciona con TRES llaves: con una o dos sale el literal (los correos ES estuvieron así hasta el 05-dic-2026);
  (4) en FR/IT/DE/PT/NL el hub de productos digitales aún no tiene ninguna edición en ese idioma: los correos lo
  dicen y llevan a las herramientas gratuitas — actualizar los correos 01, 05 y 09 cuando se publique alguna;
  (5) la API interna de n8n exige la cabecera `browser-id`; una llamada sin ella cierra la sesión.
