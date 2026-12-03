import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100;rng=np.random.default_rng(11);END=83.5;N=int(END*SR)+SR
bus=np.zeros(N);mus=np.zeros(N)
def nz(d):return rng.standard_normal(int(d*SR))
def tt(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2):b,a=sg.butter(o,[lo/(SR/2),min(hi/(SR/2),0.99)],'band');return sg.lfilter(b,a,x)
def lp(x,f,o=2):b,a=sg.butter(o,f/(SR/2));return sg.lfilter(b,a,x)
def hp(x,f,o=2):b,a=sg.butter(o,f/(SR/2),'high');return sg.lfilter(b,a,x)
def norm(x):return x/(np.max(np.abs(x))+1e-9)
def put(t,x,g=1.0,tgt=None):
    tgt=bus if tgt is None else tgt;i=int(t*SR);n=min(len(x),len(tgt)-i)
    if n>0:tgt[i:i+n]+=x[:n]*g
def whoosh(d=0.5,lo=300,hi=3000,up=True):
    x=nz(d);n=len(x);out=np.zeros(n);bl=1024
    for s in range(0,n,bl):
        p=s/n;f=lo*(hi/lo)**(p if up else 1-p);seg=bp(x[s:s+bl],max(60,f*0.6),f*1.4,1);out[s:s+len(seg)]=seg
    return norm(out*np.sin(np.pi*np.linspace(0,1,n))**1.5)
def boom(d=1.4,f0=90,f1=35):
    t=tt(d);f=f1+(f0-f1)*np.exp(-t*6);return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3.2)+lp(nz(d),400)*np.exp(-t*14)*0.6)
def slam(d=0.35):t=tt(d);return norm(lp(nz(d),1800)*np.exp(-t*30)+np.sin(2*np.pi*75*t)*np.exp(-t*14)*1.4)
def pop(f=600,d=0.12):t=tt(d);return norm(np.sin(2*np.pi*(f+f*2*np.exp(-t*60))*t)*np.exp(-t*40))
def chime(f=880,d=1.6):t=tt(d);return norm(sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,g,k in [(1,1,3),(2.01,0.4,5),(3.0,0.25,7),(4.2,0.12,9)]))
def glitch(d=0.35):
    t=tt(d);sq=np.sign(np.sin(2*np.pi*(180+900*rng.random())*t));chop=(np.floor(t*60)%2)
    return norm((sq*0.5+bp(nz(d),800,5000)*0.8)*chop*np.exp(-t*4))
def blip(f=1200,d=0.09):t=tt(d);return norm(np.sign(np.sin(2*np.pi*f*t))*0.4*np.exp(-t*30))
def clink(f=2600,d=0.6):t=tt(d);return norm(sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,g,k in [(1,1,9),(1.51,0.7,12),(2.32,0.5,16),(3.7,0.3,20)])+hp(nz(d),4000)*np.exp(-t*90)*0.4)
def thunk(d=0.3):t=tt(d);return norm(np.sin(2*np.pi*(110*np.exp(-t*8)+50)*t)*np.exp(-t*18)+lp(nz(d),900)*np.exp(-t*40)*0.5)
def pat(d=0.08):t=tt(d);return norm(lp(nz(d),700)*np.exp(-t*60))
def splash(d=0.7):t=tt(d);return norm(bp(nz(d),900,7000)*np.exp(-t*7)*(1-np.exp(-t*200)))
def zap(d=0.9):t=tt(d);f=600+1800*(1-np.exp(-t*5));return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.5)*0.6+np.sin(2*np.pi*np.cumsum(f*1.5)/SR)*np.exp(-t*3)*0.3)
def shimmer(d=1.6,f=1200):
    t=tt(d);x=np.zeros(len(t))
    for i in range(10):
        o=i*0.07;m=t>=o;x[m]+=np.sin(2*np.pi*f*(1+i*0.12)*(t[m]-o))*np.exp(-(t[m]-o)*5)
    return norm(x)
