'use strict';
// ===================== Harrison Okene, 2013 · the tug on a stormy sea, the capsized wreck on the seabed, the flooded upside-down bathroom =====================
// tug model in local coords: bow +x, keel at y=0 (hull bottom), deck ~ y 3.2; ~30 m long
function tugGeo(){const g=new Geo(),dk=new Geo();const HUL='#2a3a4a',RED='#a83024',WH='#eceae4',DK='#5a5a58';
  vLoft(g,[[-15,0.6,3.4,5.2,1],[-12,0.2,3.3,5.6,1],[-4,0,3.2,5.8,1],[6,0,3.3,5.6,1],[11,0.4,3.6,4.4,1],[14,1.4,4.2,2.2,1],[15.5,2.6,4.4,0.6,1]],HUL,3.5,24);
  vLoft(dk,[[-15,0.2,1.2,5.25,1],[-12,-0.1,1.0,5.65,1],[-4,-0.2,0.9,5.85,1],[6,-0.2,1.0,5.65,1],[11,0.2,1.2,4.45,1],[14,1.2,2.0,2.25,1]],RED,3.5,24);// red boot-top/antifouling
  BX(dk,[-1,3.2,0],[28,0.2,10.6],DK);for(const s of [-1,1])BX(dk,[-1,3.4,s*5.35],[28,1.0,0.18],'#b8b6b0');
  BX(g,[3,3.4,0],[9,3.2,7.4],WH);BX(g,[4,6.6,0],[6.4,2.6,6.6],WH);BX(g,[4.5,9.2,0],[5,0.3,7.2],'#4a4e54');for(let i=0;i<5;i++)BX(dk,[7.21,7.4,-2.6+i*1.3],[0.06,1.2,1.0],'#1a2a3a');for(const s of [-1,1])for(let i=0;i<4;i++)BX(dk,[1+i*1.8,4.8,s*3.71],[1.0,0.9,0.06],'#1a2a3a');
  G.cyl(g,M4.chain(M4.T(4,9.5,0),M4.S(0.18,5,0.18)),'#e8e6e0',{seg:8});BX(g,[4,12.8,0],[0.2,0.2,3],'#e8e6e0');G.cyl(g,M4.chain(M4.T(0.2,6.6,0),M4.S(0.9,2.8,0.9)),RED,{seg:16});BX(g,[0.2,9.4,0],[2,0.3,2],'#2a2a2a');
  G.cyl(dk,M4.chain(M4.T(-8,3.4,0),M4.RX(Math.PI/2),M4.S(1.0,4,1.0),M4.T(0,-0.5,0)),'#3a3e44',{seg:16});BX(dk,[-13.5,3.4,0],[1.2,1.4,1.2],'#e8b830');
  for(const s of [-1,1])for(let i=0;i<9;i++)G.cyl(dk,M4.chain(M4.T(-12+i*3,2.4,s*5.85),M4.RX(Math.PI/2),M4.S(0.45,0.5,0.45),M4.T(0,-0.5,0)),'#1a1a1a',{seg:12});// tyre fenders
  return {g,dk};}
