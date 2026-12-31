"""Pruebas de contenido, resultados guardados, impresión y casos límite en copias."""
import argparse
import json
from datetime import datetime, timedelta
from pathlib import Path
from zipfile import ZipFile

from docx import Document
from openpyxl import load_workbook
from openpyxl.utils.cell import coordinate_to_tuple


def generar(libros, temp):
    temp.mkdir(parents=True, exist_ok=True)
    tests = {}
    nombres = sorted(libros.glob('*.xlsx'))
    assert len(nombres) == 21
    casos = {}

    def escenario(n, tab=1, prefijo=''):
        key = f'{n:02}{prefijo}'
        if key not in casos:
            casos[key] = load_workbook(nombres[n-1])
        return casos[key].worksheets[tab]

    def resultado(n, celda, esperado, tab=1, prefijo=''):
        key = f'{n:02}{prefijo}'
        tests.setdefault(key, []).append([tab, celda, esperado])

    def filas(n, cols, dest, registros, tab=1):
        w = escenario(n, tab)
        for i, datos in enumerate(registros, 5):
            r = i if i != len(registros)+4 else (35 if n == 10 else 44)
            assert len(datos) == len(cols)+1
            for col, v in zip(cols, datos):
                w[f'{col}{r}'].value = v
            resultado(n, f'{dest}{r}', datos[-1], tab)

    diario = escenario(1)
    for r, v, esperado in [(7, 4, 'OK'), (8, 4.1, 'ALERTA'), (27, -18, 'OK'), (28, -17.9, 'ALERTA'),
                          (47, 8, 'ALERTA'), (48, 4, 'OK'), (57, 65, 'OK'), (58, 64.9, 'ALERTA'),
                          (59, '65 grados', 'ALERTA'), (63, 'error', 'ALERTA')]:
        for c, dest in [('B', 'C'), ('G', 'H')]:
            diario[f'{c}{r}'] = v
            resultado(1, f'{dest}{r}', esperado)

    lim = escenario(2, 2)
    lim['A18'], lim['B18'] = 'Etiqueta 1', 'error'
    lim['A19'], lim['B19'] = 'Etiqueta 2', None
    lim['A20'], lim['B20'] = 'Etiqueta 3', 0
    familias = [(5, -1, 'RETENER'), (5, 0, 'OK'), (5, 4, 'OK'), (5, 4.01, 'RETENER'),
                (6, 3, 'RETENER'), (7, 3, 'OK'), (8, 3, 'OK'), (8, 3.1, 'RETENER'),
                (9, 4, 'OK'), (10, 7.1, 'RETENER'), (11, 5, 'RETENER'), (12, 7, 'OK'),
                (13, -17, 'RETENER'), (13, -18, 'OK'), (14, None, 'N/A'),
                (15, 0.9, 'RETENER'), (15, 1, 'OK'), (15, 4, 'OK'), (16, 8, 'OK'),
                (17, 4, 'OK'), (17, 4.1, 'RETENER'), (18, 15, 'REVISAR'), (19, 0, 'REVISAR'),
                (20, 0, 'OK'), (6, '2', 'REVISAR'), (5, None, 'INCOMPLETO'),
                ('Patata', 4, 'REVISAR'), ('*', 3, 'REVISAR'), ('Despojo?', 2, 'REVISAR'), (5, 4.1, 'RETENER')]
    filas(2, 'ED', 'G', [(lim[f'A{x}'].value if isinstance(x, int) else x, v, est) for x, v, est in familias])
    escenario(5)['O5'] = 'INCOMPLETO'
    resultado(5, 'P5', 'INCOMPLETO')
    escenario(6, 2)['B5'] = 'L-2027-091?'
    resultado(6, 'H5', 'REVISAR', 2)
    escenario(6, 2)['B6'] = 'Lote inexistente'
    resultado(6, 'H6', 'REVISAR', 2)
    escenario(8)['T12'] = None
    resultado(8, 'S12', '⚠ FALTA ESPECIE')
    resultado(8, 'D208', 1)
    digital = 'Medidor digital'
    filas(9, 'CDE', 'F', [
        (digital, 19.9, 180, 'OK'), (digital, 20, 180, 'VIGILAR'), (digital, 24.99, 175, 'VIGILAR'),
        (digital, 25, 175, 'CAMBIAR'), (digital, 25, None, 'CAMBIAR'), (None, None, 181, 'CAMBIAR'),
        ('Visual', 14, 175, 'REVISAR'), (digital, 0.25, 178, 'REVISAR'),
        (digital, 16, None, 'INCOMPLETO'), ('Tiras reactivas', 15, 170, 'OK'),
        (digital, '18', 175, 'REVISAR'), (digital, 19, 180.1, 'CAMBIAR')
    ])
    filas(10, 'CD', 'E', [(0.2, 'Normal', 'OK'), (1, 'Normal', 'OK'), (5, None, 'REVISAR'),
                           (0.19, 'Normal', 'REVISAR'), (1.01, 'Normal', 'REVISAR'),
                           (None, 'Turbio', 'REVISAR'), (None, 'Normal', 'INCOMPLETO'),
                           (0.4, None, 'INCOMPLETO'), ('0,5', 'Normal', 'REVISAR')])
    escenario(11)['L11'] = None
    resultado(11, 'M46', 2)
    resultado(11, 'N11', 'REVISAR')
    for r, (p, g, estado) in enumerate([
        ('Alta', 'Alta', 'Crítico'), ('Baja', 'Media', 'Bajo'), ('Alta ', 'Alta', 'REVISAR'),
        ('Alta', 'Media', 'Alto'), ('Alta', None, 'REVISAR'), ('Alta', '*', 'REVISAR'),
        ('Media', 'Media', 'Medio'), ('Alta', 3, 'REVISAR')
    ], 5):
        h = escenario(12)
        h[f'E{r}'], h[f'F{r}'] = p, g
        resultado(12, f'G{r}', estado)
    for key, omitir, valor in [('a', 1, 22/24), ('b', 25, ''), ('c', 0, '')]:
        h = escenario(15, prefijo=key)
        puntos = [r for r in range(6, 35) if isinstance(h[f'A{r}'].value, int)]
        assert len(puntos) == 25
        for i, r in enumerate(puntos):
            h[f'E{r}'] = 'No aplica' if i < omitir else '✓ Cumple'
        if key == 'a':
            h['E33'], h['E34'] = '⚠ Mejorar', '✗ No cumple'
        elif key == 'c':
            h['E34'] = 'OK'
        resultado(15, 'E43', valor, prefijo=key)
        resultado(15, 'E40', int(key == 'c'), prefijo=key)
        resultado(15, 'E41', omitir, prefijo=key)

    regen = 'Regeneración'
    filas(16, 'CEFK', 'H', [
        (regen, 74, 60, 15, 'OK'), (regen, 73.99, 60, 15, 'ALERTA'), (regen, 75, 12, 14, 'ALERTA'),
        (regen, 74, 60.01, 15, 'ALERTA'), (regen, 74, 0, 15, 'ALERTA'),
        (regen, 75, 10, None, 'INCOMPLETO'), (regen, 78, None, 20, 'INCOMPLETO'),
        (regen, '74', 30, 15, 'REVISAR'), ('Cocción', 74, None, None, 'ALERTA'),
        ('Cocción', 75, None, None, 'OK'), ('Otro', 98, 1, 60, 'REVISAR'),
        ('Huevo 70 °C', 70, None, 2, 'OK'), ('Huevo 70 °C', 70, None, 1, 'ALERTA'),
        ('Huevo inmediato', 63, None, 20, 'OK'), ('Huevo inmediato', 63, None, 19, 'ALERTA'),
        ('Anisakis térmico', 60, None, 60, 'OK'), ('Anisakis térmico', 65, None, 59, 'ALERTA'),
        (regen, 75, 1, 70, 'REVISAR'), (regen, 74, 45, 15, 'OK')
    ])
    t = datetime(2027, 2, 20, 23, 55)
    def fin(s):
        return t + timedelta(seconds=s)
    filas(17, 'CDEF', 'H', [
        (t, 60, fin(7199), 10, 'OK'), (t, 60, fin(7200), 10, 'ALERTA'),
        (t, 60, fin(7201), 10, 'ALERTA'), (t, 59, fin(6900), 8, 'REVISAR'),
        (t, 60, fin(6800), 10.1, 'ALERTA'), (t, 60, t, 3, 'REVISAR'), (t, 60, fin(-5), 4, 'REVISAR'),
        (t, 60, fin(86460), 4, 'ALERTA'), (t, None, fin(4800), 9, 'INCOMPLETO'),
        (0.8, 60, 0.83, 4, 'REVISAR'), (t, '60', fin(6000), 2, 'REVISAR'),
        (t, 65, fin(7199), 10, 'OK')
    ])
    filas(17, 'DEF', 'H', [
        (t, fin(86400), 4, 'OK'), (t, fin(86401), 4, 'ALERTA'), (t, fin(-1), 4, 'REVISAR'),
        (t, t, 2, 'REVISAR'), (t, fin(5400), 4.1, 'ALERTA'), (t, fin(5000), None, 'INCOMPLETO'),
        (t, fin(3600), '4', 'REVISAR')
    ], 2)
    valores = [(86400, -20, 'S', 'OK'), (86340, -20, 'S', 'ALERTA'), (86399, -20, 'S', 'ALERTA'),
               (54000, -35, 'S', 'OK'), (53999, -35, 'S', 'ALERTA'), (54000, -34.99, 'S', 'ALERTA'),
               (86400, -19.99, 'S', 'ALERTA'), (86400, -22, 'N', 'ALERTA'),
               (86400, -22, None, 'INCOMPLETO'), (-1, -22, 'S', 'REVISAR'),
               (0, -22, 'S', 'REVISAR'), (23*3600, -20, 'S', 'ALERTA'), (86400, -20, 'S', 'OK')]
    filas(18, 'CDEFKL', 'H', [('L1', t, fin(s), x, 'FR-01', ok, estado) for s, x, ok, estado in valores])
    h = escenario(18)
    for r, c in [(20, 'C'), (21, 'K')]:
        for col, v in zip('CDEFKL', ['L1', t, fin(86400), -20, 'DOC', 'S']):
            h[f'{col}{r}'] = v if col != c else None
        resultado(18, f'H{r}', 'INCOMPLETO')
    for key, altura, lectura, estado in [('a', 667, 97.8, 'APTO'), ('b', None, 100, 'REVISAR'),
                                         ('c', 'mal', 100, 'REVISAR'), ('d', 0, 100, 'APTO')]:
        w = escenario(19, prefijo=key)
        w['B3'], w['E6'] = altura, lectura
        resultado(19, 'G6', estado, prefijo=key)
        for r, v, objetivo in [(5, 1, 'APTO'), (7, -1, 'APTO'), (44, 1.04, 'NO APTO')]:
            w[f'C{r}'], w[f'E{r}'] = 'Hielo fundente (0 °C)', v
            resultado(19, f'G{r}', objetivo, prefijo=key)
    escenario(20)['I20'] = datetime(2030, 2, 1)
    resultado(20, 'J20', 'INCOMPLETO')
    for key, wb in casos.items():
        wb.save(temp/f'{key}.xlsx')
    (temp/'expected.json').write_text(json.dumps(tests, ensure_ascii=False, indent=1), encoding='utf8')
    print(f'{len(casos)} copias. {sum(len(t) for t in tests.values())} comprobaciones preparadas.')


