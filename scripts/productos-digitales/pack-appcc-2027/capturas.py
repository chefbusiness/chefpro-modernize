"""Capturas parciales de las hojas reales impresas por Calc. No se exportan los libros."""
from pathlib import Path
import argparse

import pypdfium2 as pdfium

CAPTURAS = {
    1: 'temp-diario',
    2: 'temp-recepcion',
    8: 'alergenos',
    9: 'aceite',
    11: 'acciones',
    15: 'guia-inspeccion',
    16: 'coccion',
    17: 'enfriamiento',
    18: 'anisakis',
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('stage', type=Path)
    parser.add_argument('destino', type=Path)
    args = parser.parse_args()
    args.destino.mkdir(exist_ok=True, parents=True)
    for n, nombre in CAPTURAS.items():
        path, = args.stage.glob(f'{n:02}-*.xlsx.pdf')
        doc = pdfium.PdfDocument(path)
        # Primera zona de trabajo con ejemplos. Se excluyen instrucciones, pies y páginas completas.
        page = doc[1]
        width, height = page.get_size()
        assert width > height
        scale = 2000 / width
        margin = 19
        pw = width - 2*margin
        ph = pw / 2.25
        bitmap = page.render(scale=scale, crop=(margin, height-margin-ph, margin, margin))
        frame = bitmap.to_pil()
        file = args.destino/f'{nombre}.webp'
        frame.save(file, format='WEBP', lossless=True, method=5)
        print(nombre, frame.size, file.stat().st_size)
        page.close()
        doc.close()


if __name__ == '__main__':
    main()
