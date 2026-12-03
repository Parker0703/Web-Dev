'use strict';
// ===================== "Build a nuclear power plant" · shots =====================
KEY.clear();['FREE','ELECTRICITY','URANIUM','NOTHING','DISAPPOINTING','WATER','NEUTRONS','SPLITTING','DOMINOES','NEVER','MELTS','MELTDOWN','CONTROL','RODS','SPONGE','CALMS','KNOB','PHONE','STEAM','TURBINE','PINWHEEL','RADIOACTIVE','LOOP','CLEAN','BURSTS','DOME','FOUR','VAPOR','SMOKE','PELLET','TON','COAL','TOWN','CONGRATULATIONS','PLANT'].forEach(k=>KEY.add(k));
const XN={};
const RODS=[];for(const x of [-1,0,1])for(const z of [-1,0,1])RODS.push([x*0.95,z*0.95]);
function rods(c,yb,o={}){const top=7.2;RODS.slice().sort((a,b)=>pp([b[0],0,b[1]]).w-pp([a[0],0,a[1]]).w).forEach(([x,z])=>box3(c,[x,yb,z],[0.34,top-yb,0.34],o.col||'#7a8088',{lw:1.6}));}
// ---------- chain reaction (close-up, inside the water) ----------
const ATOMS=[];{let s=7;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let i=0;i<70;i++){let x,y,ok;let tries=0;do{x=80+R()*920;y=300+R()*1300;ok=ATOMS.every(a=>Math.hypot(a.x-x,a.y-y)>110);tries++;}while(!ok&&tries<60);ATOMS.push({x,y,ts:Infinity,par:null,ph:R()*6});}}
function chainPlan(t0,spd=1){const A=ATOMS.map(a=>Object.assign({},a,{ts:Infinity,par:null}));const start=A.reduce((b,a,i)=>Math.hypot(a.x-540,a.y-960)<Math.hypot(A[b].x-540,A[b].y-960)?i:b,0);A[start].ts=t0;A[start].par={x:-60,y:960};
  const Q=[start];while(Q.length){const i=Q.shift();const a=A[i];const near=A.map((b,j)=>({j,d:Math.hypot(b.x-a.x,b.y-a.y)})).filter(o=>A[o.j].ts===Infinity&&o.j!==i).sort((p,q)=>p.d-q.d).slice(0,2+(i%2));
    for(const o of near){const tt=a.ts+0.25+o.d/(520*spd);if(tt<A[o.j].ts){A[o.j].ts=tt;A[o.j].par={x:a.x,y:a.y,t:a.ts};Q.push(o.j);}}}return A;}
