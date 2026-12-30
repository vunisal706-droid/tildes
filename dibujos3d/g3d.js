/* ══ Dibujo nuevo (dic 2026). La lógica del juego está arriba y no cambia: aquí solo se pinta y se oye ══ */
(function(){
const $=i=>document.getElementById(i),CONT=$('game-container'),QUIETO=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// ── Pantalla completa: 700 puntos de alto y el ancho que dé la pantalla ──
let W=1244,H=700,esc=1,AX=172,AY=30,sucio=true;
function mide(){const w=innerWidth,h=innerHeight;W=Math.round(Math.max(900,Math.min(1500,700*w/h)));esc=Math.min(w/W,h/H);AX=Math.round((W-900)/2);CONT.style.width=W+'px';CONT.classList.toggle('estrecho',W<1130);CONT.style.setProperty('--m',Math.round(68/esc)+'px');CONT.style.transform='scale('+esc+') translate(-50%,-50%)';const c=$('g3d');const d=Math.min(devicePixelRatio||1,2)*esc*cal;let pw=W*d,ph=H*d;const t=Math.sqrt(Math.min(1,1920*1080/(pw*ph)));pw=Math.round(pw*t);ph=Math.round(ph*t);if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}sucio=true}
let cal=1;
// ── Imágenes ──
const IM={},N=['capi','tilde','lapiz','premios','libro','escal','acento','fondo0','fondo1','fondo2','fondo3','fondo4','p0','p1','p2','p3','p4','s0','s1','s2','s3','s4'];let ok=0;
N.forEach(n=>{const i=new Image();i.onload=()=>{IM[n]=i;if(++ok===N.length&&!/[?&]clasico/.test(location.search)){document.body.classList.add('g3d');sucio=true}};i.src='img/'+n+'.webp?v=1'});
const listo=()=>ok===N.length&&document.body.classList.contains('g3d');
// ── Escena fija: plataformas y escaleras ──
const fija=document.createElement('canvas');
const mundo=()=>Math.min(4,gameState.currentWorldIndex);
function pintaFija(){const c=$('g3d'),k=mundo();fija.width=c.width;fija.height=c.height;const x=fija.getContext('2d'),e=c.width/W;x.setTransform(e,0,0,e,0,0);x.imageSmoothingQuality='high';
 const S=IM['s'+k],P=IM['p'+k];
 ladders.forEach(l=>{const h=l.height+6;x.drawImage(IM.escal,k*80,260-Math.min(260,h*80/46),80,Math.min(260,h*80/46),AX+l.x-7,AY+l.y-6,46,h)});
 platforms.forEach((p,i)=>{if(!i){const w=1600,a=Math.floor((W-w)/2);x.drawImage(S,a,AY+p.y-33,w,148)}else{const q=p.width/800;x.save();x.translate(AX+p.x+p.width/2,0);if(i%2)x.scale(-1,1);x.drawImage(P,-420*q,AY+p.y-33,840*q,90);x.restore()}});
 // las escaleras asoman por encima de cada piso
 ladders.forEach(l=>{x.drawImage(IM.escal,k*80,0,80,28,AX+l.x-7,AY+l.y-15,46,16)});sucio=false}
// ── Partículas ──
let pt=[],temb=0,dest=0;
const chispa=(x,y,n,c,o={})=>{if(QUIETO)n=Math.min(n,4);for(let i=0;i<n;i++){const a=o.a!==undefined?o.a+(Math.random()-.5)*(o.ab||1):Math.random()*6.283,v=(o.v||150)*(.35+Math.random()*.8);pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g??240,t:0,d:(o.d||.7)*(.6+Math.random()*.6),r:(o.r||5)*(.5+Math.random()*.8),c:Array.isArray(c)?c[Math.floor(Math.random()*c.length)]:c,f:o.f||0,gi:Math.random()*6})}};
const ORO=['#fff3b0','#ffd23a','#ffb400','#ffffff'];
const AMB=[];for(let i=0;i<34;i++)AMB.push({x:Math.random(),y:Math.random(),v:.4+Math.random(),f:Math.random()*6.283,r:.5+Math.random()});
function ambiente(x,k,t){if(QUIETO)return;for(const a of AMB){let X,Y;const s=t*a.v;if(k===2){X=a.x*W+Math.sin(s*1.6+a.f)*9;Y=H-((a.y*H+s*34)%(H+40));const r=2+a.r*4;x.globalAlpha=.55;x.strokeStyle='#fff';x.lineWidth=1.4;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke();x.fillStyle='rgba(255,255,255,.22)';x.fill();x.globalAlpha=.9;x.fillStyle='#fff';x.beginPath();x.arc(X-r*.35,Y-r*.35,r*.22,0,6.283);x.fill()}
  else if(k===1){X=(a.x*W+s*16+Math.sin(s+a.f)*26)%W;Y=(a.y*H+s*20)%H;if(a.r<1){x.globalAlpha=.45+.45*Math.sin(s*3+a.f);x.fillStyle='#fff7a0';x.beginPath();x.arc(X,Y,2.2+a.r,0,6.283);x.fill()}else{x.globalAlpha=.85;x.save();x.translate(X,Y);x.rotate(Math.sin(s*2+a.f)*1.2);x.fillStyle=a.f>3?'#8fd04a':'#ffb1cf';x.beginPath();x.ellipse(0,0,5.5,2.6,0,0,6.283);x.fill();x.restore()}}
  else if(k===3){X=a.x*W;Y=a.y*H*.62;const q=Math.pow(Math.max(0,Math.sin(s*1.5+a.f)),6)*6*a.r;x.globalAlpha=.9;x.fillStyle='#fff';x.beginPath();x.moveTo(X-q,Y);x.quadraticCurveTo(X,Y,X,Y-q);x.quadraticCurveTo(X,Y,X+q,Y);x.quadraticCurveTo(X,Y,X,Y+q);x.quadraticCurveTo(X,Y,X-q,Y);x.fill()}
  else if(k===4){X=(a.x*W+Math.sin(s+a.f)*22+W)%W;Y=(a.y*H+s*24)%H;x.globalAlpha=.85;x.save();x.translate(X,Y);x.rotate(s*1.4+a.f);x.fillStyle=['#ff5f9a','#ffd21a','#4ab8ff','#7ae08a','#b07aff'][Math.floor(a.f)%5];x.fillRect(-4,-1.4,8,2.8);x.restore()}
  else{X=(a.x*W+Math.sin(s*.7+a.f)*30);Y=(a.y*H-s*7+9e4)%H;x.globalAlpha=.25+.3*Math.sin(s*2+a.f);x.fillStyle='#fff3c0';x.beginPath();x.arc(X,Y,1.4+a.r*1.3,0,6.283);x.fill()}}x.globalAlpha=1}
