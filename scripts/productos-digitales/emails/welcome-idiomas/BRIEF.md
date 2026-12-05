# Encargo: adaptar la secuencia de bienvenida de AI Chef Pro a otro idioma

Carpeta de trabajo: `/Users/johnguerrero/chefpro-modernize/.work/welcome-idiomas/`

- Origen: `es/01.html` … `es/10.html` (HTML de cada correo) y `es/NN.json` (campo `subject` y `name`).
- Destino: `<lang>/01.html` … `<lang>/10.html` + `<lang>/meta.json`.

`meta.json` = lista de 10 objetos: `{"n": "01", "subject": "...", "name": "Welcome <LANG> - Day 0 - <tema corto>"}`.
Los días de la secuencia son, por orden: 0, 2, 6, 9, 12, 16, 21, 26, 31, 35.

## Qué es AI Chef Pro (hechos; no inventes nada más)

Plataforma de IA para profesionales de hostelería (cocineros, pasteleros, gerentes, dueños, caterings,
estudiantes de hostelería): más de 100 asistentes de IA especializados (cocina creativa, pastelería, escandallos y
food cost, mermas, alérgenos, marketing del restaurante, catering, cocinas del mundo…). Fundada por John Guerrero,
chef y consultor gastronómico. NO menciones número exacto de usuarios, ni
funciones que no aparezcan en el correo original. NUNCA menciones con qué tecnología o proveedor está construida
la plataforma.

## 🔴 Planes y precios (regla dura, manda sobre el correo original)

NO existe plan gratis, ni prueba gratis, ni «sin tarjeta», ni plan de 10 €. Los originales en español son anteriores
a ese cambio: si dicen «gratis», «prueba gratuita», «empieza gratis», «plan Miembro», «10 €» o «créditos gratis»
referido a la PLATAFORMA, elimínalo o reescríbelo sin prometer gratuidad. Único mensaje de precio permitido, y solo si
hace falta: EN «from €25/month» · FR «à partir de 25 €/mois» · DE «ab 25 €/Monat» · IT «da 25 € al mese» ·
PT «a partir de 25 €/mês» · NL «vanaf € 25 per maand». Las HERRAMIENTAS GRATUITAS de la web (calculadoras, etc.)
sí son gratis y se puede decir. No inventes cifras de créditos ni equivalencias.
Blog en inglés: `https://aichef.pro/en/blog` (NO `enblog.aichef.pro`).
Si se nombra a John Guerrero con enlace, el enlace es `https://johnguerrero.es`.

## Reglas de adaptación (no es traducción literal)

1. Idioma nativo, natural, tono cercano y profesional de colega de oficio. Ortografía perfecta. Nada de calcos del
   español. Tratamiento: EN neutral «you»; FR «vous»; IT «tu» cordial; DE «Sie»; PT (Portugal) «você»/formal neutro;
   NL «je» profesional.
2. Saludo ABIERTO, nunca «Hola, chef»: el público no son solo chefs. EN «Hi everyone,» · FR «Bonjour à tous,» ·
   IT «Ciao a tutti,» · DE «Hallo zusammen,» · PT «Olá a todos,» · NL «Hallo allemaal,». No uses variables de nombre.
3. Conserva la ESTRUCTURA HTML y los estilos tal cual (tablas, inline CSS, botones). Cambia solo textos, `lang`,
   `alt`, enlaces y preheader. No añadas imágenes ni scripts.
4. Ejemplos culinarios: adapta a la cultura del idioma cuando el original use un ejemplo muy español (p. ej. un
   pescado/plato típico equivalente), manteniendo las cifras coherentes entre sí (si recalculas, que cuadre).
   Moneda: € para FR/IT/DE/PT/NL; en EN usa cifras neutras con $ solo si el original depende de moneda, y que cuadren.
