"""Crea la automation «AI Chef Pro - Welcome XX» (deshabilitada) con las 10 plantillas. Uso: automation.py <lang>"""
import json, os, sys, pathlib, urllib.request, urllib.error
lang = sys.argv[1]; base = pathlib.Path(__file__).parent / lang
key = os.environ['RESEND_API_KEY']
ids = json.load(open(base / 'ids.json')); meta = {m['n']: m for m in json.load(open(base / 'meta.json'))}
out = base / 'automation.json'
if out.exists(): print('ya existe', out.read_text()); sys.exit(0)
delays = [2, 4, 3, 3, 4, 5, 5, 5, 4]
steps = [{'key': 'trigger', 'type': 'trigger', 'config': {'event_name': f'aichef.signup.{lang}'}, 'next': 'send_email_01'}]
for i in range(1, 11):
    n = f'{i:02d}'
    steps.append({'key': f'send_email_{n}', 'type': 'send_email', 'config': {'template': {'id': ids[n]},
        'from': 'AI Chef Pro <hello@news.aichef.pro>', 'subject': meta[n]['subject'], 'reply_to': 'info@aichef.pro'},
        'next': f'delay_{n}' if i < 10 else None})
    if i < 10: steps.append({'key': f'delay_{n}', 'type': 'delay', 'config': {'duration': f'{delays[i-1]} days'}, 'next': f'send_email_{i+1:02d}'})
conns = [{'from': x['key'], 'to': x['next'], 'type': 'default'} for x in steps if x.get('next')]
for x in steps: x.pop('next', None)
steps[0]['config']['trigger_type'] = 'event_received'
body = {'name': f'AI Chef Pro - Welcome {lang.upper()}', 'status': 'disabled', 'steps': steps, 'connections': conns}
req = urllib.request.Request('https://api.resend.com/automations', method='POST', data=json.dumps(body).encode(),
    headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json', 'User-Agent': 'curl/8'})
try:
    with urllib.request.urlopen(req, timeout=40) as r: t = r.read().decode(); print(r.status, t); out.write_text(t)
except urllib.error.HTTPError as e: print('ERROR', e.code, e.read().decode()[:500]); sys.exit(1)
