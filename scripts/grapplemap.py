# Lee GrappleMap.txt (dominio publico, github.com/Eelis/GrappleMap) y arma el grafo de posiciones.
import numpy as np, pickle, os
D="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
V={c:i for i,c in enumerate(D)}
MIR=[1,0,3,2,5,4,7,6,9,8,11,10,13,12,15,14,17,16,19,18,20,21,22]
def dec(s):
    n=np.array([V[c] for c in s]).reshape(-1,2); v=(n[:,0]*62+n[:,1])/1000
    p=v.reshape(2,23,3).copy(); p[:,:,0]-=2; p[:,:,2]-=2; return p
def mirror(p):
    q=p[:,MIR].copy(); q[:,:,0]*=-1; return q
def load(f):
    seqs=[];desc=[];buf='';last=False;ln=0
    for l in open(f,encoding='utf8').read().split('\n'):
        ln+=1
        if l.startswith(' '):
            if not last: seqs.append(dict(desc=desc,pos=[],line=ln-len(desc)));desc=[]
            buf+=l.strip()
            if len(buf)==276: seqs[-1]['pos'].append(dec(buf));buf=''
            last=True
        else:
            if l: desc.append(l)
            last=False
    return seqs
def rot(a):
    c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
# transform T=(swap,mir,R,off): apply -> p
def apply(T,p):
    sw,m,R,o=T
    q=p@R.T+o
    if m:q=mirror(q)
    if sw:q=q[::-1].copy()
    return q
def match(a,b,tol=.05):
    """T with apply(T,a)~b"""
    da=np.sum((a[0,22]-a[1,22])**2);db=np.sum((b[0,22]-b[1,22])**2)
    if abs(da-db)>.05:return None
    for sw in(0,1):
        b1=b[::-1] if sw else b
        for m in(0,1):
            t=mirror(b1) if m else b1
            A=a.reshape(-1,3);B=t.reshape(-1,3);ca=A.mean(0);cb=B.mean(0)
            X=A-ca;Y=B-cb
            ang=np.arctan2((X[:,2]*Y[:,0]-X[:,0]*Y[:,2]).sum(),(X[:,0]*Y[:,0]+X[:,2]*Y[:,2]).sum())
            R=rot(ang);o=cb-ca@R.T
            if np.sqrt((((A@R.T+o)-B)**2).sum(1)).max()<tol:return(sw,m,R,o)
def graph():
    if os.path.exists('/tmp/grapplemap-grafo.pkl'):return pickle.load(open('/tmp/grapplemap-grafo.pkl','rb'))
    S=load(os.environ.get('GRAPPLEMAP','GrappleMap.txt'))
    N=[dict(p=s['pos'][0],desc=s['desc']) for s in S if len(s['pos'])==1]
    E=[s for s in S if len(s['pos'])>1]
    def find(p):
        for i,n in enumerate(N):
            if match(n['p'],p) is not None:return i
        N.append(dict(p=p,desc=['?']));return len(N)-1
    for e in E:e['a']=find(e['pos'][0]);e['b']=find(e['pos'][-1])
    pickle.dump((N,E),open('/tmp/grapplemap-grafo.pkl','wb'));return N,E
if __name__=='__main__':
    N,E=graph();print(len(N),len(E))
    nm=lambda i:N[i]['desc'][0].replace('\\n',' ')
    with open('list.txt','w') as f:
        for i,e in enumerate(E):
            bi=any('bidirectional' in d for d in e['desc'])
            tags=' '.join(d[5:] for d in e['desc'] if d.startswith('tags'))
            f.write(f"{i}\t{e['a']}:{nm(e['a'])}\t--{e['desc'][0].replace(chr(92)+'n',' ')}{' <>' if bi else ''}({len(e['pos'])})-->\t{e['b']}:{nm(e['b'])}\t[{tags}]\n")
