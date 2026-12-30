"""Aplica o resultado da verificação contra a documentação oficial (mendix/docs) ao banco Advanced.
Entrada: data/advanced-verification-raw.json (verdict por questão) + clone de mendix/docs.
Saída: atualiza data/advanced-questions.json (sources, examNotes, active, resposta corrigida).
Uso: python scripts/apply-doc-verification.py <caminho para content/en/docs>
"""
import json, re, sys, os
DOCS = sys.argv[1]
MDN = sys.argv[2] if len(sys.argv) > 2 else None  # content/en-us do repositório mdn/content (files/en-us)
raw = {int(k): v for k, v in json.load(open('data/advanced-verification-raw.json', encoding='utf8')).items()}
data = json.load(open('data/advanced-questions.json', encoding='utf8'))
OVERRIDE_DEACTIVATE = {44}  # a doc só chega perto; "always" é forte demais para trocar a resposta

def page_info(rel, corpus='mendix'):
    if corpus == 'mdn':
        p = os.path.join(MDN, rel)
        if not os.path.exists(p): return None
        fm = re.match(r'---\n(.*?)\n---', open(p, encoding='utf8').read(4000), re.S)
        t = re.search(r'^title:\s*"?(.*?)"?\s*$', fm.group(1), re.M).group(1)
        sl = re.search(r'^slug:\s*(.*?)\s*$', fm.group(1), re.M).group(1)
        return 'MDN: ' + t, 'https://developer.mozilla.org/en-US/docs/' + sl
    p = os.path.join(DOCS, rel)
    if not os.path.exists(p): return None
    txt = open(p, encoding='utf8').read(4000)
    fm = re.match(r'---\n(.*?)\n---', txt, re.S)
    title = url = None
    if fm:
        m = re.search(r'^title:\s*"?(.*?)"?\s*$', fm.group(1), re.M); title = m.group(1) if m else None
        m = re.search(r'^url:\s*"?(.*?)"?\s*$', fm.group(1), re.M); url = m.group(1) if m else None
    if not url:
        d = rel[:-3] if rel.endswith('.md') else rel
        d = re.sub(r'/_index$', '', d)
        url = '/' + d + '/'
    return title or os.path.basename(rel), 'https://docs.mendix.com' + url

stats = {'SUPPORTED': 0, 'CORRECTED': 0, 'UNSUPPORTED': 0, 'nopage': 0}
for q in data['questions']:
    r = raw[q['externalNumber']]
    v = r['verdict']
    if q['externalNumber'] in OVERRIDE_DEACTIVATE: v = 'UNSUPPORTED'; r = dict(r, note='A documentação só indica que o retrieve por associação de objeto inalterado vai ao banco; "always" não é sustentado.')
    old = q.get('sources')
    if v in ('SUPPORTED', 'CORRECTED'):
        info = page_info(r['docPath'], r.get('corpus', 'mendix'))
        if not info: stats['nopage'] += 1; v = 'UNSUPPORTED'; r = dict(r, note='Página citada não encontrada no repositório de docs.')
    if v == 'SUPPORTED':
        title, url = info
        pre = '' if title.startswith('MDN:') else 'Mendix Docs: '
        q['sources'] = f"{pre}{title} — {url} — {r['evidence']}" + (f" | Anterior: {old}" if old else '')
        q['examNotes'] = (q['examNotes'] or '') + ' | Verificada na documentação oficial (Mendix/MDN, 2026-12-18).'
        stats['SUPPORTED'] += 1
    elif v == 'CORRECTED':
        title, url = info
        labels = [o['label'] for o in q['options']]
        newc = r['newCorrect']; assert newc in labels
        q['examNotes'] = (q['examNotes'] or '') + f" | Resposta corrigida de {q['correctOptionLabels'][0]} para {newc} após verificação na documentação (2026-12-18)."
        q['correctOptionLabels'] = [newc]
        q['sources'] = f"{'' if title.startswith('MDN:') else 'Mendix Docs: '}{title} — {url} — {r['evidence']}"
        stats['CORRECTED'] += 1
    else:
        q['active'] = False
        q['examNotes'] = (q['examNotes'] or '') + f" | DESATIVADA: sem respaldo na documentação oficial. {r.get('note','')}".rstrip()
        stats['UNSUPPORTED'] += 1
json.dump(data, open('data/advanced-questions.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(stats)
