# Handoff 10-dic-2026 — Incidente de claves de API de Pickaxe (sesión Claude Code, Mac)

## Qué pasó

Pickaxe avisó de un incidente de seguridad y revocó las 3 claves de API del workspace «AI Chef Pro - Español - V 2.1»
(claudecode, WingmanKey y Weekly Summary). Se revisó dónde se usaban para que no se cayera nada.

## Resultado

- **aichef.pro no depende de esas claves**: el repo no llama a la API de Pickaxe y Netlify no tiene variables de Pickaxe.
- **Única dependencia real**: la herramienta interna del workspace ES (CLI `pickaxe` y el `.env` del proyecto privado
  `aichef-pickaxe`, fuera de este repo). John creó la clave nueva «claudecode-27» y la pegó en los dos sitios;
  verificada con una llamada de solo lectura.
- **Los otros 6 workspaces** (EN, IT, PT, NL, DE, FR): sus claves respondían bien en la prueba de solo lectura.
- **Bienvenida por idioma (Pickaxe → n8n → Resend)**: va por el webhook «Sign Up», no por clave de API; la revocación
  no debería afectarle. Última alta ES vista en Resend: 9-dic 15:19 UTC (anterior a la revocación).

## Pendiente de John

1. Rotar las claves de los otros 6 workspaces (Pickaxe aún no ha explicado el incidente).
2. Mirar en Settings si Wingman y el resumen semanal del workspace piden generar clave nueva.
3. Correo «Reset your password» recibido antes del aviso: si no lo pidió él, no confirmarlo y contárselo a Pickaxe.
4. Confirmar que entra alguna alta nueva en la automation «Welcome ES» de Resend; si en un par de días no entra
   ninguna, revisar el webhook «Sign Up» del workspace ES y las ejecuciones del workflow de n8n.

## Notas de sesión

- No se tocó código ni contenido de la web. No se usó el VPS (consigna de John del día: nada de VPS).
- CPU entre 37 y 47 °C durante toda la sesión.