5. Enlaces. La app del idioma sustituye SIEMPRE a `https://app.aichef.pro/`:
   EN `https://enapp.aichef.pro/` · FR `https://frapp.aichef.pro/` · IT `https://itapp.aichef.pro/` ·
   DE `https://deapp.aichef.pro/` · PT `https://ptapp.aichef.pro/` · NL `https://nlapp.aichef.pro/`.
   Para el resto, usa SOLO páginas que existan en ese idioma. Equivalencias conocidas (verifícalas):
   - home: `https://aichef.pro/<lang>/`
   - herramientas gratuitas: EN `/en/free-tools-restaurants` · FR `/fr/outils-gratuits-restaurant` ·
     DE `/de/kostenlose-tools-restaurant` · IT `/it/strumenti-gratuiti-ristorante` ·
     PT `/pt/ferramentas-gratuitas-restaurante` · NL `/nl/gratis-tools-restaurant`
   - marketing: EN `/en/restaurant-marketing-ai` · FR `/fr/marketing-restaurant-ia` · DE `/de/restaurant-marketing-ki` ·
     IT `/it/marketing-ristorante-ia` · PT `/pt/marketing-restaurante-ia-pt` · NL `/nl/restaurant-marketing-ai-nl`
   - usos: EN `/en/use-cases` · FR `/fr/cas-d-usage` · DE `/de/anwendungsfaelle` (IT/PT/NL: búscalo en
     `/Users/johnguerrero/chefpro-modernize/src/App.tsx`, rutas `path="/<lang>/...`)
   - productos digitales (hub): EN `/en/digital-products` · FR `/fr/produits-numeriques` · IT `/it/prodotti-digitali` ·
     DE `/de/digitale-produkte` · PT `/pt/produtos-digitais` · NL `/nl/digitale-producten`
   - EN tiene productos propios: prompts `/en/digital-products/ai-prompts-for-restaurants`, plantillas de food cost
     `/en/digital-products/food-cost-templates`. Úsalos en EN como equivalentes del ebook de prompts y del pack de Excel.
   - En FR/IT/DE/PT/NL NO hay ebook de prompts ni Mega Pack propios: en esos dos correos (05 y 09) conserva la
     enseñanza y reorienta la llamada a la acción al hub de productos digitales del idioma o a la herramienta
     gratuita/asistente equivalente. No prometas un producto que no exista en ese idioma. Abre el hub con curl y, si
     su contenido no encaja, usa las herramientas gratuitas.
   - Enlaces al blog en español (`blog.aichef.pro/...`): en EN sustituye por `https://aichef.pro/en/blog` o
     por la página de usos; en los demás idiomas, por la página de usos o herramientas gratuitas del idioma.
   - Correo 10 (ecosistema): las otras marcas (chefbusiness.co, gastroseo.com, gastrolocal.pro, hosply.pro,
     timlup.pro) pueden mantenerse, diciendo con honestidad que esas webs están en español (timlup.pro también en
     inglés). Sé breve; el foco es AI Chef Pro.
6. VERIFICA cada URL final con `curl -s -o /dev/null -w "%{http_code}" -L --max-time 15 <url>`: tiene que dar 200.
   Si no da 200, no la uses. Hazlo en serie, sin paralelizar.
7. Enlace de baja: en TODOS los correos el href debe ser exactamente `{{{RESEND_UNSUBSCRIBE_URL}}}` (tres llaves),
   con texto de baja en el idioma. Si un correo original no trae pie de baja, añádelo copiando el pie de `es/03.html`.
8. Asuntos: equivalentes naturales, < 60 caracteres si es posible, sin clickbait. El emoji del asunto 01 se puede mantener.
9. No uses herramientas pesadas: ni builds, ni navegador, ni Playwright. Solo leer/escribir ficheros y curl.

## Entrega

Escribe los 10 HTML y `meta.json`. Responde SOLO con: lista de asuntos, lista de URLs usadas con su código HTTP, y
cualquier decisión de adaptación no obvia (máx. 15 líneas).

## Precios de productos digitales

No cites el precio de un producto salvo que lo verifiques en su propia página (curl y localiza la cifra). Si no puedes
verificarlo, no pongas cifra. Los precios del original (89 €, 9 €) son de productos en español y NO se trasladan.
No digas «cuenta gratuita» ni «free account».

## Testimonios y nombres de herramientas

- El testimonio del correo 04 (Ana, de Sevilla) se traduce pero NO se localiza: mismo nombre, ciudad y cifra.
- No uses los nombres propios en español de las herramientas (Mermas GenCal, Calcula Pax, InstaFlow AI Pro):
  descríbelas de forma genérica en el idioma.