def rumble(d=1.6):t=tt(d);return norm(lp(nz(d),160,3)*(0.6+0.4*np.sin(2*np.pi*9*t))*np.minimum(1,t/0.1)*np.minimum(1,(d-t)/0.4))
def creak(d=0.8):t=tt(d);f=120+60*np.sin(2*np.pi*3*t);return norm(bp(np.sin(2*np.pi*np.cumsum(f)/SR)*(0.6+0.4*np.sign(np.sin(2*np.pi*35*t))),150,900)*np.minimum(1,t/0.05)*np.minimum(1,(d-t)/0.2))
def page(d=0.35):t=tt(d);return norm(bp(nz(d),1500,7000)*np.exp(-t*12)*(1-np.exp(-t*120)))
import json,re
LS=json.loads(re.search(r'const L=(\[.*?\]);const END',open('data.js').read(),re.S).group(1));WS=[w for l in LS for w in l['w']]
def TW(word,near):
    return W(word,near)
def W(word,near):
    c=[w['t'] for w in WS if re.sub(r"[^a-z0-9'-]","",w['x'].lower().replace(',','')).startswith(word)];return min(c,key=lambda q:abs(q-near))
LA=lambda i:LS[i]['a']
def hash(n):
    s=np.sin(n*127.1+311.7)*43758.5453;return s-np.floor(s)
def thump(d=0.12):t=tt(d);return norm(np.sin(2*np.pi*(140*np.exp(-t*30)+60)*t)*np.exp(-t*35))
def squeak(d=0.18,f=1800):t=tt(d);ff=f*(1+0.4*np.sin(np.pi*t/d));return norm(np.sin(2*np.pi*np.cumsum(ff)/SR)*np.sin(np.pi*t/d))
def scratch(d=0.5):t=tt(d);return norm(bp(nz(d),600,4000)*np.abs(np.sin(2*np.pi*(14-10*t/d)*t))*np.exp(-t*2))
def swish(d=0.25):return whoosh(d,800,5000)
def drum(d=0.18):t=tt(d);return norm(bp(nz(d),150,2500)*np.exp(-t*28)+np.sin(2*np.pi*190*t)*np.exp(-t*30)*0.6)
def crowd(d,base,n,g,seed):
    for k in range(n):put(base+hash(k*3.1+seed)*d,thump(0.1),g*(0.5+0.5*hash(k*7+seed)))
def carrot_crunch(d=0.25):t=tt(d);return norm(hp(nz(d),2500)*(np.floor(t*40)%2)*np.exp(-t*9))
def wheels(d):t=tt(d);return norm(lp(nz(d),300)*(0.6+0.4*np.sin(2*np.pi*6*t))*np.minimum(1,t/0.2)*np.minimum(1,(d-t)/0.3))
def shot(d=0.09):t=tt(d);return norm(bp(nz(d),400,6000)*np.exp(-t*60)+np.sin(2*np.pi*90*t)*np.exp(-t*45)*0.9)
def burst(t0,dur,g=0.5,rate=9.5):
    n=int(dur*rate)
    for k in range(n):put(t0+k/rate+rng.random()*0.01,shot(),g*(0.85+0.15*rng.random()))
def crack(d=0.25):t=tt(d);return norm(bp(nz(d),1500,8000)*np.exp(-t*40)+np.sin(2*np.pi*300*t)*np.exp(-t*30)*0.3)
def ping(f=2400,d=0.4):t=tt(d);ff=f*(1-0.3*t/d);return norm(np.sin(2*np.pi*np.cumsum(ff)/SR)*np.exp(-t*8))
def engine(d,base=55):t=tt(d);f=base+6*np.sin(2*np.pi*0.7*t);x=sum(np.sign(np.sin(2*np.pi*np.cumsum(f*k)/SR))/k for k in (1,2,3));return norm(lp(x,600)*np.minimum(1,t/0.3)*np.minimum(1,(d-t)/0.4))
def drum(d=0.5):t=tt(d);return norm(np.sin(2*np.pi*(70+10*np.sin(2*np.pi*8*t))*t)*np.exp(-t*5)*(0.6+0.4*np.sin(2*np.pi*14*t)))
def scratch(d=0.5):t=tt(d);return norm(bp(nz(d),600,4000)*np.abs(np.sin(2*np.pi*(14-10*t/d)*t))*np.exp(-t*2))
def steps(t0,dur,n,g,seed):
    for k in range(n):put(t0+hash(k*3.1+seed)*dur,thump(0.1),g*(0.5+0.5*hash(k*7+seed)))
