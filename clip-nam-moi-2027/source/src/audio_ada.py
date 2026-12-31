import json,numpy as np,random
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000; BPM=126; B=60/BPM; BAR=4*B
rng=np.random.default_rng(7); random.seed(7)
L={q['k']:q for q in json.load(open('tts/lines.json'))}
gap=dict(xnkl=.12,better=.15,hook=0.0,ydkl=.12,repeat=1.1,slow=.15,why=.55,yuan=.35,yuanvi=.2,dan=.5,danvi=.2,trap=.75,cjvi=.3,cj=.1,vocab=.7,
 v1=.3,v1v=.12,v2=.35,v2v=.12,v3=.35,v3v=.12,v4=.35,v4v=.12,go=.4,bye=1.5,wish=.45,wishvi=.3,cta=.45,end=.15)
t=.25; T=[]
cnt=['c5','c4','c3','c2','c1']
for k in L:
    if k in cnt:
        if k=='c5':
            t0=t+.3; n=np.ceil((t0-BAR/2)/BAR); cs=n*BAR+BAR/2
        s=cs+cnt.index(k)*2*B
    elif k=='boom': s=cs+10*B
    else:
        s=t+gap.get(k,.25)
        g={'ydkl':4,'trap':1,'vocab':1,'v1':1,'v2':1,'v3':1,'v4':1,'end':2,'slow':1}.get(k)
        if g: s=np.ceil(s/(g*B))*g*B
    q=dict(L[k],s=round(float(s),4)); T.append(q); t=s+q['d']
END=T[-1]['s']+T[-1]['d']+4.2; END=round(END*30)/30
S={q['k']:q['s'] for q in T}
# fireworks: shared by sound and picture
FW=[]
def fw(t,x=None,y=None,r=None,c=None,v=1): FW.append(dict(t=round(t,3),x=x if x is not None else random.randint(140,940),y=y if y is not None else random.randint(260,760),r=r or random.randint(260,400),c=c if c is not None else random.randrange(6),v=v,seed=random.randrange(10**6),kind=random.randrange(3)))
a=S['ydkl']
for i,(x,y) in enumerate([(540,420),(230,330),(850,360),(400,640),(720,620)]): fw(a+i*B/2*1.0,x,y,v=1 if i==0 else .6)
for d in (0,1,2): fw(S['v3']+.1+d*B,None,None,v=.55)
fw(S['v1']+.2,v=.35)
b=S['boom']
for i in range(10): fw(b+i*B,x=[540,200,880,360,740,540,180,900,420,680][i],v=1 if i%4==0 else .6)
tt=b+10*B
while tt<END-.9:
    fw(tt,v=.75 if tt>S['end'] or tt<S['wish'] else .38); tt+=B*(2 if tt<S['wish'] else 4 if tt<S['end']-.1 else 1)
json.dump(dict(end=END,B=B,lines=T,fw=FW),open('timeline_ada.json','w'),ensure_ascii=False)
print('END',END,{k:round(v,2) for k,v in S.items()})

N=int(END*SR); mus=np.zeros((N,2)); sfx=np.zeros((N,2)); voc=np.zeros(N)
def add(buf,t,x,g=1,p=0):
    i=int(t*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; buf[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2)*1.2; buf[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)*1.2
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def tm(d): return np.arange(int(d*SR))/SR
from functools import lru_cache
@lru_cache(None)
def tranh(f,d=1.4):   # zither pluck: harmonics decaying, with a bend into the note and a wavering tail
    t=tm(d); bend=1-.035*np.exp(-t*38)+.006*np.sin(2*np.pi*5.6*t)*np.clip((t-.18)*4,0,1)
    ph=2*np.pi*np.cumsum(f*bend)/SR; x=0
    for h in range(1,15): x=x+np.sin(ph*h*(1+.00018*h*h))*np.sin(np.pi*h*.13)/h*np.exp(-t*(2.2+h*1.05))
    x[:240]*=np.linspace(0,1,240); n=rng.normal(size=len(t))*np.exp(-t*220)*.12
    return x*1.4+n
@lru_cache(None)
def flute(f,d):
    t=tm(d+.08); vib=1+.007*np.sin(2*np.pi*5.4*t)*np.clip(t*4,0,1)-.03*np.exp(-t*30); ph=2*np.pi*np.cumsum(f*vib)/SR
    x=np.sin(ph)+.32*np.sin(2*ph)+.12*np.sin(3*ph)+bp(rng.normal(size=len(t)),f*.9,min(f*2.6,9000))*.12
    return x*np.clip(t/.035,0,1)*np.clip((d+.08-t)/.08,0,1)
def drum(f=62,d=.5): t=tm(d); return np.sin(2*np.pi*(f*t+ 3.2*(1-np.exp(-t*26))))*np.exp(-t*7)+lp(rng.normal(size=len(t)),900)*np.exp(-t*45)*.9
def kick(): t=tm(.3); return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*34))))*np.exp(-t*12)
def rim(): t=tm(.09); return (np.sin(2*np.pi*1150*t)+.6*np.sin(2*np.pi*1780*t))*np.exp(-t*70)
def cym(d=.35): t=tm(d); return hp(sum(np.sign(np.sin(2*np.pi*f*t)) for f in (2130,3170,4210,5330,6470))*.12+rng.normal(size=len(t))*.4,3500)*np.exp(-t*4.5/d)
def hat(): t=tm(.05); return hp(rng.normal(size=len(t)),7500)*np.exp(-t*80)
def clap():
    t=tm(.2); e=sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.02 else 24)),0) for o in (0,.011,.022)); return bp(rng.normal(size=len(t)),900,3800)*e
