"""Encadena transiciones de GrappleMap y escribe apps/web/data/<cinturon>.json.

Uso: GRAPPLEMAP=ruta/GrappleMap.txt python3 scripts/exportar.py
Lee dos listas: tecnicas.txt y dilemas.txt (el formato está en la primera línea de cada una).
En la salida la figura 0 siempre es "vos". Corta con error si una transición no empalma."""
import json, os
import numpy as np
import grapplemap as gm

AQUI = os.path.dirname(os.path.abspath(__file__))
CINTURONES = ['blanco', 'azul', 'violeta', 'marron', 'negro']
N, E = gm.graph()

def leer(archivo):
    for l in open(os.path.join(AQUI, archivo), encoding='utf8'):
        if l.strip() and l[0] != '#': yield l.rstrip('\n').split('|')

def pasos(texto):
    """'101 1203:4 -69' -> [(101, None), (1203, 4), (-69, None)]; negativo: la transicion al reves."""
    for x in texto.split():
        e, _, n = x.partition(':')
        yield int(e), int(n) if n else None

def poses(e): return E[abs(e)]['pos'][::-1 if e < 0 else 1]

def tramo(texto, desde, donde):
    F = [desde]
    for e, n in pasos(texto):
        M = gm.match(poses(e)[0], F[-1], .09)
        if M is None: raise SystemExit(f'{donde}: la transicion {e} no empalma')
        F += [gm.apply(M, p) for p in poses(e)][1:n]
    return F

def inicio(e, rol):
    """Primera pose, con quien juega de "vos" adelante. En GrappleMap la figura 0 del nodo es la de arriba."""
    p, nodo = poses(e)[0], N[E[abs(e)]['b' if e < 0 else 'a']]['p']
    cruzada = gm.match(nodo, p)[0]
    return p[::-1].copy() if (rol == 'B') != bool(cruzada) else p.copy()

def centrar(F):
    m = np.array(F).reshape(-1, 3)
    c = (m.min(0) + m.max(0)) / 2; c[1] = 0
    return c

ent = lambda F, c=0: [[int(round(v * 1000)) for v in (f - c).reshape(-1)] for f in F]
sal = {c: dict(tecnicas={}, dilemas={}) for c in CINTURONES}

for k, cint, rol, cadena in leer('tecnicas.txt'):
    partes = cadena.split(';')
    F = [inicio(next(pasos(partes[0]))[0], rol)]; cortes = [0]
    for t in partes:
        F += tramo(t, F[-1], k)[1:]
        cortes.append(len(F) - 1)
    sal[cint]['tecnicas'][k] = dict(cortes=cortes, cuadros=ent(F, centrar(F)))

for k, cint, rol, amenaza, *cuernos in leer('dilemas.txt'):
    cuernos = [c for c in cuernos if c.strip()]
    p = inicio(next(pasos(amenaza or cuernos[0]))[0], rol)
    p -= centrar([p])
    A = tramo(amenaza, p, k)
    d = dict(inicio=ent([p])[0], tramos={})
    if amenaza: d['tramos']['a'] = ent(A)
    for letra, c in zip('bcd', cuernos): d['tramos'][letra] = ent(tramo(c, A[-1], f'{k} {letra}'))
    sal[cint]['dilemas'][k] = d

for c, d in sal.items():
    f = os.path.join(AQUI, f'../apps/web/data/{c}.json')
    json.dump(d, open(f, 'w'), separators=(',', ':'))
    print(c, len(d['tecnicas']), 'tecnicas', len(d['dilemas']), 'dilemas', os.path.getsize(f) // 1024, 'KB')