function seaTex(){return TX.okSea=TX.okSea||cvTex(512,512,(x,w,h)=>{x.fillStyle='#1e3446';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.fillStyle=`rgba(${hash(i)>0.65?'220,235,245':'6,18,30'},${0.1+hash(i*3)*0.2})`;x.fillRect(hash(i*1.3)*w,hash(i*2.7)*h,8+hash(i*5)*40,2);}},{repeat:1});}
function sandTexO(){return TX.okSand=TX.okSand||cvTex(512,512,(x,w,h)=>{x.fillStyle='#4a5a5a';x.fillRect(0,0,w,h);speck(x,w,h,4000,['rgba(20,30,30,0.35)','rgba(160,180,170,0.25)'],2);x.strokeStyle='rgba(30,44,44,0.35)';x.lineWidth=3;for(let i=0;i<30;i++){x.beginPath();const y0=i*18;for(let k=0;k<=32;k++)x.lineTo(k*16,y0+Math.sin(k*0.8+i)*4);x.stroke();}},{repeat:1});}
// ---------- surface: the tug in heavy swell (o.roll = list angle), o.ship = dive vessel instead ----------
function buildSurf(o={}){texInit();const D=[];const sea=new Geo();
  const N=90,S=600;const Hs=(x,z)=>Math.sin(x*0.05+z*0.03)*1.3+Math.sin(x*0.11-z*0.07)*0.6+Math.sin(z*0.17+x*0.02)*0.35;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const xa=-S/2+i*S/N,xb=xa+S/N,za=-S/2+j*S/N,zb=za+S/N;const P=[[xa,za],[xb,za],[xb,zb],[xa,zb]].map(([x,z])=>[[x,Hs(x,z)*(o.calm?0.4:1),z],[0,1,0],[x*0.05,z*0.05]]);sea.quad(VI,VNI,C('#ffffff'),P[0],P[3],P[2],P[1]);}
  D.push({mesh:mesh(sea),M:M4.id(),tex:seaTex(),col:[1,1,1],spec:2.6,rim:0.1});
  if(o.tug!==false){const {g,dk}=tugGeo();const M=M4.chain(M4.T(0,o.sink??0.2,0),M4.RY(o.yaw??0.5),M4.RX(o.roll||0),M4.T(0,-1.6,0));D.push({mesh:mesh(g),M,col:[1,1,1],rim:0.3,spec:0.5});D.push({mesh:mesh(dk),M,col:[1,1,1],rim:0.3,spec:0.4});
    if(o.foam){const f=new Geo();for(let i=0;i<70;i++){const a=hash(i)*TAU,r=8+hash(i*3)*14;G.sphere(f,M4.chain(M4.T(Math.cos(a)*r*1.4,0.2,Math.sin(a)*r*0.8),M4.S(1.4+hash(i*5)*2,0.3,1+hash(i*7)*1.5)),'#f4f8fa',{su:8,sv:5});}D.push({mesh:mesh(f),M:M4.id(),col:[1,1,1],rim:0.2,spec:0.4,noShadow:1});}}
  if(o.ship){const g=new Geo();vLoft(g,[[-30,0,5,7,1],[-20,-0.5,5,8,1],[15,-0.5,5,8,1],[28,1,6,4,1],[32,3,6.5,0.8,1]],'#e8eaec',3.5,24);BX(g,[-4,5,0],[52,0.3,15],'#4a6a8a');BX(g,[14,5.3,0],[12,8,12],'#f0f0ec');BX(g,[15,13.3,0],[9,3,10],'#f0f0ec');for(let i=0;i<6;i++)BX(g,[20.1,14.5,-4+i*1.6],[0.06,1.4,1.2],'#1a2a3a');
    BX(g,[-14,5.3,0],[2,14,2],'#e8b830');BX(g,[-10,18,0],[10,1,1],'#e8b830');BX(g,[-24,5.3,4],[3,3,3],'#c83a2a');D.push({mesh:mesh(g),M:M4.chain(M4.T(o.sx??0,-1,o.sz??-40),M4.RY(0.3)),col:[1,1,1],rim:0.3,spec:0.5});}
  return {D,pts:[]};}
// ---------- seabed at 30 m: the tug upside down on the sand, rocks, sea fans ----------
function buildBed(o={}){texInit();const D=[];const sb=new Geo();G.plane(sb,M4.S(400,1,400),[1,1,1],{uv:40});D.push({mesh:mesh(sb),M:M4.id(),tex:sandTexO(),col:[1,1,1],rim:0,spec:0.2});
  const {g,dk}=tugGeo();const M=M4.chain(M4.T(0,6.2,0),M4.RY(o.yaw??0.4),M4.RX(Math.PI*0.97),M4.T(0,-3.2,0));D.push({mesh:mesh(g),M,col:[0.85,0.9,0.95],rim:0.3,spec:0.4});D.push({mesh:mesh(dk),M,col:[0.85,0.9,0.95],rim:0.3,spec:0.4});
  const r=new Geo();for(let i=0;i<50;i++){const a=hash(i*1.3)*TAU,d=14+hash(i*2.7)*60;G.sphere(r,M4.chain(M4.T(Math.cos(a)*d,0,Math.sin(a)*d),M4.S(0.6+hash(i)*2.4,0.4+hash(i*3)*1.4,0.6+hash(i*5)*2)),i%2?'#3a4a48':'#2e3c3c',{su:8,sv:6});}
  for(let i=0;i<20;i++){const a=hash(i*4.1)*TAU,d=10+hash(i*6.3)*40;const x=Math.cos(a)*d,z=Math.sin(a)*d;for(let k=0;k<6;k++)tube(r,[x,0,z],[x+(hash(i+k)-0.5)*1.5,1+hash(i*k+2)*2,z+(hash(i*3+k)-0.5)*1.5],0.06,['#a84a6a','#c8803a','#8a6aa8'][i%3],5);}
  D.push({mesh:mesh(r),M:M4.id(),col:[1,1,1],rim:0.2,spec:0.2});return {D,pts:o.lamp?[[o.lamp[0],o.lamp[1],o.lamp[2],14,[0.9,1.0,1.1]]]:[]};}
