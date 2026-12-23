import numpy as n,subprocess,json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','work'))
C=json.load(open('timeline.json'));END=C['end']
from scipy.signal import butter,sosfilt
sr=48000;N=int(END*sr);V=C['voice'];rg=n.random.default_rng(3)
v=n.zeros(N);m=n.zeros(N);fx=n.zeros(N)
def add(b,x,t):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=x
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
for k in range(len(V)):
    a=n.frombuffer(subprocess.run(f'ffmpeg -v error -i {V[k][0]} -f f32le -',shell=True,capture_output=True).stdout,'f4').copy()
    if k==0:pass
    a*=.1/n.sqrt((a[abs(a)>.01]**2).mean());add(v,a,V[k][1])
T=lambda d:n.arange(int(d*sr))/sr
t=T(.35);kick=n.sin(2*n.pi*(48*t+18*(1-n.exp(-t*30))/3))*n.exp(-t*11)
t=T(.06);hat=bp(rg.normal(size=len(t)),6000,12000)*n.exp(-t*70)
t=T(.2);clap=bp(rg.normal(size=len(t)),900,3500)*n.exp(-t*22)
bt=60/C['bpm'];notes=[65.4,82.4,55,73.4]
for i in range(int((END-1.2)/bt)):
    x=i*bt
    if i%4 in(0,2) :add(m,kick*.5,x)
    if i%4==2:add(m,clap*.35,x)
    for h in(0,.5):add(m,hat*.16,x+h*bt)
    if i%4==3:add(m,kick*.35,x+bt/2)
    t=T(bt*.9);f=notes[i//4%4];add(m,(n.sin(2*n.pi*f*t)+.35*n.sin(4*n.pi*f*t)+.15*n.sin(6*n.pi*f*t))*n.exp(-t*3)*.22*n.minimum(1,t*200),x)
def whoosh(d=.42):
    t=T(d);return bp(rg.normal(size=len(t)),500,3500)*n.sin(n.pi*t/d)**2*.3
def hit(g=.6):
    t=T(.4);return (n.sin(2*n.pi*(60*t+3*(1-n.exp(-t*25))))*n.exp(-t*9))*g
def pop():
    t=T(.1);return n.sin(2*n.pi*(700*t+900*t*t))*n.exp(-t*35)*.22
for s in C['whoosh']:add(fx,whoosh(),s-.21)
for s in C['hits']:add(fx,hit(),s)
for s in C['pops']:add(fx,pop(),s)
t=T(.5);wh=n.sin(2*n.pi*2500*t+6*n.sin(2*n.pi*32*t))*n.minimum(1,t*60)*n.minimum(1,(.5-t)*20)*.09

env=n.convolve(abs(v),n.ones(9600)/9600,'same');duck=1-.55*n.clip(env/.03,0,1)
o=v+m*.42*duck+fx*.5;o[-int(.25*sr):]*=n.linspace(1,0,int(.25*sr))
o=n.tanh(o*1.1)*.9
subprocess.run(f'ffmpeg -v error -y -f f32le -ar {sr} -ac 1 -i - -af loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 -ac 2 -c:a aac -b:a 192k a.m4a',shell=True,input=o.astype('f4').tobytes(),check=True)