def tick(d=0.03):t=tt(d);return norm(np.sin(2*np.pi*2000*t)*np.exp(-t*200))
# --- SFX keyed to the voice ---
def glug(d=0.6):t=tt(d);f=120+60*np.sin(2*np.pi*3*t);return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4)*(0.6+0.4*np.sign(np.sin(2*np.pi*9*t))))
def squelch(d=0.35):t=tt(d);return norm(lp(nz(d),900)*np.exp(-t*10)*(0.5+0.5*np.sin(2*np.pi*14*t)))
def splat(d=0.25):t=tt(d);return norm(lp(nz(d),1500)*np.exp(-t*25)+np.sin(2*np.pi*80*t)*np.exp(-t*30)*0.5)
def creak2(d=1.4):t=tt(d);f=90+40*np.sin(2*np.pi*1.3*t);return norm(bp(np.sin(2*np.pi*np.cumsum(f)/SR)*(0.6+0.4*np.sign(np.sin(2*np.pi*25*t))),100,900)*np.minimum(1,t/0.1)*np.minimum(1,(d-t)/0.3))


def roar(d):t=tt(d);return norm((lp(nz(d),500,2)*0.9+bp(nz(d),700,3500)*0.5*(0.6+0.4*np.sin(2*np.pi*3.3*t)))*np.minimum(1,t/0.15)*np.minimum(1,(d-t)/0.4))
def jetroar(d):t=tt(d);return norm((lp(nz(d),300,2)+bp(nz(d),200,1200)*0.6)*np.sin(np.pi*t/d)**1.2)
def chop(d,rate=7.5):t=tt(d);env=np.abs(np.sin(np.pi*rate*t))**6;return norm(lp(nz(d),220,2)*env*np.minimum(1,t/0.2)*np.minimum(1,(d-t)/0.3))
def saw(d,f=95):t=tt(d);ff=f*(1+0.06*np.sin(2*np.pi*7*t));x=np.cumsum(ff)/SR;return norm((2*(x%1)-1)*0.6+bp(nz(d),1500,6000)*0.25)*np.minimum(1,t/0.1)*np.minimum(1,(d-t)/0.1)
def beep(f=880,d=0.18):t=tt(d);return norm(np.sign(np.sin(2*np.pi*f*t))*0.5*np.minimum(1,(d-t)/0.03))
def typer(n,t0,g):
    for k in range(n):put(t0+k*0.07+rng.random()*0.02,tick(0.02),g)
def rewind(d=1.2):t=tt(d);f=900*np.exp(-t*2.2)+80;return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+bp(nz(d),2000,6000)*0.3)*np.minimum(1,(d-t)/0.2)
def crackT(d=0.6):t=tt(d);return norm(bp(nz(d),600,6000)*np.exp(-t*7)*(np.floor(t*90)%2*0.6+0.4))


def arp(fs,step=0.07,d=0.6,g=1.0):
    out=np.zeros(int((len(fs)*step+d)*SR))
    for i,f in enumerate(fs):x=chime(f,d);i0=int(i*step*SR);out[i0:i0+len(x)]+=x
    return norm(out)
def sysping():return arp([880,1320,1760],0.05,0.5)
def lvlup():return arp([523,659,784,1047,1319],0.08,0.9)
def twang(d=0.35):t=tt(d);return norm(np.sin(2*np.pi*(220+80*np.exp(-t*30))*t)*np.exp(-t*12)+hp(nz(d),2000)*np.exp(-t*40)*0.3)
def thud(d=0.2):t=tt(d);return norm(lp(nz(d),800)*np.exp(-t*30)+np.sin(2*np.pi*90*t)*np.exp(-t*25))
def splash(d=0.8):t=tt(d);return norm(bp(nz(d),400,6000)*np.exp(-t*5)*(1-np.exp(-t*80)))
def glitchS(d=0.5):t=tt(d);x=np.sign(np.sin(2*np.pi*(300+600*rng.random())*t))*(np.floor(t*40)%2);return norm(x*0.5+bp(nz(d),1000,6000)*0.5*(np.floor(t*25)%2))
def cheer(d=1.6):t=tt(d);return norm(bp(nz(d),300,3000)*(0.6+0.4*np.sin(2*np.pi*3*t))*np.sin(np.pi*t/d))
def tickS():return tick(0.025)
def wind(d):t=tt(d);return norm(bp(nz(d),200,1200)*(0.5+0.5*np.sin(2*np.pi*0.3*t+1)))

