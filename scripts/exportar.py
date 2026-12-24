"""Encadena transiciones de GrappleMap y escribe apps/web/data/tecnicas.json.

Uso: GRAPPLEMAP=ruta/GrappleMap.txt python3 scripts/exportar.py
Cada tecnica es una lista de pasos [transicion, cuadros o null] y quien la hace
(0 = figura roja de GrappleMap en el primer cuadro, 1 = la azul)."""
import json, os, numpy as np
import grapplemap as gm
AQUI = os.path.dirname(os.path.abspath(__file__))
N, E = gm.graph()
T = json.load(open(os.path.join(AQUI, 'tecnicas.json')))
out = {}
for k, t in T.items():
    F, cortes = [], [0]
    for e, n in t['pasos']:
        P = E[abs(e)]['pos'][::-1 if e < 0 else 1]  # negativo: la transicion al reves
        if F:
            M = gm.match(P[0], F[-1])
            if M is None: raise SystemExit(f'{k}: la transicion {e} no empalma')
            P = [gm.apply(M, p) for p in P][1:]
        F += P[:n] if n else P
        cortes.append(len(F) - 1)
    A = np.array(F)
    if t['yo'] == 1: A = A[:, ::-1]
    c = (A.reshape(-1, 3).min(0) + A.reshape(-1, 3).max(0)) / 2
    A[..., 0] -= c[0]; A[..., 2] -= c[2]
    out[k] = dict(cortes=cortes, cuadros=[[int(round(v * 1000)) for v in f.reshape(-1)] for f in A])
    print(k, 'cuadros', len(F), 'cortes', cortes, 'y min %.2f' % A[..., 1].min())
json.dump(out, open(os.path.join(AQUI, '../apps/web/data/tecnicas.json'), 'w'), separators=(',', ':'))

# Dilemas: un arbol por posicion. Cada tramo empalma con el final del anterior.
def tramo(pasos, desde, donde):
    F = [desde]
    for e in pasos:
        e, n = e if isinstance(e, list) else (e, None)
        P = E[abs(e)]['pos'][::-1 if e < 0 else 1]
        M = gm.match(P[0], F[-1], .09)
        if M is None: raise SystemExit(f'{donde}: la transicion {e} no empalma')
        F += [gm.apply(M, p) for p in P][1:n]
    return F
D = json.load(open(os.path.join(AQUI, 'dilemas.json')))
sal = {}
ent = lambda f: [int(round(v * 1000)) for v in f.reshape(-1)]
for k, d in D.items():
    p = N[d['inicio']]['p'].copy()
    if d['yo'] == 1: p = p[::-1].copy()
    m = p.reshape(-1, 3); c = (m.min(0) + m.max(0)) / 2; p[..., 0] -= c[0]; p[..., 2] -= c[2]
    tr = {}
    def bajar(ramas, desde, pre):
        for n, r in ramas.items():
            F = tramo(r['e'], desde, k + '/' + pre + n)
            tr[pre + n] = [ent(f) for f in F]
            bajar(r.get('r', {}), F[-1], pre + n + '/')
    bajar(d['ramas'], p, '')
    sal[k] = dict(inicio=ent(p), tramos=tr)
    print('dilema', k, {a: len(b) for a, b in tr.items()})
json.dump(sal, open(os.path.join(AQUI, '../apps/web/data/dilemas.json'), 'w'), separators=(',', ':'))