def bass(f,d): t=tm(d); return np.tanh(1.8*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.clip((d-t)/.03,0,1)*np.exp(-t*1.5)*np.clip(t/.004,0,1)
def stab(fs,d=.2):
    t=tm(d); x=sum(2*((f*k*t)%1)-1 for f in fs for k in (.996,1,1.005)); return lp(x,3200)*np.exp(-t*13)*.12
P=[0,2,4,7,9]; hz=lambda i,o=0:293.66*2**((P[i%5]+12*(i//5+o))/12)
MEL=[[5,None,7,8,7,None,5,4],[5,None,4,2,3,None,None,None],[2,3,4,None,5,4,3,2],[3,None,4,None,2,None,None,None],
     [7,None,7,8,9,None,8,7],[8,None,7,5,4,None,None,5],[7,5,4,3,4,None,2,3],[5,None,5,None,5,None,None,None]]
ROOT=[73.42,73.42,61.74,55,73.42,49,55,73.42]
CH=[(293.7,370,440),(293.7,370,440),(246.9,293.7,370),(220,277.2,329.6),(293.7,370,440),(196,246.9,293.7),(220,277.2,329.6),(293.7,370,440)]
bar=0; drop=round(S['ydkl']/BAR); fin=round(S['boom']/BAR); voca=int(S['vocab']/BAR); last=S['end']; ck=S['go']
K,R,D1,D2,CL,H=kick(),rim(),drum(),drum(88,.35),clap(),hat()
while bar*BAR<END:
    t0=bar*BAR; m=(bar-(fin if bar>=fin else drop if bar>=drop else 0))%8
    if t0>=last+1.2*BAR: break
    build=ck<=t0+BAR*.5 and bar<fin
    big=bar>=fin or drop<=bar<drop+1
    lvl=3 if big else 2 if (voca<=bar and not build) else 1
    if bar<drop: lvl=0
    if build: bar+=1; continue
    for i,n in enumerate(MEL[m]):
        tt=t0+i*B/2
        if n is not None:
            if lvl>=1 or i%2==0: add(mus,tt,tranh(hz(n,0)),.20 if lvl==3 else .15,-.25)
            if lvl==3:
                j=i+1
                while j<8 and MEL[m][j] is None:j+=1
                add(mus,tt,flute(hz(n,1),(j-i)*B/2*.92),.10,.3); add(mus,tt,tranh(hz(n,1)),.09,-.5)
        elif lvl>=2: add(mus,tt,tranh(hz(2+(i%3),1)),.06,.5)
    for q in range(4):
        tt=t0+q*B
        if lvl>=1: add(mus,tt,K,.55 if lvl>1 else .34)
        if lvl>=2 and q%2: add(mus,tt,CL,.34)
        if lvl>=1: add(mus,tt+B/2,H,.16,.3); add(mus,tt+B/2,bass(ROOT[m]*(1 if ROOT[m]>60 else 2),B*.45),.27); 
        if lvl>=2: add(mus,tt+B/2,stab(CH[m]),.33)
    # trống lân: tùng . tùng cắc | tùng cắc cắc tùng
    for i,c in enumerate('T.tcT.ccT.tcTtcc' if lvl>=2 else 'T..c..c.T..c.cc.'):
        tt=t0+i*B/4; g={0:.5,1:.4,2:.62,3:.8}[lvl]
        if c=='T': add(mus,tt,D1,.42*g,-.15)
        if c=='t': add(mus,tt,D2,.34*g,.15)
        if c=='c': add(mus,tt,R,.16*g,.35)
    if lvl==3:
        for i in (0,3,6): add(mus,t0+i*B/2,cym(),.15,.4)
    bar+=1
# countdown build
t0=np.ceil(ck/B)*B; bt=S['boom']; i=0; tt=t0
while tt<bt-.02:
    pr=(tt-t0)/(bt-t0); add(mus,tt,D2 if i%2 else D1,.16+.38*pr,-.2+.4*(i%2)); tt+=B if pr<.4 else B/2 if pr<.75 else B/4; i+=1
r=tm(bt-t0); u=r/r[-1]; ns=rng.normal(size=len(r)); add(mus,t0,(hp(ns,2500)*u**2*.16+np.sin(2*np.pi*np.cumsum(220*2**(u*2))/SR)*u**2*.07),1)
for k in cnt: add(sfx,S[k],tranh(hz(5,0)),.35); add(sfx,S[k],drum(55,.6),.5)
# final hit
h=last+BAR*1.25
h=np.ceil(h/B)*B
for q,n in enumerate((0,2,4,5,7,9,10)): add(mus,h+q*.035,tranh(hz(n,0),1.4),.22,(q-3)/5)
add(mus,h,D1,.8); add(mus,h,cym(1.8),.3)
# sfx
def boom(v): 
    t=tm(1.5); return (lp(rng.normal(size=len(t)),320)*np.exp(-t*5)*2.6+np.sin(2*np.pi*(42*t+2*(1-np.exp(-t*18))))*np.exp(-t*6)*.8+bp(rng.normal(size=len(t)),800,5000)*np.exp(-t*26)*.5)
def crack():
    n=int(1.1*SR); x=np.zeros(n)
    for p in (rng.beta(1.6,2.6,90)*n*.95).astype(int): x[p]+=rng.uniform(.3,1)
    return hp(fftconvolve(x,rng.normal(size=160)*np.exp(-np.arange(160)/28))[:n],1800)
def whis():
    t=tm(.55); f=700+1500*(t/.55)**.7; return np.sin(2*np.pi*np.cumsum(f*(1+.01*np.sin(2*np.pi*22*t)))/SR)*np.sin(np.pi*t/.55)**.8
for f in FW:
    p=(f['x']-540)/700; add(sfx,f['t']-.55,whis(),.035*f['v'],p); add(sfx,f['t'],boom(1),.42*f['v'],p); add(sfx,f['t']+.28,crack(),.16*f['v'],p)
def pop(f=620): t=tm(.12); return np.sin(2*np.pi*(f*t+f*.9*t*t*4))*np.exp(-t*30)
def whoosh(): t=tm(.4); return bp(rng.normal(size=len(t)),500,4500)*np.sin(np.pi*t/.4)**2
def ding(): t=tm(.9); return sum(np.sin(2*np.pi*f*t)*a for f,a in((1568,1),(3136,.4),(4710,.2)))*np.exp(-t*5)
for k in ('xnkl','yuan','dan','cj','v1','v2','v3','v4'): add(sfx,S[k]-.05,pop(),.3)
for k in ('better','why','trap','vocab','bye','wish','cta'): add(sfx,S[k]-.25,whoosh(),.3)
for k in ('yuanvi','danvi','end'): add(sfx,S[k],ding(),.09)
for q in T:
    x=np.load(f"tts_ada/{q['k']}.npy").astype(float); act=np.abs(x)>.02; x=x*(.135/np.sqrt((x[act]**2).mean())); i=int(q['s']*SR); voc[i:i+len(x)]+=x[:N-i]
voc=hp(voc,85); voc=voc+bp(voc,2500,6000)*.22
env=np.abs(voc); w=int(.12*SR); env=np.clip(fftconvolve(env,np.hanning(2*w)/w,'same')/.05,0,1); duck=1-.62*env
ir=rng.normal(size=int(1.2*SR))*np.exp(-np.arange(int(1.2*SR))/SR*5); ir=hp(ir,400); ir/=np.sqrt((ir**2).sum())
wet=np.stack([fftconvolve(mus[:,c],np.roll(ir,c*700))[:N] for c in(0,1)],1); mus=mus+.16*wet
mix=mus*.62*duck[:,None]+sfx*.75*(1-.45*env)[:,None]+voc[:,None]*1.25
fade=np.clip((END-np.arange(N)/SR)/1.2,0,1); mix*=fade[:,None]; mix=np.tanh(mix*1.15)/1.05
wavfile.write('mix_raw_ada.wav',SR,(np.clip(mix,-1,1)*32767).astype(np.int16)); wavfile.write('mus_ada.wav',SR,(np.clip(mus*.7*fade[:,None],-1,1)*32767).astype(np.int16))
hop=SR//30; amp=[float(min(1,np.sqrt((voc[i:i+hop]**2).mean())/.16)) for i in range(0,N,hop)]
d=json.load(open('timeline_ada.json')); d['amp']=[round(a,2) for a in amp]; json.dump(d,open('timeline_ada.json','w'),ensure_ascii=False)