// ---------- the bathroom, upside down: tiles, toilet + sink hanging from the "ceiling", door below, water fills it, air pocket on top ----------
function tileTex(){return TX.okTile=TX.okTile||cvTex(512,512,(x,w,h)=>{x.fillStyle='#d8dcd8';x.fillRect(0,0,w,h);x.strokeStyle='#8a948e';x.lineWidth=4;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();}speck(x,w,h,1500,['rgba(60,70,60,0.2)','rgba(255,255,255,0.15)'],2);
  for(let i=0;i<30;i++){x.fillStyle=`rgba(90,80,50,${0.08+hash(i)*0.12})`;x.beginPath();x.ellipse(hash(i*3)*w,hash(i*5)*h,10+hash(i*7)*50,6+hash(i*9)*30,0,0,TAU);x.fill();}},{repeat:1});}
function buildBath(){texInit();const D=[],g=new Geo();const wl=new Geo();const Wd=2.4,Dp=2.0,Hh=2.4;// room x∈[-1.2,1.2], z∈[-1,1], y∈[0,2.4] (y=0 is the old ceiling, now the bottom)
  qd2(wl,[[-Wd/2,0,-Dp/2],[Wd/2,0,-Dp/2],[Wd/2,Hh,-Dp/2],[-Wd/2,Hh,-Dp/2]]);qd2(wl,[[-Wd/2,0,Dp/2],[-Wd/2,0,-Dp/2],[-Wd/2,Hh,-Dp/2],[-Wd/2,Hh,Dp/2]]);qd2(wl,[[Wd/2,0,-Dp/2],[Wd/2,0,Dp/2],[Wd/2,Hh,Dp/2],[Wd/2,Hh,-Dp/2]]);
  qd2(wl,[[-Wd/2,Hh,-Dp/2],[Wd/2,Hh,-Dp/2],[Wd/2,Hh,Dp/2],[-Wd/2,Hh,Dp/2]]);qd2(wl,[[-Wd/2,0,Dp/2],[Wd/2,0,Dp/2],[Wd/2,0,-Dp/2],[-Wd/2,0,-Dp/2]]);
  D.push({mesh:mesh(wl),M:M4.id(),tex:tileTex(),col:[1,1,1],rim:0.2,spec:0.6});
  // upside-down fixtures on the top surface (the old floor): toilet + sink pedestal hanging down
  const T=Hh;G.cyl(g,M4.chain(M4.T(-0.6,T-0.42,-0.55),M4.S(0.2,0.42,0.24)),'#f4f4f0',{seg:16,rt:1.3});G.sphere(g,M4.chain(M4.T(-0.6,T-0.48,-0.5),M4.S(0.24,0.1,0.3)),'#f4f4f0',{su:14,sv:8});BX(g,[-0.6,T-0.55,-0.88],[0.5,0.55,0.22],'#f4f4f0');
  G.cyl(g,M4.chain(M4.T(0.5,T-0.75,-0.85),M4.S(0.1,0.75,0.1)),'#f4f4f0',{seg:12});BX(g,[0.5,T-0.95,-0.78],[0.6,0.18,0.44],'#f4f4f0');BX(g,[0.5,T-0.82,-0.95],[0.08,0.1,0.1],'#b8bcc4');
  BX(g,[0,0.9,-0.98],[0.5,0.7,0.04],'#9aa6b0');BX(g,[0,0.88,-0.97],[0.56,0.76,0.02],'#5a5e64');// mirror (upside down)
  BX(g,[1.19,0.3,0.2],[0.04,1.9,0.8],'#7a5a3a');BX(g,[1.17,1.1,-0.12],[0.04,0.1,0.14],'#c8c8c0');// door, now hinged upside down
  G.cyl(g,M4.chain(M4.T(0,0.02,0),M4.S(0.2,0.04,0.2)),'#f4f4f0',{seg:14});// light fitting on the old ceiling, now at the bottom
  D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.3,spec:0.6});return {D,pts:[[0,2.2,0.6,4,[0.35,0.5,0.7]]]};}