const PLAN1=()=>chainPlan(TW('splitting')-0.35,0.8),PLAN2=()=>chainPlan(TW('dominoes')-0.6,1.6);let _p1,_p2;
function waterBG(c,t,tint=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${lerp(14,90,tint)|0},${lerp(50,40,tint)|0},${lerp(90,30,tint)|0})`);g.addColorStop(1,`rgb(${lerp(4,40,tint)|0},${lerp(18,12,tint)|0},${lerp(40,10,tint)|0})`);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=hash(i)*W;const gg=c.createLinearGradient(x,0,x+200,H);gg.addColorStop(0,'rgba(120,200,255,0.10)');gg.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=gg;c.beginPath();c.moveTo(x-40+Math.sin(t+i)*30,0);c.lineTo(x+40+Math.sin(t+i)*30,0);c.lineTo(x+260,H);c.lineTo(x+120,H);c.fill();}c.restore();
  for(let i=0;i<40;i++){const y=((hash(i*3)*H)-t*(40+hash(i)*60)+H*10)%H;c.strokeStyle='rgba(200,235,255,0.35)';c.lineWidth=2;c.beginPath();c.arc(hash(i)*W+Math.sin(t*2+i)*10,y,3+hash(i*5)*6,0,TAU);c.stroke();}}
function atom(c,x,y,r,t,ph,hot=0){const g=c.createRadialGradient(x-r*0.35,y-r*0.35,r*0.1,x,y,r);g.addColorStop(0,'#fff6d0');g.addColorStop(0.45,hot?'#ffb040':'#9adf6a');g.addColorStop(1,hot?'#a83a10':'#2e6a2a');c.fillStyle=g;c.strokeStyle='rgba(10,20,10,0.8)';c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();
  c.strokeStyle='rgba(200,255,200,0.35)';c.lineWidth=2;for(let k=0;k<3;k++){c.save();c.translate(x,y);c.rotate(t*1.5+ph+k*1.05);c.beginPath();c.ellipse(0,0,r*1.6,r*0.5,0,0,TAU);c.stroke();c.restore();}}
function drawChain(c,t,A,o={}){let split=0;for(const a of A){const p=a.par;if(p&&t>=(p.t??a.ts-0.6)&&t<a.ts){const k=clamp((t-(p.t??a.ts-0.6))/(a.ts-(p.t??a.ts-0.6)));const x=lerp(p.x,a.x,k),y=lerp(p.y,a.y,k);
      if(o.rodX&&Math.abs(x-o.rodX(x))<0){}const absorbed=o.absorb&&o.absorb(x,y,t);if(!absorbed){c.strokeStyle='rgba(120,220,255,0.35)';c.lineWidth=3;seg(c,lerp(p.x,a.x,Math.max(0,k-0.15)),lerp(p.y,a.y,Math.max(0,k-0.15)),x,y);glowDot(c,x,y,7);}}}
  for(const a of A){const dt=t-a.ts;if(dt<0){atom(c,a.x,a.y,34,t,a.ph);continue;}split++;if(dt<1.6){const k=eo(clamp(dt/0.8));const ang=a.ph;for(const s of [-1,1]){atom(c,a.x+Math.cos(ang)*s*60*k,a.y+Math.sin(ang)*s*60*k,24,t,a.ph+s,1);}
      if(dt<0.25){glowAt(c,a.x,a.y,160,'255,230,150',1-dt/0.25);}glowAt(c,a.x,a.y,90,'255,140,60',0.5*(1-dt/1.6));}}return split;}
// ---------- shots ----------
XN.hook=(c,t,u,d)=>{if(t<TW('easy')-0.1){camAt(c,'n_y9',[7,5,-9],1.0+u*0.04,{});c.restore();cgrade(c,t,{flare:[880,560],v:0.5});const k=clamp(t/0.3);if(k>0){c.save();c.globalAlpha=k;txt(c,'FREE',540,440,120,'#ffd23f',{sw:20});txt(c,'ELECTRICITY?',540,580,110,'#fff',{sw:20});c.restore();}return;}
  camAt(c,'n_y0',[0,-0.6,-1],1.08,{});c.restore();cgrade(c,t,{v:0.4});stamp2(c,'EASY.',540,520,clamp((t-TW('easy'))/0.25),'#ffd23f');};
function stamp2(c,s,x,y,k,col,size=130){if(k<=0)return;c.save();c.translate(x,y);const sc=lerp(2,1,eo(clamp(k*1.6)));c.scale(sc,sc);c.globalAlpha=clamp(k*3);txt(c,s,0,0,size,col,{sw:size*0.18});c.restore();}
// "Dig a hole … dump in a pile of uranium."
XN.dig=(c,t,u,d)=>{const td=TW('dump')-0.1;const has=t>td+0.8;camAt(c,has?'n_y1':'n_y0',[0,-0.6,-1],1.08+u*0.03,{});
  if(t<td){for(let i=0;i<14;i++){const ph=(t*1.6+i/14)%1;const a=hash(i)*TAU;const q=pp([Math.cos(a)*1.5,-1.2+ph*4-ph*ph*4,Math.sin(a)*1.5]);c.fillStyle='#6a4a30';c.strokeStyle='#2a1a10';c.lineWidth=2;c.beginPath();c.arc(q.x+Math.cos(a)*ph*160,q.y,8+hash(i*3)*8,0,TAU);c.fill();c.stroke();}}
  else if(!has){const k=(t-td)/0.8;const base=pp([0,-1.6,0]);for(let i=0;i<40;i++){const ph=clamp(k*1.3-hash(i)*0.3);const x=base.x+(hash(i*3)-0.5)*160,y=lerp(-80,base.y,ph*ph);if(ph<1){c.fillStyle='#3a3c40';c.strokeStyle='#111';c.lineWidth=2;c.save();c.translate(x,y);c.rotate(t*6+i);c.fillRect(-9,-14,18,28);c.strokeRect(-9,-14,18,28);c.restore();}}}
  c.restore();cgrade(c,t,{v:0.4});if(has)label3x(c,t,'URANIUM',540,620,clamp((t-td-0.8)/0.3));};
function label3x(c,t,s,x,y,k,col='#9adf6a'){if(k<=0)return;c.save();c.globalAlpha=clamp(k*2);c.fillStyle='rgba(10,16,10,0.85)';c.strokeStyle=col;c.lineWidth=4;c.font='900 46px "Inter Display"';const w=c.measureText(s).width+70;c.beginPath();c.roundRect(x-w/2,y-42,w,84,42);c.fill();c.stroke();txt(c,s,x,y+2,46,col,{stroke:false,ls:4});c.restore();}
// "Nothing. It just sits there… lukewarm. Disappointing."
XN.nothing=(c,t,u,d)=>{camAt(c,'p_y1',[0,-1.2,0],1.0+u*0.03,{});c.restore();cgrade(c,t,{v:0.45});gauge(c,820,560,130,0.18+Math.sin(t*2)*0.005,'22°C');
  const k=clamp((t-TW('disappointing')+0.1)/0.3);if(k>0){c.save();c.globalAlpha=k;txt(c,'...',540,420,120,'#fff',{sw:16});c.restore();}
  for(let i=0;i<3;i++){const ph=(t*0.4+i/3)%1;c.save();c.globalAlpha=0.5*(1-ph);c.filter='blur(3px)';c.fillStyle='#fff';c.beginPath();c.arc(500+i*40+Math.sin(t+i)*10,1050-ph*120,8+ph*10,0,TAU);c.fill();c.restore();}};
// "So you flood the hole with water."
XN.flood=(c,t,u,d)=>{camAt(c,'p_y1',[0,-1.2,0],1.0+u*0.02,{});const lv=eo(clamp(u/1.6));pitWater(c,t,lv);
  const hose=pp([-2.4,0.6,2.6]);const tip=pp([-1.2,-0.4,0.6]);if(u<1.8){c.save();c.strokeStyle='rgba(140,200,255,0.75)';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(hose.x,hose.y);c.quadraticCurveTo((hose.x+tip.x)/2,hose.y-60,tip.x,tip.y);c.stroke();c.strokeStyle='rgba(255,255,255,0.5)';c.lineWidth=8;c.stroke();c.restore();}
  c.restore();cgrade(c,t,{v:0.45});};
// "The water slows down stray neutrons, and suddenly atoms start splitting…"
XN.chain1=(c,t,u,d)=>{waterBG(c,t,0);_p1=_p1||PLAN1();const ts=TW('slows');if(t<TW('splitting')-0.4){for(let i=0;i<4;i++){const k=clamp((t-ts-i*0.3)/1.2);const sp=lerp(1,0.25,eo(k));const x=((t*sp*500+i*300)%1300)-100,y=500+i*230;c.strokeStyle='rgba(120,220,255,0.5)';c.lineWidth=4;seg(c,x-120*sp,y,x,y);glowDot(c,x,y,9);}
    for(const a of ATOMS)atom(c,a.x,a.y,34,t,a.ph);label3x(c,t,'SLOW NEUTRONS',540,420,clamp((t-ts)/0.3),'#8ad8ff');}
  else{const n=drawChain(c,t,_p1);if(n>0){txt(c,'SPLIT: '+n,540,420,64,'#ffd23f',{sw:12});}}cgrade(c,t,{v:0.55});};
// "Dominoes. Except these dominoes… never stop." → it gets hotter
XN.chain2=(c,t,u,d)=>{_p2=_p2||PLAN2();const heat=clamp((t-TW('never'))/1.8);waterBG(c,t,heat*0.8);const n=drawChain(c,t,_p2);if(t>TW('never')){glowAt(c,540,960,900,'255,150,60',0.45*heat);}
  txt(c,'SPLIT: '+n,540,420,64,n>50?'#ff6a3a':'#ffd23f',{sw:12});cgrade(c,t,{v:0.55});};
// "It gets hotter and hotter, until the uranium melts into a glowing puddle." → "Congratulations, that's a meltdown."
XN.melt=(c,t,u,d)=>{const tm=TW('melts')-0.2;const m=clamp((t-tm)/1.2);const hot=clamp(u/2.4);camAt(c,'p_y1',[0,-1.2,0],1.0+u*0.03,dzSh(t,m*5));
  if(m<1)pitWater(c,t,1-m*0.7,{hot,boil:hot});const ctr=pp([0,-1.9,0]);if(m>0){c.save();const R=lerp(80,250,eo(m));const g=c.createRadialGradient(ctr.x,ctr.y,10,ctr.x,ctr.y,R);g.addColorStop(0,'#fff6c0');g.addColorStop(0.3,'#ffb030');g.addColorStop(0.75,'#e04a10');g.addColorStop(1,'rgba(160,20,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(ctr.x,ctr.y,R*1.4,R*0.55,0,0,TAU);c.fill();c.restore();glowAt(c,ctr.x,ctr.y-80,700,'255,120,40',0.5*m);}
  steamPuffs(c,t,ctr.x,ctr.y-60,1.6,14,0.4*hot+0.2*m);c.restore();heatHaze(c,t,540,1000,700,600,hot);cgrade(c,t,{tint:`rgba(${lerp(40,140,hot)|0},40,20,0.35)`,v:0.6});gauge(c,820,560,130,lerp(0.3,1,hot)+Math.sin(t*30)*0.01*m,Math.round(lerp(60,2800,hot))+'°C');
  if(t>LT(7)-0.1){if(Math.sin(t*12)>0){c.fillStyle='rgba(255,30,20,0.18)';c.fillRect(0,0,W,H);}stamp2(c,'MELTDOWN',540,440,clamp((t-TW('meltdown'))/0.25),'#ff3a2a',120);}};
// "So you jam in control rods." → "They swallow neutrons like a sponge." → "Push them in, it calms down."
XN.rodsIn=(c,t,u,d)=>{camAt(c,'p_y4',[0,-1.2,0],0.92,dzSh(t,u<0.6?u*14:0));const k=eio(clamp((t-TW('jam'))/0.6));pitWater(c,t,1,{hot:1-k*0.6,boil:1-k});rods(c,lerp(6.4,-1.8,k));const ctr=pp([0,-1.9,0]);glowAt(c,ctr.x,ctr.y-80,700,'255,120,40',0.5*(1-k*0.7));c.restore();cgrade(c,t,{v:0.5});label3x(c,t,'CONTROL RODS',540,420,clamp((t-TW('control'))/0.3),'#c8d4e0');};
XN.sponge=(c,t,u,d)=>{waterBG(c,t,0.15);const rx=[300,540,780];for(const x of rx){const g=c.createLinearGradient(x-40,0,x+40,0);g.addColorStop(0,'#4a5058');g.addColorStop(0.5,'#c8ccd2');g.addColorStop(1,'#4a5058');c.fillStyle=g;c.strokeStyle='#111';c.lineWidth=4;c.fillRect(x-40,-20,80,lerp(400,H+40,eo(clamp(u/0.5))));c.strokeRect(x-40,-20,80,lerp(400,H+40,eo(clamp(u/0.5))));}
  for(let i=0;i<16;i++){const y=320+i*90;const ph=(t*0.9+hash(i))%1;const side=i%2?1:-1;const xs=side>0?-40:W+40;const tx=rx[i%3];const x=lerp(xs,tx+side*-40,ph);if(ph<0.97){c.strokeStyle='rgba(120,220,255,0.4)';c.lineWidth=3;seg(c,x-side*-60,y,x,y);glowDot(c,x,y,8);}else glowAt(c,tx,y,60,'255,255,255',0.6);}
  for(const [x,y] of [[160,700],[920,1150],[420,1500],[680,520]])atom(c,x,y,30,t,x);cgrade(c,t,{v:0.55});};
XN.calm=(c,t,u,d)=>{camAt(c,'p_y4',[0,-1.2,0],0.95,{});pitWater(c,t,1,{hot:0.25});rods(c,-1.8);c.restore();cgrade(c,t,{v:0.5});gauge(c,820,560,130,lerp(1,0.4,eo(clamp(u/1.2))),Math.round(lerp(2800,300,eo(clamp(u/1.2))))+'°C');};
// "A volume knob for an atomic reaction."
XN.knob=(c,t,u,d)=>{camAt(c,'p_y4',[0,-1.2,0],0.95,{});const v=0.5+0.45*Math.sin(u*3.2);pitWater(c,t,1,{hot:v*0.8,boil:Math.max(0,v-0.6)});rods(c,lerp(-1.8,4.5,v));const ctr=pp([0,-1.9,0]);glowAt(c,ctr.x,ctr.y-80,600,'255,140,60',0.55*v);c.restore();regrade(c,'brightness(0.8)');
  c.save();c.translate(540,560);c.fillStyle='rgba(10,14,22,0.9)';c.strokeStyle='#e8eef4';c.lineWidth=5;c.beginPath();c.roundRect(-300,-150,600,300,30);c.fill();c.stroke();c.save();c.translate(-130,10);c.rotate(lerp(-2.2,2.2,v));const g=c.createRadialGradient(-20,-20,5,0,0,90);g.addColorStop(0,'#e8eaee');g.addColorStop(1,'#5a5e66');c.fillStyle=g;c.beginPath();c.arc(0,0,90,0,TAU);c.fill();c.stroke();c.fillStyle='#ff4a3a';c.fillRect(-6,-86,12,40);c.restore();
  for(let i=0;i<10;i++){c.fillStyle=i<v*10?(i>6?'#ff4a3a':'#4ade80'):'#2a3040';c.fillRect(30+i*24,40-i*8,18,30+i*8);}txt(c,'REACTOR POWER',130,-90,30,'#c8d4e0',{stroke:false,ls:3});c.restore();cgrade(c,t,{v:0.45});};
// "But a hot hole won't charge your phone."
XN.phone=(c,t,u,d)=>{camAt(c,'n_y4',[0,-0.6,-1],1.15,{});pitWater(c,t,1,{hot:0.3});rods(c,-1.8);const p=pp([2.6,0,3.2]);c.restore();cgrade(c,t,{v:0.45});
  c.save();c.strokeStyle='#111';c.lineWidth=8;c.beginPath();c.moveTo(380,860);c.quadraticCurveTo(560,1250,760,1240);c.stroke();c.restore();
  c.save();c.translate(760,1260);c.rotate(-0.12);c.fillStyle='#16181c';c.strokeStyle='#000';c.lineWidth=5;c.beginPath();c.roundRect(-90,-170,180,340,26);c.fill();c.stroke();c.fillStyle='#0e2236';c.fillRect(-76,-150,152,290);
  c.strokeStyle='#e8eef4';c.lineWidth=5;c.strokeRect(-40,-50,80,40);c.fillRect(40,-38,8,16);c.fillStyle='#ff3a2a';c.fillRect(-36,-46,8,32);txt(c,'0%',0,40,46,'#ff3a2a',{stroke:false});c.restore();
  const k=clamp((t-TW('phone')+0.1)/0.3);if(k>0){c.save();c.globalAlpha=k;c.strokeStyle='#ff3a2a';c.lineWidth=18;c.lineCap='round';seg(c,660,1120,860,1400);seg(c,860,1120,660,1400);c.restore();}};
// "So you boil water, and the steam spins a turbine, like blowing on a pinwheel." → "Electricity."
function rotor(c,t,x0,x1,r,spin){const N=7;for(let s=0;s<N;s++){const x=lerp(x0,x1,s/(N-1)),rr=lerp(r*0.6,r,s/(N-1));for(let b=0;b<10;b++){const a=spin+b*TAU/10+s*0.2;const p0=pp([x,1.9,0]),p1=pp([x,1.9+Math.cos(a)*rr,Math.sin(a)*rr]);c.strokeStyle='#d8dce0';c.lineWidth=7;seg(c,p0.x,p0.y,p1.x,p1.y);c.strokeStyle='#4a4e56';c.lineWidth=2;seg(c,p0.x,p0.y,p1.x,p1.y);}}
  const a=pp([x0-0.4,1.9,0]),b=pp([x1+0.4,1.9,0]);c.strokeStyle='#8a8e94';c.lineWidth=12;seg(c,a.x,a.y,b.x,b.y);}
XN.turbine=(c,t,u,d)=>{const ts=TW('spins')-0.2;const sp=clamp((t-ts)/1.2);camAt(c,'n_turb',[13.8,2.2,0],1.0+u*0.02,{});
  const P=[[13.2,1.9,0],[13.2,1.9+1.3,0],[17.4,1.9+0.91,0],[17.4,1.9-0.91,0],[13.2,1.9-1.3,0]].map(pp);c.save();c.fillStyle='rgba(14,18,24,0.92)';c.beginPath();const cut=(x,r)=>[pp([x,1.9+r,0.9]),pp([x,1.9-r,0.9])];const A=cut(13.3,1.25),B=cut(17.3,0.88);c.moveTo(A[0].x,A[0].y);c.lineTo(B[0].x,B[0].y);c.lineTo(B[1].x,B[1].y);c.lineTo(A[1].x,A[1].y);c.closePath();c.fill();c.strokeStyle='#e8402a';c.lineWidth=4;c.setLineDash([12,8]);c.stroke();c.setLineDash([]);c.clip();
  rotor(c,t,13.5,17.0,1.05,t*14*eo(sp)*sp);for(let i=0;i<30;i++){const ph=(t*1.2+i/30)%1;const q=pp([lerp(13.2,17.4,ph),1.9+(hash(i)-0.5)*1.6*(1-ph*0.3),(hash(i*3)-0.5)]);c.fillStyle=`rgba(240,245,255,${0.7*(1-ph)*clamp(sp*2)})`;c.beginPath();c.arc(q.x,q.y,10+ph*18,0,TAU);c.fill();}c.restore();
  const top=pp([8.6,6.9,0]);steamPuffs(c,t,top.x,top.y,1.2,10,0.5*clamp((t-TW('boil'))/0.6));c.restore();cgrade(c,t,{v:0.45});label3x(c,t,'TURBINE',540,420,clamp((t-TW('turbine'))/0.3),'#c8d4e0');
  const pk=clamp((t-TW('pinwheel')+0.2)/0.3);if(pk>0){c.save();c.globalAlpha=pk;c.translate(860,700);c.fillStyle='rgba(10,14,22,0.85)';c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(0,0,150,0,TAU);c.fill();c.stroke();c.strokeStyle='#8a5a2a';c.lineWidth=8;seg(c,0,0,0,130);c.rotate(t*10);for(let k=0;k<4;k++){c.rotate(TAU/4);c.fillStyle=['#ff4a3a','#ffd23f','#4ade80','#4a9aff'][k];c.beginPath();c.moveTo(0,0);c.lineTo(90,-10);c.lineTo(60,-80);c.closePath();c.fill();c.strokeStyle='#111';c.lineWidth=3;c.stroke();}c.restore();}};
XN.elec=(c,t,u,d)=>{camAt(c,'n_gen',[16.6,2,0],1.02+u*0.03,dzSh(t,2));const gq=pp([17.6,3.3,1.3]),wq=pp([17.6,3.3,0]);c.restore();cgrade(c,t,{v:0.5});const gx=gq.x,gy=gq.y;
  for(let i=0;i<8;i++){const a=hash(i+Math.floor(t*20))*TAU;c.strokeStyle='rgba(180,230,255,0.95)';c.lineWidth=4;c.beginPath();let x=gx,y=gy;c.moveTo(x,y);for(let k=0;k<6;k++){x+=Math.cos(a)*36+(hash(i*k+Math.floor(t*30))-0.5)*44;y+=Math.sin(a)*36+(hash(i*k*3+Math.floor(t*30))-0.5)*44;c.lineTo(x,y);}c.stroke();}glowAt(c,gx,gy,340,'150,210,255',0.6);
  c.strokeStyle='#111';c.lineWidth=7;c.beginPath();c.moveTo(gx,gy);c.quadraticCurveTo(gx+200,260,840,420);c.stroke();
  for(let k=0;k<5;k++){const ph=(t*1.2+k/5)%1;const x=lerp(gx,840,ph),y=lerp(gy,420,ph)-Math.sin(ph*Math.PI)*80;glowDot(c,x,y,9,'255,230,120');}
  c.save();c.translate(840,330);c.scale(0.8,0.8);const on=clamp(u/0.25);glowAt(c,0,0,340*on,'255,230,140',0.85*on);c.fillStyle=on>0?'#fff4c0':'#888';c.strokeStyle='#111';c.lineWidth=6;c.beginPath();c.arc(0,-20,90,0,TAU);c.fill();c.stroke();c.fillStyle='#9a9ea6';c.fillRect(-45,60,90,60);c.strokeRect(-45,60,90,60);c.restore();label3x(c,t,'GENERATOR',gx,gy+120,clamp(u/0.3),'#4ade80');};
// "One problem. The water touching the fuel is now radioactive."
const RLOOP=[[0,-0.6,1.2],[2.2,0.6,1.2],[6.2,0.6,1.2],[6.2,3.6,1.2],[7.4,3.6,0.4],[7.4,3.6,-0.4],[6.2,3.6,-1.2],[6.2,0.6,-1.2],[2.2,0.6,-1.2],[0,-0.6,-1.2]];
const BLOOP=[[8.6,6.4,0],[9.8,5.2,0.8],[12,2.4,0.8],[13.4,1.9,0],[15,1.0,-0.8],[9.8,1.0,-0.8],[8.6,1.6,0]];
XN.radio=(c,t,u,d)=>{camAt(c,'n_y6',[4,1.8,0],1.7,{});const pulse=0.5+0.5*Math.sin(t*8);flow(c,t,RLOOP,'255,80,60',1.2,14,9);const q=pp([3.5,1.4,1.2]);glowAt(c,q.x,q.y,260,'255,60,40',0.35+0.25*pulse);c.restore();cgrade(c,t,{v:0.5});
  trefoil(c,780,620,90,clamp((t-TW('radioactive')+0.2)/0.3));label3x(c,t,'RADIOACTIVE',540,420,clamp((t-TW('radioactive'))/0.3),'#ff5a4a');};
// "So you seal it in its own loop, and let it heat a second, clean one."
XN.loops=(c,t,u,d)=>{camAt(c,'n_y6',[7,2.5,-1],1.25,{});flow(c,t,RLOOP,'255,80,60',1.2,16,8);if(t>TW('second')-0.3)flow(c,t,BLOOP,'90,170,255',1.2,16,8);c.restore();cgrade(c,t,{v:0.45});
  label3x(c,t,'SEALED LOOP',300,420,clamp((t-TW('seal'))/0.3),'#ff5a4a');label3x(c,t,'CLEAN LOOP',780,560,clamp((t-TW('clean'))/0.3),'#8ad8ff');};
// "What if a pipe bursts?"
XN.burst=(c,t,u,d)=>{camAt(c,'n_y6',[4,1.8,0],1.7,dzSh(t,u>0.5?6:0));flow(c,t,RLOOP,'255,80,60',1.2,14,9);const q=pp([6.2,2.4,1.2]);if(u>0.5){for(let i=0;i<50;i++){const ph=(t*1.5+i/50)%1;const a=-0.6+(hash(i)-0.5)*1.2;c.fillStyle=`rgba(255,${120+hash(i)*100|0},90,${0.8*(1-ph)})`;c.beginPath();c.arc(q.x+Math.cos(a)*ph*420,q.y+Math.sin(a)*ph*420+ph*ph*160,4+ph*14,0,TAU);c.fill();}steamPuffs(c,t,q.x+120,q.y,1.2,10,0.5);}c.restore();
  if(u>0.5&&Math.sin(t*14)>0){c.fillStyle='rgba(255,30,20,0.18)';c.fillRect(0,0,W,H);}cgrade(c,t,{v:0.55});stamp2(c,'⚠',540,440,clamp((u-0.5)/0.2),'#ffd23f',150);};
// "You pour a concrete dome four feet thick over everything."
XN.dome=(c,t,u,d)=>{const k=clamp((t-TW('pour'))/1.6);camAt(c,'n_y6',[1,3,-2],1.15,{});c.restore();c.save();const top=lerp(H,0,eio(k));c.beginPath();c.rect(0,top,W,H-top);c.clip();camAt(c,'n_y7',[1,3,-2],1.15,{});c.restore();c.restore();
  if(k>0&&k<1){c.fillStyle='rgba(210,208,200,0.9)';c.fillRect(0,top-6,W,12);for(let i=0;i<20;i++){c.fillStyle='rgba(200,198,190,0.5)';c.beginPath();c.arc(hash(i)*W,top-hash(i*3)*40,10+hash(i*5)*20,0,TAU);c.fill();}}
  cgrade(c,t,{v:0.45});const m=clamp((t-TW('four')+0.1)/0.3);if(m>0){c.save();c.globalAlpha=m;c.strokeStyle='#ffd23f';c.lineWidth=6;seg(c,150,1080,300,1080);seg(c,150,1050,150,1110);seg(c,300,1050,300,1110);txt(c,'4 FT',225,1010,70,'#ffd23f',{sw:12});c.restore();}label3x(c,t,'CONTAINMENT DOME',540,420,clamp((t-TW('dome'))/0.3),'#e8eef4');};
// "And that giant tower? Not smoke. Just water vapor."
XN.tower=(c,t,u,d)=>{camAt(c,'n_y8w',[12,12,-20],1.15+u*0.03,{});const top=pp([13,22.4,-24]);c.restore();steamPuffs(c,t,top.x,top.y,2.6,16,0.75,0.6);cgrade(c,t,{v:0.45});
  const k1=clamp((t-TW('smoke')+0.1)/0.3);if(k1>0){c.save();c.globalAlpha=k1;txt(c,'SMOKE',540,1120,90,'#888',{sw:14});c.strokeStyle='#ff3a2a';c.lineWidth=16;c.lineCap='round';seg(c,340,1150,740,1090);c.restore();}
  label3x(c,t,'WATER VAPOR',540,1250,clamp((t-TW('vapor')+0.1)/0.3),'#8ad8ff');};
// "One pellet the size of your fingertip makes as much energy as a ton of coal."
XN.pellet=(c,t,u,d)=>{camAt(c,'n_pel',[0.7,0.3,0],1.08+u*0.03,{oy:260});const pq=pp([0.75,0.03,1.1]);const g=0.5+0.5*Math.sin(t*3);glowAt(c,pq.x,pq.y,120,'140,255,140',0.35+0.2*g);
  const m=c.getTransform();c.restore();const sx=(m.a*pq.x+m.c*pq.y+m.e)/(m.a?(c.getTransform().a||1):1);cgrade(c,t,{v:0.5});const P=new DOMPoint(pq.x,pq.y).matrixTransform(m);const ss=c.getTransform().a;const X=P.x/ss,Y=P.y/ss;
  label3x(c,t,'1 PELLET',Math.max(180,X-260),Y,clamp((t-TW('pellet')+0.1)/0.3),'#9adf6a');label3x(c,t,'1 TON OF COAL',540,560,clamp((t-TW('coal')+0.2)/0.3),'#e8eef4');
  const k=clamp((t-TW('energy')+0.1)/0.3);if(k>0){c.save();c.globalAlpha=k;txt(c,'=',540,420,140,'#ffd23f',{sw:20});c.restore();}};
// "Add power lines to the whole town." → "Congratulations. You built a nuclear power plant."
const PY=[0,1,2,3,4].map(i=>[20+i*16,12*0.84,-20-i*8]);
XN.lines=(c,t,u,d)=>{camAt(c,'n_town',[86,5,-62],1.04+u*0.03,{});const L=[0,1,2,3,4].map(i=>[20+i*16,12*0.84,-20-i*8]);c.lineWidth=4;
  for(const dz of [-1.6,1.6]){const LL=L.map(p=>[p[0],p[1],p[2]+dz]);for(let i=1;i<LL.length;i++){const a=pp(LL[i-1]),b=pp(LL[i]);if(a.w<=0.05||b.w<=0.05)continue;c.strokeStyle='rgba(20,20,24,0.9)';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2+18,b.x,b.y);c.stroke();}flow(c,t,LL.filter(p=>pp(p).w>0.05),'255,230,120',1.4,8,9);}
  for(let i=0;i<14;i++){const hx=70+hash(i)*60,hz=-60-hash(i*3)*50;const q=pp([hx,1.8,hz+3.3]);const on=clamp((t-TW('town')-0.2-i*0.07)/0.15);if(on>0&&q.w>0.05)glowAt(c,q.x,q.y,70,'255,210,120',0.95*on);}c.restore();cgrade(c,t,{v:0.5});label3x(c,t,'POWER TO THE TOWN',540,420,clamp((t-TW('town')+0.2)/0.3),'#ffd23f');};
XN.end=(c,t,u,d)=>{camAt(c,'n_y9',[7,5,-9],lerp(1.12,1.0,eo(clamp(u/2.5))),{});const top=pp([13,22.4,-24]);c.restore();steamPuffs(c,t,top.x,top.y,1.6,14,0.6,0.5);cgrade(c,t,{flare:[880,560],v:0.5});
  const k=clamp((t-TW('built')+0.1)/0.4);if(k>0){c.save();c.globalAlpha=k;txt(c,'CONGRATULATIONS',540,360,70,'#ffd23f',{sw:14,ls:4});txt(c,'YOU BUILT A',540,470,60,'#fff',{sw:12});txt(c,'NUCLEAR',540,580,110,'#fff',{sw:18});txt(c,'POWER PLANT',540,700,110,'#9adf6a',{sw:18});c.restore();}fadeB(c,(t-(END-1.7))/1.7);};
const XSEQ=[['hook',0],['dig',LT(1)-0.1],['nothing',LT(2)-0.1],['flood',LT(3)-0.1],['chain1',LT(4)-0.1],['chain2',LT(5)-0.1],['melt',LT(6)-0.1],['rodsIn',LT(8)-0.1],['sponge',LT(9)-0.1],['calm',LT(10)-0.1],['knob',LT(11)-0.1],
  ['phone',LT(12)-0.1],['turbine',LT(13)-0.1],['elec',LT(14)-0.1],['radio',LT(15)-0.1],['loops',LT(16)-0.1],['burst',LT(17)-0.1],['dome',LT(18)-0.1],['tower',LT(19)-0.1],['pellet',LT(20)-0.1],['lines',LT(21)-0.1],['end',LT(22)-0.1]];
SHOTS.length=0;XSEQ.forEach(([k,t0],i)=>{const t1=i+1<XSEQ.length?XSEQ[i+1][1]:END;SHOTS.push([t0,(c,t)=>XN[k](c,t,t-t0,t1-t0)]);});SHOTS.sort((a,b)=>a[0]-b[0]);