def down(d=0.9):t=tt(d);f=900*np.exp(-t*3)+90;return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*1.5)*0.6+bp(nz(d),400,2000)*0.3*np.exp(-t*3))
def buzz(d=0.6):t=tt(d);return norm(np.sign(np.sin(2*np.pi*180*t))*0.4*(np.floor(t*10)%2)*np.exp(-t*1.5))
def whistle(d=1.6):t=tt(d);f=1800*np.exp(-t*0.9)+200;return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*0.5*np.minimum(1,t/0.1))
def alarm(d=0.25,f=1000):t=tt(d);return norm(np.sign(np.sin(2*np.pi*f*t))*0.4*np.exp(-t*6))
def thunder(d=2.2):t=tt(d);return norm(lp(nz(d),300,3)*np.exp(-t*1.4)*(1+0.6*np.sin(2*np.pi*3*t))+lp(nz(d),2500)*np.exp(-t*12)*0.6)

def splashL(d=1.6):t=tt(d);return norm(bp(nz(d),300,5000)*np.minimum(1,t/0.05)*np.exp(-t*1.2))
def pour(d):t=tt(d);return norm(bp(nz(d),200,3000)*(0.7+0.3*np.sin(2*np.pi*7*t))*np.minimum(1,t/0.1)*np.minimum(1,(d-t)/0.2))
def tink(f=2400):return clink(f,0.35)
def sizzle(d):t=tt(d);return norm(hp(nz(d),3000)*(0.5+0.5*np.abs(np.sin(2*np.pi*13*t)))*np.minimum(1,t/0.3)*np.minimum(1,(d-t)/0.3))
def hum(d,f=60):t=tt(d);return norm((np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*2*f*t))*np.minimum(1,t/0.3)*np.minimum(1,(d-t)/0.3))
def spin(d):t=tt(d);f=80+600*(1-np.exp(-t*1.5));return norm(bp(nz(d),200,4000)*0.5+np.sin(2*np.pi*np.cumsum(f)/SR)*0.4)*np.minimum(1,t/0.2)*np.minimum(1,(d-t)/0.3)
def trombone():
    out=np.zeros(int(2.4*SR))
    for i,(f,dd) in enumerate([(233,0.35),(220,0.35),(208,0.35),(196,0.9)]):t=tt(dd);x=sum(np.sin(2*np.pi*f*k*t*(1+0.01*np.sin(2*np.pi*5*t)))/k for k in range(1,6))*np.minimum(1,t/0.03)*np.exp(-t*1.2);i0=int(i*0.38*SR);out[i0:i0+len(x)]+=x
    return norm(lp(out,2500))
