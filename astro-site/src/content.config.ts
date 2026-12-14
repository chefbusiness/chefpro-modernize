// Fase 8B — Content Layer (Astro 5) del blog migrado desde blog.aichef.pro.
// Estructura: src/content/blog/{lang}/{slug}.md — el slug del fichero ES el
// slug público (/blog/{slug}) y se conserva VERBATIM del WP para que el mapa
// 301 del subdominio sea 1:1. El cuerpo es HTML saneado del export de WP
// (Tier B/C) o markdown nuevo de bridge.py (Tier A refresh).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Objetos públicos permanentes. Los enlaces firmados caducan. */
const mediaUrl = z.string().url().refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.search && !url.hash && !url.username && !url.password;
  } catch {
    return false;
  }
}, 'Se requiere una URL HTTPS pública y estable, sin credenciales ni parámetros');

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    modDate: z.coerce.date().optional(),
    /** Slug de categoría destino — ver BLOG_CATEGORIES en src/lib/blog.ts */
    category: z.string(),
    tags: z.array(z.string()).default([]),
    /** Imagen destacada, ruta pública (/blog-assets/YYYY/MM/foo.jpg) */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Solo para la ficha y el idioma que declaran el vídeo. */
    video: z.object({
      name: z.string().trim().min(1),
      description: z.string().trim().min(1),
      contentUrl: mediaUrl,
      thumbnailUrl: mediaUrl,
      uploadDate: z.string().datetime({ offset: true }),
      durationSeconds: z.number().int().positive(),
      inLanguage: z.string().regex(/^[a-z]{2}(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
    }).strict().optional(),
    lang: z.enum(['es', 'en', 'fr', 'de', 'it', 'pt', 'nl']).default('es'),
    /** Trazabilidad del export WP (id numérico del post origen) */
    wpId: z.number().optional(),
    /** Tier de migración del análisis (A oro / B autoridad / C consumo) */
    tier: z.enum(['A', 'B', 'C']).optional(),
    /**
     * Slug del MISMO post en otro idioma. 8B.6 asumió que el blog EN no traducía
     * nada del ES y por eso el layout emite `locales={[lang]}`; con las librerías
     * de prompts de 8C eso deja de ser cierto: son el mismo contenido adaptado.
     * Cuando está presente, el layout emite hreflang recíproco entre los dos.
     */
    translations: z.object({
      es: z.string().optional(),
      en: z.string().optional(),
      fr: z.string().optional(),
      de: z.string().optional(),
      /** 2026-08-08: el blog IT nace como contenido NATIVO, no traducido, así
       *  que normalmente NO llevará este campo. Se declara para el caso puntual
       *  en que un post italiano SÍ sea la adaptación de uno español o inglés
       *  (p. ej. una librería de prompts), donde el par hreflang es verdadero. */
      it: z.string().optional(),
      pt: z.string().optional(),
      nl: z.string().optional(),
    }).optional(),
    /**
     * Término de glosario. Si está, BlogPost emite DefinedTerm además del
     * FAQPage. La description es la definición directa (texto plano).
     */
    definedTerm: z
      .object({
        name: z.string(),
        description: z.string(),
      })
      .optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /**
     * La FAQ ya está en el cuerpo, con la misma redacción que `faq`.
     * BlogPost sigue emitiendo el FAQPage desde el array, pero no pinta
     * el bloque otra vez. El resto de posts no lo declara y no cambia.
     */
    faqInBody: z.boolean().default(false),
    /**
     * Pasos visibles de un procedimiento. Si está, BlogPost emite HowTo
     * además del FAQPage. El texto del schema es el mismo que la lista.
     */
    howto: z
      .object({
        name: z.string(),
        description: z.string(),
        steps: z.array(z.object({ name: z.string(), text: z.string() })).min(1),
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
