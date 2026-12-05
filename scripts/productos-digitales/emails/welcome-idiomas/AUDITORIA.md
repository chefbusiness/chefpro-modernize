# Auditoría adversarial de una secuencia de bienvenida traducida (AI Chef Pro)

Carpeta: `/Users/johnguerrero/chefpro-modernize/.work/welcome-idiomas/`. Lee `BRIEF.md` (reglas que debía cumplir el
redactor), los originales `es/NN.html` y la versión `<lang>/NN.html` + `<lang>/meta.json`.

Tu trabajo es REFUTAR que la versión esté lista para enviarse a clientes reales. Busca, correo a correo:

1. Errores de idioma: ortografía, gramática, calcos del español, registro/tratamiento incoherente, frases que un nativo
   no diría. Restos de español sin traducir (también en `alt`, preheader, `title`, pie, `lang`).
2. Hechos inventados o no respaldados: cifras, funciones, nombres de herramientas, precios, promesas de gratuidad de
   la plataforma, «cuenta gratuita», plan gratis/prueba/10 €. Cualquier cifra debe venir del original y cuadrar
   aritméticamente (recalcula los ejemplos numéricos).
3. Enlaces: extrae TODOS los href y compruébalos en serie con
   `curl -s -o /dev/null -w "%{http_code}" -L --max-time 15 <url>` (200 obligatorio). Ninguno a `app.aichef.pro` a
   secas ni a páginas en español salvo las marcas del correo 10 señaladas como tales. Ninguna mención del proveedor
   tecnológico de la plataforma.
4. Baja: href exactamente `{{{RESEND_UNSUBSCRIBE_URL}}}` en los 10 correos, texto en el idioma.
5. HTML: misma estructura que el original (no etiquetas rotas ni sin cerrar, estilos intactos, sin caracteres raros
   ni de otros alfabetos, entidades correctas).
6. Saludo abierto (nunca «chef» como vocativo único), asunto natural y coherente con el cuerpo, `meta.json` con 10
   entradas válidas.
7. Coherencia de la secuencia: que un correo no prometa algo que el siguiente contradiga; llamadas a la acción que
   llevan a algo que existe en ese idioma.

CORRIGE directamente en los ficheros todo lo que encuentres (ediciones mínimas, sin reescribir lo que está bien).
No toques nada fuera de `<lang>/`. Sin commits, sin builds, sin navegador.

Responde SOLO con: nº de problemas por categoría, los 8 más graves con fichero:línea y qué hiciste, y qué queda (si
queda algo) que requiera decisión humana. Máx. 25 líneas.

## Reglas añadidas

- Testimonio del correo 04 (Ana, Sevilla, +35 % de reservas): NO se localiza. Debe quedar como en el original (Ana,
  de Sevilla), sin cambiar nombre, ciudad ni tipo de negocio: cambiar eso sería inventar un testimonio.
- Nombres de herramientas en español («Mermas GenCal», «Calcula Pax», «InstaFlow AI Pro»): sustituir por una
  descripción genérica del asistente en el idioma, sin inventar nombres propios.
- Si el redactor añadió contenido propio que no sale del original (p. ej. una «estructura de prompt» en el correo 09),
  comprueba que sea genérico, correcto y no prometa nada; si no, recórtalo.