const halo=(x,X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,r*.1,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=a;x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.globalAlpha=1};
const sombra=(x,X,Y,r,a=.3)=>{x.globalAlpha=a;x.fillStyle='#1b1038';x.beginPath();x.ellipse(X,Y,r,r*.22,0,0,6.283);x.fill();x.globalAlpha=1};
// ── Personajes ──
const J={paso:0,sube:0,aire:0,cae:0,sq:0,x:0,golpe:0,bien:0,est:[]};let vuela=null;
function heroe(x,t,dt){const X=AX+player.x+20,Y=AY+player.y+55,suelo=player.onGround||(!player.vy&&platforms.some(p=>Math.abs(player.y+55-p.y)<6&&player.x+40>p.x&&player.x<p.x+p.width)),esca=player.onLadder&&!suelo;
 const dx=Math.min(30,Math.abs(player.x-J.x));if(suelo&&dx>.3)J.paso+=dx;J.x=player.x;if(esca&&player.vy)J.sube+=Math.abs(player.vy)*dt*60;
 if(!suelo&&!esca){J.aire+=dt;J.cae=player.vy}else{if(suelo&&J.aire>.16&&J.cae>5){J.sq=1;chispa(X-9,Y,5,'rgba(255,255,255,.85)',{a:3.4,ab:.7,v:70,g:20,r:6,d:.45});chispa(X+9,Y,5,'rgba(255,255,255,.85)',{a:-.25,ab:.7,v:70,g:20,r:6,d:.45})}J.aire=0}
 J.sq=Math.max(0,J.sq-dt*6);J.golpe=Math.max(0,J.golpe-dt);J.bien=Math.max(0,J.bien-dt);
 let f=0;const mov=Math.abs(player.vx)>.5;if(J.bien>0)f=12;else if(esca)f=13+Math.floor(J.sube/17)%2;else if(!suelo&&J.aire>.05)f=player.vy<0?10:11;else if(mov)f=2+Math.floor(J.paso/11)%8;else f=(t%3.4)<.13?1:0;
 const m=player.facingRight||esca||J.bien>0?1:-1,k=.335,re=f===0?Math.sin(t*2.4)*.012:0;let sx=1+J.sq*.13-re,sy=1-J.sq*.13+re;if(!suelo&&!esca){const e=Math.min(.09,Math.abs(player.vy)*.008);sx-=e;sy+=e}
 const pon=(X,Y,al)=>{x.globalAlpha=al;x.save();x.translate(X,Y);x.scale(m*sx,sy);x.drawImage(IM.capi,f*200,0,200,304,-96*k,-298*k,200*k,304*k);x.restore();x.globalAlpha=1};
 if(suelo)sombra(x,X,Y+1,19);
 if(gameState.activeEffects.speed&&mov){J.est.push([X,Y]);if(J.est.length>9)J.est.shift();J.est.forEach(([a,b],i)=>i%3==0&&pon(a,b,.10+.025*i))}else J.est.length=0;
 halo(x,X,Y-42,62,'rgba(255,255,255,.75)',.55);
 pon(X,Y,J.golpe>0&&Math.floor(J.golpe*9)%2&&!QUIETO?.45:1);
 if(gameState.activeEffects.shield){const r=54+Math.sin(t*4)*2,g=x.createRadialGradient(X-14,Y-62,6,X,Y-44,r);g.addColorStop(0,'rgba(255,255,255,.30)');g.addColorStop(.6,'rgba(120,200,255,.03)');g.addColorStop(1,'rgba(40,140,255,.50)');x.fillStyle=g;x.beginPath();x.arc(X,Y-44,r,0,6.283);x.fill();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.5;x.stroke()}
 if(gameState.activeEffects.magnet){x.strokeStyle='#d02a5a';x.lineWidth=3;for(let i=0;i<3;i++){const r=70-((t*60+i*24)%72);x.globalAlpha=Math.min(.6,(70-r)/60);x.beginPath();x.arc(X,Y-44,Math.max(4,r),0,6.283);x.stroke()}x.globalAlpha=1}}