put(0.05,shimmer(1.4,1500),0.3);put(W('easy',1.5),slam(0.3),0.4)
for k in range(8):put(LA(1)+0.2+k*0.3,thud(0.15),0.25)
for k in range(16):put(W('dump',4.3)+0.1+k*0.05,tink(2000+k*80),0.15)
put(W('nothing',6.7),blip(500),0.15);put(W('disappointing',9.5),trombone(),0.35)
put(LA(3)+0.1,pour(2.0),0.4);put(LA(3)+1.6,splashL(1.2),0.3)
put(W('slows',14.5),whoosh(0.8,1500,300,False),0.3)
import math
for k in range(36):tt0=W('splitting',17.0)-0.3+k*0.14+(k*k)*0.001;put(tt0,pop(500+(k*37)%700,0.1),0.12+0.004*k)
put(W('dominoes',21.6),boom(1.0,80,35),0.4)
for k in range(30):put(W('dominoes',21.6)+0.6+k*0.1,pop(700+(k*53)%600,0.08),0.13)
put(LA(6),sizzle(4.4),0.35);put(LA(6)+0.5,rumble(4.0),0.45)
for k in range(6):put(W('meltdown',31.5)-0.4+k*0.35,alarm(0.25,880),0.3)
put(W('meltdown',31.5),boom(1.6,55,24),0.6)
put(W('jam',34.3),slam(0.5),0.7);put(W('jam',34.3)-0.4,whoosh(0.5,300,2500),0.35)
put(W('sponge',36.8),shimmer(1.2,900),0.2);put(W('calms',39.0),down(1.4),0.35)
for k in range(6):put(W('knob',40.8)+k*0.18,tick(0.03),0.4)
put(W('phone',44.3),blip(400),0.4);put(W('phone',44.3)+0.15,blip(300),0.4)
put(W('boil',46.0),sizzle(1.6),0.3);put(W('spins',47.5),spin(4.0),0.45);put(W('pinwheel',49.3),whoosh(0.6,600,3000),0.25)
put(LA(14),zap(0.9),0.5);put(LA(14),hum(2.0),0.25)
put(W('radioactive',54.5),glitch(0.4),0.35)
for k in range(10):put(W('radioactive',54.5)+k*0.08,tick(0.02),0.3)
put(W('seal',56.6),slam(0.3),0.35);put(W('clean',59.3),chime(880,1.0),0.25)
put(W('bursts',61.0),boom(0.8,90,40),0.5);put(W('bursts',61.0),bp(nz(1.4),1500,7000)*np.exp(-tt(1.4)*2),0.4)
put(W('pour',62.5),pour(2.0),0.35);put(W('four',63.8),slam(0.4),0.5)
put(LA(19),wind(3.0),0.25);put(W('vapor',68.0),chime(988,1.2),0.2)
put(W('pellet',70.0),chime(1319,1.0),0.25);put(W('coal',73.5),thud(0.3),0.4)
for k in range(10):put(LA(21)+0.3+k*0.12,blip(900+k*60),0.2)
put(LA(22)+0.6,lvlup(),0.45);put(W('plant',79.5),boom(1.6,60,28),0.4)
# music: quirky-curious plucks + soft kick (DIY build vibe), tense pulse during the meltdown, triumphant major at the end
hz=lambda m:440*2**((m-69)/12)
def pad(f,d):t=tt(d);x=sum(np.sin(2*np.pi*f*k*t*(1+0.002*k))/k**1.5 for k in range(1,7));return lp(x,1800)*np.minimum(1,t/0.8)*np.minimum(1,(d-t)/0.8)
def pluck(f,d=0.4):t=tt(d);return norm(sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(5+k*1.5))/k for k in range(1,6)))
def kick(d=0.3):t=tt(d);return norm(np.sin(2*np.pi*(110*np.exp(-t*18)+42)*t)*np.exp(-t*9))
def snap(d=0.1):t=tt(d);return norm(bp(nz(d),1500,6000)*np.exp(-t*40))
def groove(t0,t1,g,bpm,root,minor=False,dr=True,seed=0):
    beat=60/bpm;t=t0;i=0;ch=[0,3,7,10] if minor else [0,4,7,9]
    while t<t1-0.05:
        if i%16==0:put(t,pad(hz(root-12),beat*8.2),0.045*g,mus)
        if dr and i%4==0:put(t,kick(),0.08*g,mus)
        if dr and i%4==2:put(t,snap(),0.03*g,mus)
        if i%2==0 or hash(i+seed)>0.6:put(t,pluck(hz(root+ch[(i*3+seed)%4]+(12 if (i//4)%2 else 0)),0.35),0.03*g,mus)
        t+=beat/2;i+=1
groove(0,LA(3),0.9,108,60,seed=1);groove(LA(3),LA(6),1.0,116,57,minor=True,seed=2);groove(LA(6),LA(8),1.2,132,55,minor=True,seed=3);groove(LA(8),LA(12),0.8,100,57,seed=4);groove(LA(12),LA(19),1.0,112,60,seed=5);groove(LA(19),END,1.1,112,62,seed=6)
fadeN=int(1.7*SR);e=int((END-1.75)*SR);mus[e:e+fadeN]*=np.linspace(1,0,fadeN);mus[e+fadeN:]=0
for nm,x in [('sfx.wav',bus),('music.wav',mus)]:
    x=x/(np.max(np.abs(x))+1e-9)*0.8;wf.write(nm,SR,(x*32767).astype(np.int16))
print('ok')
