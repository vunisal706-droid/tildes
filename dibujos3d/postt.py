import cv2,numpy as np,os,sys
from PIL import Image
src=open('/home/claude/cavg/post.py').read().split('# personajes')[0].replace("I='/home/claude/cavg/img/'","I='/home/claude/til/img/'").replace("O='/home/claude/cavernicola/img/'","O='/home/claude/g_tildes/img/'");exec(src)
def ruido(w,h,s,seed,e=1):
    r=np.random.default_rng(seed);o=np.zeros((h,w),np.float32);a=1
    for i in range(6):
        g=r.random((max(2,int(h/s*e*2**i)),max(2,int(w/s*2**i)))).astype(np.float32);o+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC);a*=.5
    return (o-o.min())/(o.max()-o.min())
def fondos():
    W,H=1720,900;yy,xx=np.mgrid[0:H,0:W].astype(np.float32);t=yy/H
    SOL=[(.5,.16),(.60,.10),(.42,-.12),(.27,.27),(.76,.16)];CS=['#fff0c8','#fff6c4','#e8fdff','#ffd0f0','#fff4d0'];LU=['#ffcf7a','#ffd98a','#ffe08a','#9ad8ff','#ffe09a'];NI=['#ffeccc','#e8f7cc','#8fdcf6','#b8a4f4','#ffe4f0']
    for i in range(5):
        c=L(f'F{i}c','RGB');ma=cv2.GaussianBlur(L(f'F{i}m','L'),(0,0),.7);dp=L(f'F{i}d','L');q=L(f'F{i}l','L')
        o=oc(dp,1-ma,[(3,.7),(9,.6)],8);o=o*(1-ma);o=cv2.min(o,np.float32([.9,.8,.7,.8,.35][i]))if 0 else np.minimum(o,[.9,.8,.6,.8,.3][i]);c=c*(1-.55*o[...,None]*np.array([.8,.95,1.05]));c=color(c,[1.25,1.22,1.25,1.3,1.35][i],[.35,.35,.35,.35,.4][i],[1.25,1.12,1.18,1.25,1.4][i])
        sx,sy=SOL[i][0]*W,SOL[i][1]*H;d=np.hypot(xx-sx,yy-sy);cs=hx(CS[i])
        if i==3: # nebulosa, estrellas y planeta con anillos
            g=np.clip(t/.62,0,1)[...,None];sky=hx('#3b2f9a')*(1-g)+hx('#c07ae0')*g;a=ruido(W,H,620,5,1.6);b=ruido(W,H,480,9,1.6);e=ruido(W,H,300,14,2)
            f=lambda n,lo,k:np.clip((n-lo)*k,0,1)[...,None];sky=1-(1-sky)*(1-f(a,.45,2.4)*hx('#ff5fc0')*.62);sky=1-(1-sky)*(1-f(b,.5,2.6)*hx('#3fb8ff')*.58);sky=1-(1-sky)*(1-f(e*a,.36,4)*hx('#ffd0a0')*.40)
            r=np.random.default_rng(3);st=np.zeros((H,W),np.float32)
            for _ in range(1100):st[r.integers(0,H),r.integers(0,W)]=r.random()**2*2.4
            st=cv2.GaussianBlur(st,(0,0),.8)*3
            for _ in range(26):
                x,y,z=r.integers(0,W),r.integers(0,int(H*.55)),r.uniform(5,13);v=np.exp(-np.hypot(xx-x,yy-y)/2.0)+.7*np.exp(-np.abs(xx-x)/z-np.abs(yy-y)/1.1)+.7*np.exp(-np.abs(yy-y)/z-np.abs(xx-x)/1.1);st+=v
            sky=np.clip(sky+np.clip(st,0,1)[...,None]*.95,0,1)
            def planeta(sky,px,py,pr,c1,c2,an,s):
                u,v=(xx-px)/pr,(yy-py)/pr;rr=np.hypot(u,v);z=np.sqrt(np.clip(1-u*u-v*v,0,1));m=np.clip((1-rr)*pr+.5,0,1);w=v+.18*u;ba=.5+.5*np.sin(w*13+ruido(W,H,260,s)*7);co=hx(c1)*(1-ba[...,None])+hx(c2)*ba[...,None];lz=np.clip(-.55*u-.55*v+.62*z,0,1);co=co*(.28+.95*lz[...,None])+np.clip((rr-.86)/.14,0,1)[...,None]*hx('#ffd8ff')*.35*lz[...,None]
                if an:
                    ca,sa=np.cos(-.32),np.sin(-.32);ru=(u*ca-v*sa);rv=(u*sa+v*ca)/.26;k=np.hypot(ru,rv);ani=np.clip((k-1.32)*18,0,1)*np.clip((2.15-k)*18,0,1)*(.62+.38*np.sin(k*46));ra=hx('#ffe2b8')*(.75+.3*np.sin(k*19))[...,None];tr=(rv<0)[...,None]
                    sky=np.where(tr,sky*(1-ani[...,None]*.9)+ra*ani[...,None]*.9,sky)
                sky=sky*(1-m[...,None])+co*m[...,None]
                if an:
                    de=(~(rv<0))[...,None];sky=np.where(de,sky*(1-ani[...,None]*.92)+ra*ani[...,None]*.92,sky)
                return np.clip(sky,0,1).astype(np.float32)
            gl=np.exp(-(np.hypot(xx-sx,yy-sy)/330)**1.4)[...,None];sky=1-(1-sky)*(1-gl*hx('#ff9ae0')*.5);sky=planeta(sky,sx,sy,118,'#ff9a5a','#ffd9a0',1,4);sky=planeta(sky,.80*W,.15*H,44,'#4ab8f0','#b8f4ff',0,7);c=c*(1-ma[...,None])+sky*ma[...,None]
        if i==4:
            nb=ruido(W,H,380,8,2.2);n2=np.clip((nb-.50)*3.4,0,1)*np.clip((.60-t)*4,0,1);bo=np.clip((cv2.GaussianBlur(n2,(0,0),16)-cv2.GaussianBlur(n2,(0,0),4))*3,0,1)[...,None];g=np.clip(t/.62,0,1)[...,None];sky=hx('#7ac4ff')*(1-g)+hx('#ffc4e2')*g;cn=hx('#fff4fa')*(.88+.16*ruido(W,H,120,3))[...,None]+bo*hx('#ffb0d8')*.25;sky=sky*(1-n2[...,None]*.85)+np.clip(cn,0,1)*n2[...,None]*.85;c=c*(1-ma[...,None])+sky*ma[...,None]
        if i==1:
            sky=c.copy();sky=1-(1-np.clip(sky,0,1))*(1-(np.exp(-(d/420)**1.2)*.8)[...,None]*cs);c=c*(1-ma[...,None])+sky*ma[...,None]
        # brillo de las luces
        h=np.clip(cv2.GaussianBlur(q,(0,0),7)*.45+cv2.GaussianBlur(q,(0,0),30)*[.55,.8,.8,.8,.8][i],0,1)[...,None];c=1-(1-np.clip(c,0,1))*(1-h*hx(LU[i])*[.42,.8,.8,.7,.7][i])
        # bruma
        ban=.55+.8*ruido(W,H,420,20+i);nv=np.clip(np.exp(-((t-[.80,.72,.62,.70,.72][i])/[.1,.1,.085,.1,.1][i])**2)*[.16,.34,.95,.30,.20][i]*ban,0,.8)[...,None];c=c*(1-nv)+nv*hx(NI[i])
        # rayos de luz
        if i in(0,1,2,4):
            ray=((q>.4).astype(np.float32) if i==0 else np.ones_like(d) if i==2 else ma)*np.exp(-(d/[900,620,1000,0,380][i])**1.3);ray=ray.astype(np.float32)
            for k in range(7):
                z=1+[.55,.7,.9,0,.4][i]/2**k;ray=(ray+cv2.warpAffine(ray,np.float32([[z,0,sx*(1-z)],[0,z,sy*(1-z)]]),(W,H)))/2
            u=np.random.default_rng(i).random(720).astype(np.float32);n=cv2.GaussianBlur(np.tile(u,3)[None],(0,0),[4,6,5,0,9][i])[0][720:1440];n=(n-n.min())/(n.max()-n.min());an=((np.arctan2(yy-sy,xx-sx)+np.pi)/(2*np.pi)*719).astype(int);ray=cv2.GaussianBlur(ray*(.2+1.1*n[an]),(0,0),2.4);c=1-(1-c)*(1-np.clip(ray*[.62,.55,.55,0,.25][i],0,.62)[...,None]*cs)
        c=cv2.GaussianBlur(np.clip(c,0,1).astype(np.float32),(0,0),[2.3,1.6,1.5,1.5,1.6][i])
        l=c.mean(-1,keepdims=True);c=l+(c-l)*1.08;hz=[.27,.10,.08,.05,.12][i];c=c*(1-hz)+hz*hx(NI[i]);v=np.hypot((xx-W/2)/W,(yy-H/2)/H);c*=(1-.20*np.clip(v-.42,0,1)*2)[...,None];c+=(np.random.default_rng(1).random((H,W,1))-.5)/255
        guarda(c,f'fondo{i}',80)
def cosas():
    for k,sa,g in(('tilde',1.25,1.35),('tildeG',1.25,1.35),('lapiz',1.2,1.25),('premios',1.35,1.5),('iconos',1.4,1.6),('libro',1.25,1.35)):guarda(ao(k,sa,.35,g,.5),k,90)
    n=L('acento');n[...,:3]=color(n[...,:3],1.25,.35,1.35);guarda(n,'acento',90)
    e=ao('escal',1.3,.35,1.4,.5);guarda(luzde(e,'escal','#35d8ff',.6,3),'escal',86)
    for i in range(5):
        for p in 'ps':
            n=ao(f'{p}{i}',[1.2,1.15,1.25,1.2,1.35][i],.35,[1.45,1.2,1.4,1.4,1.55][i],.22 if i==4 else .6)
            if i==3:n=luzde(n,f'{p}3','#48c8ff',.6,3)
            if p=='s':y=np.arange(n.shape[0])/n.shape[0];n[...,:3]*=(1-.35*np.clip((y-.3)/.7,0,1))[:,None,None]
            guarda(n,f'{p}{i}',82)
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]()
    os.system(f'du -ch {O}*.webp | sort -h | tail -40')
