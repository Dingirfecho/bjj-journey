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
