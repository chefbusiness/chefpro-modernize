"""Datos ficticios de la galería. Solo se escriben en copias de trabajo."""
import argparse
from datetime import datetime, time, timedelta
from pathlib import Path

from openpyxl import load_workbook

from build import ajustar, ROOT, ASSETS
from capturas import CAPTURAS


def dia(d):
    return datetime(2027, 9, d)


def campos(w, row, cols, datos):
    assert len(cols) == len(datos)
    for col, valor in zip(cols, datos):
        c = w[f'{col}{row}']
        assert c.data_type != 'f'
        c.value = valor
        if isinstance(valor, datetime) and valor.time() == time() and col == 'A':
            c.number_format = 'dd/mm/yyyy'


def completar(n, wb):
    w = wb.worksheets[1]
    if n == 1:
        w['A2'] = 'Semana del 6 al 12 de septiembre de 2027     |     Casa Laurel (ejemplo)'
        w['A3'] = 'Responsable de cocina     A. Ruiz                 Sonda     S-01'
        for i, (m, t) in enumerate([(3.2, 3.8), (2.8, 4), (6.5, 3.5), (2.9, 3.4), (3.3, 3.9), (3.1, 3.7), (2.6, 3.2)]):
            campos(w, 7+i, 'BDEFGIJK', [m, time(8, 10+5*(i%3)), 'A.R.', 'INC-001' if i == 2 else '',
                                          t, time(19, 35+5*(i%3)), 'M.S.', ''])
            campos(w, 17+i, 'BDEGIJ', [2.4+i/10, time(8, 30), 'A.R.', 2.9+i/10, time(19, 50), 'M.S.'])
    if n == 2:
        w['A2'] = 'Septiembre de 2027     |     Recepción de mercancías     |     Casa Laurel (ejemplo)'
        w['J5'], w['J6'] = 'En hielo', 'Envase íntegro'
        for r, (d, producto, proveedor, t, familia, lote, estado, nota) in enumerate([
            (6, 'Pechuga de pollo', 'Granja Norte', 2.9, 9, 'L-0916', 'S', 'Envase íntegro'),
            (6, 'Carne picada', 'Cárnicas del Norte', 1.8, 6, 'L-0917', 'S', 'Etiqueta revisada'),
            (7, 'Lubina fresca', 'Pescados de la Ría', 3.2, 5, 'L-0918', 'S', 'En hielo'),
            (7, 'Tarta de nata', 'Obrador Central', 3.5, 17, 'L-0919', 'S', 'Pasa a cámara 2'),
            (8, 'Hígado de ternera', 'Cárnicas del Norte', 2.6, 8, 'L-0920', 'S', 'Refrigerado'),
            (8, 'Albóndigas crudas', 'Cárnicas del Norte', 4.8, 7, 'L-0921', 'N', 'Aisladas para revisión'),
            (9, 'Calamar congelado', 'Congelados del Sur', -19.3, 13, 'L-0922', 'S', 'Congelador 1'),
            (9, 'Pollo de corral', 'Granja Norte', 3.1, 9, 'L-0923', 'S', 'Etiqueta revisada'),
            (10, 'Sardina fresca', 'Pescados de la Ría', 1.4, 5, 'L-0924', 'S', 'En hielo'),
            (11, 'Jamoncitos de pollo', 'Granja Norte', 3.4, 9, 'L-0925', 'S', 'Cámara 1')
        ], 8):
            campos(w, r, 'ABCDEHIJ', [dia(d), producto, proveedor, t, wb.worksheets[2][f'A{familia}'].value, lote, estado, nota])
    if n == 8:
        w['A2'] = 'Casa Laurel (ejemplo)     |     Carta de septiembre     |     Revisión del 06/09/2027 por A. Ruiz'
        for r, (plato, tipo, alergenos, cereal, frutos) in enumerate([
            ('Ajo blanco', 'Entrantes', 'DK', 'Trigo', 'Almendra'), ('Risotto de setas', 'Primeros', 'JL', '', ''),
            ('Ravioli de ricota', 'Primeros', 'DFJ', 'Trigo', ''), ('Salmón con soja', 'Segundos', 'DGIN', 'Trigo', ''),
            ('Tortilla de patata', 'Segundos', 'F', '', ''), ('Flan de huevo', 'Postres', 'FJ', '', ''),
            ('Pan de nueces', 'Entrantes', 'DK', 'Trigo', 'Nuez'), ('Calamares fritos', 'Entrantes', 'DQ', 'Trigo', ''),
            ('Pera al vino', 'Postres', 'O', '', ''), ('Sopa de apio', 'Primeros', 'JL', '', ''),
            ('Gambas al ajillo', 'Entrantes', 'E', '', ''), ('Bizcocho de limón', 'Postres', 'DFJ', 'Trigo', ''),
            ('Tarta de almendra', 'Postres', 'FJK', '', 'Almendra'), ('Bacalao al pilpil', 'Segundos', 'G', '', '')
        ], 14):
            campos(w, r, 'BC', [plato, tipo])
            for col in 'DEFGHIJKLMNOPQ':
                w[f'{col}{r}'] = 'S' if col in alergenos else 'N'
            w[f'R{r}'], w[f'T{r}'] = cereal or None, frutos or None
    if n == 9:
        w['A2'] = 'Casa Laurel (ejemplo)     |     Aceite de oliva     |     Controles de septiembre'
        for r, (d, f, polares, temp, accion) in enumerate([
            (6, 1, 12, 175, 'Filtrado tras el servicio'), (6, 2, 18.5, 178, 'Nivel comprobado'),
            (7, 1, 21, 174, 'Revisar antes del segundo turno'), (7, 2, 25, 176, 'Cambio de aceite y limpieza'),
            (8, 1, 23.4, 177, 'Control reforzado'), (8, 2, 9.5, 175, 'Aceite nuevo'),
            (9, 1, 25.3, 179, 'Cambio de aceite y limpieza'), (9, 2, 14.5, 176, 'Filtrado tras el servicio'),
            (10, 1, 8.8, 174, 'Aceite nuevo'), (10, 2, 20.1, 178, 'Revisar en el siguiente turno'),
            (11, 1, 12.5, 176, 'Nivel comprobado'), (11, 2, 23, 174, 'Control reforzado')
        ], 5):
            campos(w, r, 'ABCDEGH', [dia(d), f'Freidora {f}', 'Medidor digital', polares, temp, accion, 'A.R.' if f==1 else 'M.S.'])
    if n == 11:
        w['A2'] = 'Casa Laurel (ejemplo)     |     Septiembre de 2027     |     Seguimiento de incidencias'
    if n == 15:
        w['A2'] = 'Casa Laurel (ejemplo)     |     Revisión del 9 de septiembre de 2027     |     A. Ruiz'
        for r in range(6, 35):
            if isinstance(w[f'A{r}'].value, int):
                w[f'E{r}'] = '⚠ Mejorar' if r in [7, 12, 16] else '✓ Cumple'
    if n == 16:
        w['A2'] = 'Casa Laurel (ejemplo)     |     Turno de comidas     |     Septiembre de 2027'
        for r, (producto, proc, t, minutos, s, accion) in enumerate([
            ('Crema de verduras', 'Regeneración', 76, 20, 19, 'Servicio inmediato'),
            ('Tortilla al momento', 'Huevo inmediato', 65, 5, 25, 'Servicio inmediato'),
            ('Pollo al horno', 'Cocción', 81, 50, 25, 'Servicio'),
            ('Sopa de pescado', 'Regeneración', 72, 12, 16, 'Lote retenido'),
            ('Flan de huevo', 'Huevo 70 °C', 78, 35, 18, 'Pasa al registro 17'),
            ('Lentejas estofadas', 'Regeneración', 75, 25, 16, 'Servicio inmediato'),
            ('Caldo de verduras', 'Cocción', 89, 42, 30, 'Pasa al registro 17'),
            ('Bacalao al horno', 'Cocción', 77, 21, 20, 'Servicio'),
            ('Salsa de tomate', 'Regeneración', 78, 15, 20, 'Servicio inmediato'),
            ('Arroz de verduras', 'Cocción', 92, 18, 30, 'Servicio'),
            ('Lasaña vegetal', 'Regeneración', 76, 24, 17, 'Servicio inmediato'),
            ('Tarta salada', 'Huevo 70 °C', 78, 40, 25, 'Servicio')
        ], 8):
            campos(w, r, 'ABCDEFGIJK', [dia(7+(r-8)//3), producto, proc, time(12+(r%3), 15),
                                         t, minutos, 'S-01', accion, 'A.R.', s])
    if n == 17:
        for r, (plato, inicio, minutos, final) in enumerate([
            ('Crema de calabaza', 82, 95, 8), ('Salsa de pimientos', 74, 80, 6), ('Caldo de pescado', 88, 85, 7),
            ('Flan de huevo', 78, 65, 7), ('Pisto', 75, 90, 8), ('Fondo de pollo', 91, 101, 9),
            ('Arroz de guarnición', 83, 80, 7), ('Crema de puerros', 76, 104, 8), ('Sopa de cebolla', 80, 120, 10),
            ('Jugo de asado', 74, 92, 8), ('Puré de patata', 75, 95, 9), ('Compota de manzana', 82, 85, 6)
        ], 8):
            fecha = dia(8+(r-8)//3)
            t = fecha + timedelta(hours=12+(r%3))
            bien = minutos < 120
            campos(w, r, 'ABCDEFIJK', [fecha, plato, t, inicio, t+timedelta(minutes=minutos), final,
                                        'Abatidor' if bien else 'Lote retenido', 'M.S.',
                                        'Seguir hasta conservación' if bien else 'Fuera de plazo'])
    if n == 18:
        for r, (producto, t, horas, destino) in enumerate([
            ('Boquerón', -21, 25, 'En vinagre'), ('Atún', -36, 16, 'Tataki'), ('Sardina', -22, 24, 'Marinada'),
            ('Caballa', -35, 15, 'Escabeche'), ('Salmón', -22, 27, 'Tartar'), ('Merluza', -21, 25, 'Ceviche'),
            ('Calamar', -35, 16, 'Carpaccio'), ('Lubina', -20, 24, 'Ceviche'), ('Atún', -37, 16, 'Tartar'),
            ('Boquerón', -22, 26, 'En vinagre'), ('Jurel', -20, 25, 'Marinado'), ('Caballa', -36, 17, 'Ensalada')
        ], 8):
            fecha = dia(r+5)
            inicio = fecha + timedelta(hours=7)
            campos(w, r, 'ABCDEFIJKL', [fecha, producto, f'L-2027-{1000+r}', inicio,
                                         inicio+timedelta(hours=horas), t, destino, 'A.R.', f'Registro FR-{r+5}', 'S'])
    ajustar(w, False)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('stage', type=Path)
    parser.add_argument('demo', type=Path)
    args = parser.parse_args()
    if args.demo.resolve() in (args.stage.resolve(), (ROOT/ASSETS).resolve()):
        parser.error('La galería necesita una carpeta independiente de los libros.')
    args.demo.mkdir(exist_ok=True, parents=True)
    for n in CAPTURAS:
        src, = args.stage.glob(f'{n:02}-*.xlsx')
        wb = load_workbook(src)
        completar(n, wb)
        wb.save(args.demo/src.name)