function laTilde(x,t){const a=activeTilde;if(!a||gameState.collectedTilde)return;const X=AX+a.x+25,Y=AY+a.y+65,ed=(Date.now()-a.spawnTime)/1000,va=a.element&&a.element.style.opacity==='0';a.adios=va?(a.adios||0)+1/18:0;let k=Math.min(1,ed/.32);k=k<1?1-Math.pow(1-k,3)*Math.cos(k*7):1;k*=Math.max(0,1-a.adios);if(k<=0)return;
 halo(x,X,Y-38,66+Math.sin(t*5)*4,'rgba(255,240,130,.95)',.75*k);sombra(x,X,Y+1,17*k);
 const f=(a.vx>0?0:6)+Math.floor(t*(8+Math.abs(a.vx)*2))%6,q=.48*k;x.drawImage(IM.tilde,f*190,0,190,195,X-88*q,Y-189*q,190*q,195*q);
 const re=Math.max(0,1-ed*1000/a.visibleDuration),w=52;x.fillStyle='#fff';rr(x,X-w/2-2,Y-109,w+4,10,5);x.fill();x.fillStyle=re<.3?'#e8321a':'#17a34a';rr(x,X-w/2,Y-107,Math.max(5,w*re),6,3);x.fill()}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
function lapices(x,t){x.save();x.beginPath();x.rect(0,-80,W,AY+596+80);x.clip();for(const e of enemies){const X=AX+e.x+9,Y=AY+e.y+70;if(!e.fin&&Y>AY+584){e.fin=1;chispa(X,AY+580,9,['#fff','#ffd9a0','#ff9a8a'],{a:-1.57,ab:1.6,v:130,r:5,d:.5})}x.globalAlpha=.30;x.fillStyle='#fff';for(const[d,l]of[[-9,46],[0,62],[9,46]]){x.beginPath();x.moveTo(X+d-1.6,Y-86);x.lineTo(X+d+1.6,Y-86);x.lineTo(X+d-e.vx*6,Y-86-l);x.fill()}x.globalAlpha=1;x.save();x.translate(X,Y-40);x.rotate(Math.sin(t*9+e.x)*.13);x.drawImage(IM.lapiz,(Math.floor(t*5)%2)*100,0,100,200,-22.5,-49,45,90);x.restore()}x.restore()}
function meta(x,t){const p=platforms[platforms.length-1];if(!p)return;const X=AX+450,Y=AY+p.y,ab=gameState.collectedTilde||(gameState.currentWord&&gameState.currentWord.type==='diacritica');
 if(ab){x.save();x.translate(X,Y-48);x.globalAlpha=.55;for(let i=0;i<10;i++){x.rotate(6.283/10);x.save();x.rotate(t*.35);const g=x.createLinearGradient(0,0,0,-105);g.addColorStop(0,'rgba(255,235,120,.95)');g.addColorStop(1,'rgba(255,235,120,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-13,-105);x.lineTo(13,-105);x.fill();x.restore()}x.restore();x.globalAlpha=1;halo(x,X,Y-46,72,'rgba(255,250,200,1)',.9)}
 sombra(x,X,Y+1,32);const e=ab?1+Math.sin(t*5)*.03:1;x.drawImage(IM.libro,X-45*e,Y-81*e,90*e,81.4*e);
 x.font='900 17px Nunito,sans-serif';x.textAlign='center';const w=78;x.fillStyle=ab?'#ffb400':'#ffffff';rr(x,X-w/2,Y+3,w,24,12);x.fill();x.strokeStyle=ab?'#fff':'#b9a7e8';x.lineWidth=2.5;x.stroke();x.fillStyle='#2b2350';x.fillText('META',X,Y+21);
 if(ab){const b=Math.sin(t*6)*5;for(const s of[-1,1]){x.fillStyle='#ff7a00';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();const q=X+s*(76+b),y=Y-42;x.moveTo(q,y);x.lineTo(q+s*20,y-13);x.lineTo(q+s*20,y+13);x.closePath();x.stroke();x.fill()}}}
function premios(x,t){for(const p of gameState.powerups){if(!p.element||!p.element.parentNode)continue;p.t0=p.t0||t;const k=Math.min(1,(t-p.t0)/.25),X=AX+p.x+17,Y=AY+p.y+15+Math.sin(t*3.2+p.x)*4,i=['shield','speed','magnet','time'].indexOf(p.type);sombra(x,X,AY+p.y+41,15);halo(x,X,Y,44,'rgba(255,255,255,1)',.8*k);x.drawImage(IM.premios,i*130,0,130,130,X-24*k,Y-24*k,48*k,48*k)}}
let numeros=[];
// ── Bucle de pintado ──
let ult=0,lento=0,nf=0;
function pinta(ms){requestAnimationFrame(pinta);if(!listo()||!$('game-screen').classList.contains('active'))return;const t=ms/1000,dt=Math.min(.05,t-ult||.016);
 if(ult&&t-ult<.25){lento+=t-ult;if(++nf===90){if(lento/nf>.030&&cal>.55){cal*=.8;mide()}lento=nf=0}}ult=t;
 const c=$('g3d'),x=c.getContext('2d'),e=c.width/W,k=mundo();if(sucio&&platforms.length)pintaFija();
 x.setTransform(1,0,0,1,0,0);x.imageSmoothingQuality='medium';const F=IM['fondo'+k],ra=Math.max(c.width*1.03/F.width,c.height*1.02/F.height),fw=F.width*ra,fh=F.height*ra,pa=((player.x-430)/430)*-.012*c.width;x.drawImage(F,(c.width-fw)/2+pa,(c.height-fh)/2,fw,fh);
 temb=Math.max(0,temb-dt);const ts=temb>0&&!QUIETO?Math.sin(t*70)*temb*16:0;x.setTransform(e,0,0,e,ts*e,0);
 ambiente(x,k,t);if(platforms.length){x.setTransform(1,0,0,1,ts*e,0);x.drawImage(fija,0,0);x.setTransform(e,0,0,e,ts*e,0);
 meta(x,t);premios(x,t);laTilde(x,t);heroe(x,t,dt);lapices(x,t)}
 if(vuela){vuela.t+=dt/.7;const u=Math.min(1,vuela.t),b=1-Math.pow(1-u,2),X=vuela.x+(W-70-vuela.x)*b,Y=vuela.y+(95-vuela.y)*b-Math.sin(u*3.14)*60,q=.62-.34*u;halo(x,X,Y,60,'rgba(255,240,130,1)',.8*(1-u*.5));x.save();x.translate(X,Y);x.rotate(Math.sin(u*12)*.25);x.drawImage(IM.tilde,12*190,0,190,195,-95*q,-97*q,190*q,195*q);x.restore();if(Math.random()<.6)chispa(X,Y,1,ORO,{v:50,r:4,d:.5});if(u>=1)vuela=null}
 pt=pt.filter(p=>(p.t+=dt)<p.d);for(const p of pt){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=1-p.t/p.d;x.globalAlpha=Math.min(1,q*1.8);x.fillStyle=p.c;if(p.f){x.save();x.translate(p.x,p.y);x.rotate(p.gi+p.t*6);const r=p.r*1.5;x.beginPath();for(let i=0;i<10;i++){const a=i*.6283,z=i%2?r*.45:r;x.lineTo(Math.cos(a)*z,Math.sin(a)*z)}x.fill();x.restore()}else{x.beginPath();x.arc(p.x,p.y,p.r*(.4+.6*q),0,6.283);x.fill()}}x.globalAlpha=1;
 numeros=numeros.filter(n=>(n.t+=dt)<1.3);x.textAlign='center';x.lineJoin='round';for(const n of numeros){x.globalAlpha=Math.min(1,(1.3-n.t)*2.5);x.font="900 "+Math.round(44*Math.min(1,n.t*7))+"px 'Fredoka One',Nunito,sans-serif";x.lineWidth=9;x.strokeStyle='#fff';x.strokeText(n.s,n.x,n.y-n.t*60);x.fillStyle='#ff7a00';x.fillText(n.s,n.x,n.y-n.t*60)}x.globalAlpha=1;
 if(dest>0){dest-=dt;x.fillStyle='rgba(255,90,70,'+Math.max(0,dest)*.8+')';x.fillRect(0,0,W,H)}}
// ── Enganches con el juego ──
const tras=(n,f,antes)=>{const v=window[n];window[n]=function(){if(antes)antes.apply(null,arguments);const r=v.apply(this,arguments);if(f)f.apply(null,arguments);return r}};
tras('createLadders',()=>{sucio=true});
tras('createParticles',(a,b,c)=>chispa(AX+a,AY+b,c==='#9C27B0'?18:c==='#FFD54F'?22:14,c==='#FDD835'?['#ff5a4a','#fff','#ffc89a']:ORO,{v:210,r:6,f:1,d:.8}));
tras('collectTilde',null,()=>{if(activeTilde)vuela={x:AX+activeTilde.x+25,y:AY+activeTilde.y+30,t:0}});
tras('hitByEnemy',null,()=>{const X=AX+player.x+20,Y=AY+player.y+20;chispa(X,Y,16,['#fff','#ffd23a','#ff6a4a'],{v:260,r:6,f:1});temb=.28;dest=QUIETO?0:.35;J.golpe=1.1});
tras('createFloatingScore',(a,b,p)=>{numeros.push({x:AX+a+20,y:AY+b+40,s:'+'+p,t:0});chispa(AX+a+20,AY+b+20,26,ORO,{v:260,r:6,f:1,d:1});J.bien=1.1});
tras('showWorldIntro',null,()=>{$('world-intro').style.backgroundImage='url(img/fondo'+mundo()+'.webp)'});
tras('updateTilde',null,()=>{gameState.powerups=gameState.powerups.filter(p=>p.element.parentNode)});
tras('startGame',null,()=>{clearInterval(window.__pw);(window.__pws||[]).forEach(clearInterval);window.__pws=[]});
{const v=startPowerupSpawner;window.startPowerupSpawner=function(){const s=window.setInterval;window.setInterval=function(){const i=s.apply(window,arguments);(window.__pws=window.__pws||[]).push(i);return i};try{v()}finally{window.setInterval=s}}}
$('pausa-btn').onclick=e=>{e.stopPropagation();if(gameState.isPlaying&&!gameState.isPaused){playSound('click');pauseGame()}};
tras('showResults',()=>{const r=$('results-screen');if(!r.querySelector('.fig'))r.insertAdjacentHTML('beforeend','<i class="fig h"></i><i class="fig t"></i>')});
// ── Sonido: campanas, soplos y golpes sordos ──
let ruido=null;const AC=()=>audioCtx;
const camp=(f,t0,d,v)=>{const a=AC(),n=a.currentTime+t0;[[1,1],[2.01,.35],[3.02,.14]].forEach(([m,q])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v*q,n+.008);g.gain.exponentialRampToValueAtTime(.0006,n+d/m);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)})};
const aire=(f1,f2,d,v,q=1.2,t0=0)=>{const a=AC(),n=a.currentTime+t0;if(!ruido){ruido=a.createBuffer(1,a.sampleRate,a.sampleRate);const z=ruido.getChannelData(0);for(let i=0;i<z.length;i++)z[i]=Math.random()*2-1}const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=ruido;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f1,n);b.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+d*.25);g.gain.exponentialRampToValueAtTime(.0006,n+d);s.connect(b).connect(g).connect(a.destination);s.start(n);s.stop(n+d)};
const golpe=(f1,f2,d,v,t0=0)=>{const a=AC(),n=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(f1,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)};
const SON={jump(){aire(380,1500,.2,.22);golpe(230,430,.13,.09)},collect(){[784,988,1175,1568].forEach((f,i)=>camp(f,i*.07,.6,.13))},correct(){[523,659,784,1047].forEach((f,i)=>camp(f,i*.09,.7,.14))},wrong(){golpe(240,130,.26,.2);golpe(190,95,.34,.18,.17)},hit(){golpe(170,50,.24,.45);aire(900,200,.16,.35,.8)},click(){golpe(620,410,.06,.14)},appear(){aire(600,2600,.22,.1,2);camp(1319,.05,.35,.05)},disappear(){aire(1900,500,.2,.09,2)},levelup(){[523,659,784,1047,1319].forEach((f,i)=>camp(f,i*.11,.9,.13))},walk(){aire(260,150,.06,.07,.9)},powerup(){aire(400,2200,.28,.12);[659,880,1319].forEach((f,i)=>camp(f,.05+i*.08,.6,.12))},combo(){[1047,1319,1568,2093].forEach((f,i)=>camp(f,i*.05,.45,.09))}};
window.playSound=function(k){if(!soundEnabled)return;try{initAudio();if(audioCtx&&SON[k])SON[k]()}catch(e){}};
try{if(localStorage.getItem('tildes-sonido')==='0'){soundEnabled=false;$('sound-btn').textContent='🔇'}}catch(e){}
tras('toggleSound',()=>{try{localStorage.setItem('tildes-sonido',soundEnabled?'1':'0')}catch(e){}});
// ── Teclado en menús y preguntas, y pausa al salir de la pestaña ──
document.querySelectorAll('.player-option,.mode-option').forEach(o=>{o.tabIndex=0;o.setAttribute('role','button');o.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();o.click()}})});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&gameState.isPlaying&&!gameState.isPaused)pauseGame()});
addEventListener('resize',mide);addEventListener('orientationchange',()=>setTimeout(mide,200));mide();requestAnimationFrame(pinta);
window.__g3d={mide,J};
})();
