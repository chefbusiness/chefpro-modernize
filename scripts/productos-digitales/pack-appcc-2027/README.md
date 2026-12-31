# Pack APPCC para España, edición 2027

La versión 2.1 se revisó el 31 de diciembre de 2026. La edición permanece fija hasta revisar los entregables. Los ejemplos de 2027 son ficticios. El bonus internacional mantiene las fechas de consulta de sus fichas. El kit se adapta al plan de cada local y no es una certificación.

## Reconstrucción

Se requieren Python 3.11 o posterior con openpyxl 3.1.5, lxml, python-docx, pypdfium2 y Pillow con WebP. Para el recálculo se usa un segundo intérprete con UNO y Calc instalado. Los comandos se ejecutan desde la raíz de este repositorio. Usa un directorio de trabajo vacío fuera de la carpeta pública. En Windows, usa el Python de OpenOffice para calc.py. En Linux, usa el intérprete de python3-uno.

```sh
S=scripts/productos-digitales/pack-appcc-2027
T=$(mktemp -d)
python3 "$S/build.py" "$T/stage"
python3 "$S/calc.py" --pdf "$T/stage"/*.xlsx "$T/stage"/*.docx
python3 "$S/build.py" "$T/stage" --final "$T/entrega"
python3 "$S/verify.py" "$T/entrega" "$T/casos"
python3 "$S/calc.py" "$T/casos"/*.xlsx
python3 "$S/verify.py" "$T/entrega" "$T/casos" --check
python3 "$S/demo.py" "$T/stage" "$T/demo"
python3 "$S/calc.py" --pdf "$T/demo"/*.xlsx
python3 "$S/capturas.py" "$T/demo" "$T/capturas"
```

El generador lee las plantillas 2.0 del commit de origen. En copias sin historial, usa `--source` con los originales. El recálculo se hace en copias con macros y actualización de enlaces desactivadas. Revisa las áreas de impresión y los resultados de los ejemplos después de cada cambio, en particular las fechas relativas a HOY en formación.

## Entrega y galería

- Copia los 22 archivos verificados de `entrega` en `astro-site/public/dl/pack-appcc` manteniendo sus nombres. Nunca copies las carpetas temporales de cálculo, pruebas o demostración.
- Los nueve WebP parciales de `capturas` van en `astro-site/public/images/productos-digitales/pack-appcc/v2-1`. Revisa textos alternativos y pies en `src/data/kit-previews.ts` frente a los datos recalculados. El carrusel solo usa estas imágenes.
- Mantén versión, fecha y año editorial en `src/data/productos-changelog.ts`. Prepara los archivos de entrega en el índice de Git antes de ejecutar el sincronizador de ChefBusiness. Despliega primero la tienda y comprueba los 22 archivos antes de actualizar el espejo.

## Referencias de la revisión

Los enlaces por plantilla se mantienen en `build.py`. Entre los controles principales figuran las [comidas preparadas](https://www.boe.es/buscar/act.php?id=BOE-A-2020-15872#a3-2), la [recepción, congelación, anisakis y huevo](https://www.boe.es/buscar/act.php?id=BOE-A-2022-21681#a4), los [aceites de fritura](https://www.boe.es/buscar/act.php?id=BOE-A-1989-2265), el [agua de consumo](https://www.boe.es/buscar/act.php?id=BOE-A-2023-628) y la [información de alérgenos](https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293#a6). Los criterios internos están identificados en las instrucciones. Vuelve a verificar los textos vigentes antes de cambiar la edición.
