"""Sube las 10 plantillas de un idioma a Resend y las publica. Uso: subir.py <lang> [--dry]
Idempotente: guarda los IDs en <lang>/ids.json y actualiza si ya existen."""
import json, os, sys, time, pathlib, urllib.request, urllib.error
lang = sys.argv[1]; dry = '--dry' in sys.argv
base = pathlib.Path(__file__).parent / lang
key = os.environ['RESEND_API_KEY']
FROM = 'AI Chef Pro <hello@news.aichef.pro>'
def call(method, path, body=None):
    req = urllib.request.Request('https://api.resend.com' + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json', 'User-Agent': 'curl/8'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return r.status, json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e: return e.code, {'error': e.read().decode()[:300]}
meta = json.load(open(base / 'meta.json'))
idsf = base / 'ids.json'; ids = json.load(open(idsf)) if idsf.exists() else {}
for m in meta:
    n = m['n']; html = (base / f'{n}.html').read_text()
    assert '{{{RESEND_UNSUBSCRIBE_URL}}}' in html, f'{n}: falta enlace de baja'
    body = {'name': m['name'][:50], 'alias': f'aichef-welcome-{lang}-{n}', 'subject': m['subject'], 'from': FROM,
            'reply_to': 'info@aichef.pro', 'html': html}
    if dry: print(n, m['subject'], len(html)); continue
    if n in ids: st, r = call('PATCH', '/templates/' + ids[n], body)
    else:
        st, r = call('POST', '/templates', body)
        if st < 300: ids[n] = r['id']; json.dump(ids, open(idsf, 'w'), indent=1)
    if st >= 300: print(n, 'ERROR', st, r); sys.exit(1)
    time.sleep(0.7)
    st2, r2 = call('POST', f'/templates/{ids[n]}/publish')
    print(n, st, 'publish', st2, ids[n], '' if st2 < 300 else r2)
    time.sleep(0.7)