def comprobar(libros, temp):
    esperados = json.loads((temp/'expected.json').read_text('utf8'))
    fallos, total = [], 0
    for key, registros in esperados.items():
        resultados = json.loads((temp/f'{key}.xlsx.json').read_text('utf8'))
        for tab, coord, esperado in registros:
            r, c = coordinate_to_tuple(coord)
            real = resultados[tab][r-1][c-1]
            total += 1
            if isinstance(esperado, float) and isinstance(real, float) and abs(real-esperado) < 1e-10:
                continue
            if esperado != real:
                fallos.append((key, tab, coord, esperado, real))
    print(f'Casos límite correctos {total-len(fallos)}/{total}')
    for fallo in fallos:
        print(fallo)
    archivos = sorted(libros.glob('*.xlsx'))
    assert len(archivos) == 21
    resumen = {
        1: {'C7': 'OK', 'C9': 'ALERTA', 'C65': 1}, 2: {'G5': 'OK', 'G7': 'RETENER'},
        5: {'P5': 'Completo', 'P6': 'Completo', 'P7': 'RETENER'}, 8: {'S12': 'Completo', 'D208': 0},
        9: {'F5': 'OK', 'F6': 'VIGILAR', 'F7': 'CAMBIAR'}, 10: {'E5': 'OK', 'E6': 'REVISAR', 'E7': 'REVISAR'},
        11: {'M46': 1, 'N7': 'ABIERTA', 'N11': 'CERRADA'}, 12: {'H37': 21, 'H38': 9, 'H39': 7},
        15: {'E40': 25, 'E43': None}, 16: {'H5': 'OK', 'H6': 'OK', 'H7': 'ALERTA'},
        17: {'H5': 'OK', 'H6': 'OK', 'H7': 'ALERTA'}, 18: {'H5': 'OK', 'H6': 'OK', 'H7': 'ALERTA'},
        19: {'G5': 'APTO', 'G6': 'APTO', 'G7': 'NO APTO'}
    }
    formulas = enlaces = listas = hojas = 0
    for n, archivo in enumerate(archivos, 1):
        with ZipFile(archivo) as z:
            assert z.testzip() is None
        wb = load_workbook(archivo)
        guardado = load_workbook(archivo, data_only=True)
        assert wb.properties.version == '2.1'
        assert wb.calculation.fullCalcOnLoad and wb.calculation.calcMode == 'auto'
        assert any('Edición 2027' in str(c.value) for c in wb.worksheets[0]['B'])
        for celda, esperado in resumen.get(n, {}).items():
            real = guardado.worksheets[1][celda].value
            assert real == esperado, (n, celda, real, esperado)
        if n == 6:
            assert all(guardado.worksheets[2][f'H{i}'].value == 'Localizado' for i in [5, 6, 7])
        if n == 17:
            assert guardado.worksheets[2]['H5'].value == 'OK'
        for i, hoja in enumerate(wb):
            hojas += 1
            assert hoja.print_area, (n, hoja.title)
            for dv in hoja.data_validations.dataValidation:
                assert dv.showErrorMessage and '#REF!' not in str(dv.formula1), (n, dv.sqref)
                listas += 1
            for fila in hoja:
                for c in fila:
                    if c.hyperlink:
                        enlaces += 1
                    if c.data_type == 'f':
                        formulas += 1
                        assert '#REF!' not in c.value and '_xlfn.' not in c.value
                        assert guardado.worksheets[i][c.coordinate].data_type != 'e'
                    elif isinstance(c.value, str):
                        for texto in ('Versión 2.0', 'RD 3484/2000', 'máx. 25 %', 'L-2026-', 'REPETIR'):
                            assert texto not in c.value, (archivo.name, c.coordinate, texto)
    doc, = libros.glob('*.docx')
    guia = Document(doc)
    assert len([t for t in guia.tables if t.rows[-1].cells[0].text == 'Ejemplo de uso en cocina']) == 20
    assert len([p for p in guia.paragraphs if 'Datos consultados en oct-2026' in p.text]) == 20
    print(f'{len(archivos)} libros. {hojas} hojas. {formulas} fórmulas. {listas} validaciones. {enlaces} enlaces. 20 fichas de país.')
    if fallos:
        raise SystemExit(1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('libros', type=Path)
    parser.add_argument('copias', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    (comprobar if args.check else generar)(args.libros, args.copias)
