# -*- coding: utf-8 -*-
"""Recalcula copias en Calc. Admite el Python de OpenOffice y python3-uno."""
from __future__ import print_function
import json
import os
import subprocess
import sys
import tempfile
import time
import uuid

if sys.platform == 'win32':
    program = os.environ.get('OOO_PROGRAM', r'C:\Program Files (x86)\OpenOffice 4\program')
    sys.path.insert(0, program)
    os.environ['URE_BOOTSTRAP'] = 'vnd.sun.star.pathname:' + os.path.join(program, 'fundamental.ini')
    binary = os.path.join(program, 'soffice.exe')
else:
    binary = os.environ.get('SOFFICE', 'soffice')

import uno
from com.sun.star.beans import PropertyValue
from com.sun.star.connection import NoConnectException


def prop(name, value):
    p = PropertyValue()
    p.Name, p.Value = name, value
    return p


def url(path):
    if sys.version_info[0] == 2 and isinstance(path, str):
        path = path.decode(sys.getfilesystemencoding())
    return uno.systemPathToFileUrl(os.path.abspath(path))


def load(desktop, path):
    options = (prop('Hidden', True), prop('ReadOnly', True), prop('Silent', True),
               prop('MacroExecutionMode', 0), prop('UpdateDocMode', 0))
    doc = desktop.loadComponentFromURL(url(path), '_blank', 0, options)
    if not doc:
        raise RuntimeError('No se pudo abrir ' + repr(path))
    return doc


def inspect(desktop, path, pdf):
    doc = load(desktop, path)
    result = []
    try:
        if path.endswith('.xlsx'):
            doc.calculateAll()
            for tab in doc.Sheets.ElementNames:
                ws = doc.Sheets.getByName(tab)
                cursor = ws.createCursor()
                cursor.gotoEndOfUsedArea(True)
                end = cursor.RangeAddress
                if end.EndRow > 1500 or end.EndColumn > 100:
                    raise RuntimeError('Rango inesperado en ' + repr(path))
                data = ws.getCellRangeByPosition(0, 0, end.EndColumn, end.EndRow)
                errors = []
                for r, values in enumerate(data.getDataArray()):
                    for c, value in enumerate(values):
                        if value is None:
                            cell = ws.getCellByPosition(c, r)
                            if cell.Error:
                                errors.append((r+1, c+1, cell.Error, cell.String, cell.Formula))
                if errors:
                    raise RuntimeError(repr((path, tab, errors[:3])))
                result.append(data.getDataArray())
            with open(path + '.json', 'w') as stream:
                json.dump(result, stream, ensure_ascii=True)
        if pdf:
            fmt = 'calc_pdf_Export' if path.endswith('.xlsx') else 'writer_pdf_Export'
            doc.storeToURL(url(path + '.pdf'), (prop('FilterName', fmt), prop('Overwrite', True)))
    finally:
        doc.close(True)


def main():
    name = 'appcc_' + uuid.uuid4().hex
    profile = tempfile.mkdtemp(prefix='appcc-calc-')
    conn = 'pipe,name=' + name + ';urp;StarOffice.ComponentContext'
    flags = ['-headless', '-invisible', '-norestore', '-nologo', '-nodefault', '-nofirststartwizard']
    if 'openoffice' not in binary.lower():
        flags = ['-' + s for s in flags]
    args = [binary, '-env:UserInstallation=' + url(profile)] + flags + [
        ('-accept=' if 'openoffice' in binary.lower() else '--accept=') + conn]
    process = subprocess.Popen(args, creationflags=0x08000000 if sys.platform == 'win32' else 0)
    desktop = None
    try:
        ctx = uno.getComponentContext()
        resolver = ctx.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver', ctx)
        for _ in range(150):
            try:
                remote = resolver.resolve('uno:' + conn)
                break
            except NoConnectException:
                time.sleep(0.2)
        else:
            raise RuntimeError('Calc no responde en el perfil temporal')
        desktop = remote.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop', remote)
        for path in sys.argv[1:]:
            if path != '--pdf':
                inspect(desktop, path, '--pdf' in sys.argv)
                print(os.path.basename(path))
    finally:
        if desktop is not None:
            desktop.terminate()
        for _ in range(50):
            if process.poll() is not None:
                break
            time.sleep(0.1)
        if process.poll() is None:
            process.terminate()
        else:
            import shutil
            shutil.rmtree(profile, ignore_errors=True)


if __name__ == '__main__':
    main()