function qd2(g,P){const u=vv.sub(P[1],P[0]),v=vv.sub(P[3],P[0]);const n=vv.norm(vv.cross(u,v));const lu=Math.hypot(...u)/0.8,lv=Math.hypot(...v)/0.8;const UV=[[0,0],[lu,0],[lu,lv],[0,lv]];g.quad(VI,VNI,C('#ffffff'),[P[0],n,UV[0]],[P[1],n,UV[1]],[P[2],n,UV[2]],[P[3],n,UV[3]]);const m=vv.mul(n,-1);g.quad(VI,VNI,C('#ffffff'),[P[3],m,UV[3]],[P[2],m,UV[2]],[P[1],m,UV[1]],[P[0],m,UV[0]]);}
LIGHT5.storm={sunDir:[0.4,0.35,-0.5],sunCol:[0.9,0.85,0.85],sky:[0.32,0.36,0.42],gnd:[0.12,0.16,0.2],fog:[0.36,0.4,0.46],fogD:0.004,fogH:0,skyTop:[0.12,0.14,0.2],skyHor:[0.46,0.5,0.56],skyBot:[0.2,0.24,0.3],cloud:0.85,stars:0,sunSize:3000,sunGlow:[0.2,0.2,0.2],post:{bloom:0.2,thr:1.1,sat:0.85,expo:1.05,lift:[0.02,0.025,0.035],gain:[0.96,1.0,1.06],vig:1.25,ink:1.15,inkW:2.6,inkFar:0.9}};
LIGHT5.dawnSea={sunDir:[-0.7,0.18,-0.5],sunCol:[1.9,1.3,0.9],sky:[0.5,0.5,0.56],gnd:[0.2,0.28,0.34],fog:[0.85,0.72,0.66],fogD:0.0022,fogH:0,skyTop:[0.24,0.34,0.6],skyHor:[1.0,0.72,0.52],skyBot:[0.4,0.42,0.48],cloud:0.4,stars:0,sunSize:700,sunGlow:[1.5,1.0,0.6],post:{bloom:0.35,thr:1.0,sat:1.15,expo:0.95,lift:[0.01,0.01,0.02],gain:[1.05,1.0,0.94],vig:1.1,ink:1.15,inkW:2.6,inkFar:0.9}};
LIGHT5.deep={sunDir:[0.1,1,0.2],sunCol:[0.35,0.6,0.75],sky:[0.04,0.16,0.24],gnd:[0.02,0.06,0.08],fog:[0.02,0.1,0.16],fogD:0.024,fogH:0,skyTop:[0.04,0.2,0.3],skyHor:[0.02,0.1,0.16],skyBot:[0.01,0.05,0.08],cloud:0,stars:0,sunSize:3000,sunGlow:[0,0,0],post:{bloom:0.5,thr:0.8,sat:1.1,expo:1.4,lift:[0.0,0.03,0.05],gain:[0.85,1.0,1.1],vig:1.35,ink:1.0,inkW:2.4,inkFar:0.7}};
LIGHT5.bathDark={sunDir:[0.2,-1,0.1],sunCol:[0.2,0.3,0.36],sky:[0.06,0.1,0.12],gnd:[0.02,0.04,0.05],fog:[0.02,0.05,0.07],fogD:0.02,fogH:0,skyTop:[0.02,0.04,0.05],skyHor:[0.02,0.04,0.05],skyBot:[0.01,0.02,0.03],cloud:0,stars:0,sunSize:3000,sunGlow:[0,0,0],post:{bloom:0.5,thr:0.8,sat:1.0,expo:1.6,lift:[0.01,0.025,0.035],gain:[0.9,1.0,1.08],vig:1.4,ink:1.15,inkW:2.6,inkFar:0.9}};
{const _go=getSet;getSet=function(k){const B={sea_up:()=>buildSurf({roll:0.05}),sea_roll:()=>buildSurf({roll:1.2,sink:-1.0,foam:1}),sea_down:()=>buildSurf({roll:2.7,sink:-3.0,foam:1}),sea_ship:()=>buildSurf({tug:false,ship:1,calm:1,sx:8,sz:-30}),bed:()=>buildBed({}),bedL:()=>buildBed({lamp:[6,3,9]}),bath:buildBath};
  if(B[k])return SETS[k]||(SETS[k]=B[k]());return _go(k);};}
PL.push(['o_up','sea_up','storm',[50,9,62],[0,3,0],38],['o_roll','sea_roll','storm',[50,9,62],[0,2,0],38],['o_down','sea_down','storm',[44,7,56],[0,1,0],38],
 ['o_ship','sea_ship','dawnSea',[30,4,36],[8,4,-30],46],['o_bed','bed','deep',[34,2.5,46],[0,5,0],52],['o_bedL','bedL','deep',[12,2.5,16],[2,3,0],50],['o_bath','bath','bathDark',[0,1.4,3.6],[0,1.2,0],62],['o_bathC','bath','bathDark',[0.2,1.75,2.2],[0,1.6,0],54]);
