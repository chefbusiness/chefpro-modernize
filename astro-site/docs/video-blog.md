# Vídeo opcional en una ficha del blog

El reproductor solo se crea cuando la ficha publicada declara `video` en su frontmatter. La imagen destacada, la imagen social, los reproductores antiguos y el pódcast se conservan. Una ficha sin ese campo mantiene su contenido. Cada traducción usa su propia ficha, su propio vídeo y su pista. Verificar el slug publicado en cada idioma.

## Activación

1. Revisar la ficha y los medios anteriores. Si hay vídeo nativo o un iframe de YouTube o Vimeo, comprobar si sirve. El build rechaza añadir un segundo reproductor. Resolver el caso en la ficha solo si se ha acordado una sustitución. Conservar audios, textos, enlaces y figuras independientes.
2. Verificar con GET las URL permanentes del MP4 horizontal H.264/AAC y del JPEG, sin firma ni consultas. Comprobar los MIME y una petición con `Range: bytes=0-1023` que devuelva 206 y `Content-Range`. Conservar los dos objetos.
3. Guardar la pista WebVTT UTF-8 en `public/videos/blog/<slug>.<inLanguage>.vtt` desde `astro-site/`. Usar el slug de la ficha local. Por ejemplo, `fumet.es-ES.vtt` para una ficha española cuyo slug sea `fumet`. Validar texto, tiempos y sincronía con el MP4 definitivo.
4. Añadir a la ficha únicamente el bloque de su idioma con datos reales. Las URL siguientes son ilustrativas. La fecha es la primera publicación del vídeo en ISO 8601 con zona horaria, entre comillas. Medir su duración real en segundos.

```yaml
video:
  name: "Título del vídeo"
  description: "Descripción del contenido audiovisual"
  contentUrl: "https://media.example.org/fumet.mp4"
  thumbnailUrl: "https://media.example.org/fumet.jpg"
  uploadDate: "2026-12-14T11:00:00+01:00"
  durationSeconds: 68
  inLanguage: "es-ES"
```

5. Desde `astro-site/` ejecutar `npm test` y `npm run build` en un árbol limpio. Revisar el HTML final del artículo y los cambios de Git. No incluir cambios generados de otros artículos. Comprobar el despliegue de prueba y después la URL pública.

## Comprobaciones

- El vídeo va justo antes del segundo H2 editorial de primer nivel del cuerpo. El corte del patrocinio se calcula antes. Los titulares dentro de promociones, tablas, figuras y código no cuentan. Sin H2 se busca el segundo H3 editorial. Si no hay punto adecuado, el vídeo queda al final del cuerpo antes de los bloques del layout. Revisar el espaciado si hay una promoción contigua.
- En móvil y escritorio comprobar foto, título, anuncios, audio previo, controles, ausencia de reproducción automática, portada, salto, pista local con 200 y MIME `text/vtt`, y un solo `VideoObject` con los datos del reproductor. El idioma de la pista debe corresponder al del artículo.
- Revisar otra lengua y otro artículo sin vídeo. No asociar el reproductor por coincidencia de slug ni por categoría. Para revertir, quitar solo el bloque de esa ficha y reconstruir. Conservar los medios mientras haya consumidores.
