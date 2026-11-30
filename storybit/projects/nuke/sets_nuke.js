'use strict';
// ===================== "Build a nuclear power plant" · one backyard that grows into a plant =====================
// world: pit centred at origin (r 3.2, 2.4 deep), house behind (-z), plant parts added to the right (+x) and back
function grassTex(){return TX.ngrass=TX.ngrass||cvTex(512,512,(x,w,h)=>{x.fillStyle='#5f8a3a';x.fillRect(0,0,w,h);speck(x,w,h,6000,['rgba(30,60,10,0.35)','rgba(170,210,90,0.35)','rgba(90,130,40,0.4)'],2);
  for(let i=0;i<900;i++){const px=hash(i*1.3)*w,py=hash(i*2.7)*h;x.strokeStyle=`rgba(${hash(i)>0.5?'40,80,20':'150,190,80'},0.5)`;x.lineWidth=1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+(hash(i*5)-0.5)*4,py-5-hash(i*7)*6);x.stroke();}},{repeat:1});}
function dirtTex2(){return TX.ndirt=TX.ndirt||cvTex(512,512,(x,w,h)=>{x.fillStyle='#6a4a30';x.fillRect(0,0,w,h);speck(x,w,h,5000,['rgba(30,18,8,0.4)','rgba(160,120,80,0.35)'],3);for(let i=0;i<60;i++){x.fillStyle='rgba(120,110,100,0.6)';x.beginPath();x.ellipse(hash(i)*w,hash(i*3)*h,3+hash(i*5)*6,2+hash(i*7)*4,0,0,TAU);x.fill();}},{repeat:1});}
function concTex(){return TX.nconc=TX.nconc||cvTex(512,512,(x,w,h)=>{x.fillStyle='#c4c2bc';x.fillRect(0,0,w,h);speck(x,w,h,3500,['rgba(0,0,0,0.12)','rgba(255,255,255,0.15)'],2);x.strokeStyle='rgba(80,80,80,0.25)';x.lineWidth=2;for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke();}},{repeat:1});}
const ND=(g,tex,o={})=>({mesh:mesh(g),M:M4.id(),tex,col:o.col||[1,1,1],rim:o.rim??0.25,spec:o.spec??0.3,emis:o.emis});
const NPIT={r:3.2,d:2.4};
// a dug pit: dirt walls (lathe) with a dirt ring of excavated soil
function pit(D,g){const dg=new Geo();G.lathe(dg,M4.T(0,-NPIT.d,0),'#6a4a30',[[0.001,0],[NPIT.r*0.75,0.05],[NPIT.r*0.92,0.6],[NPIT.r,NPIT.d],[NPIT.r+0.9,NPIT.d+0.35],[NPIT.r+1.6,NPIT.d+0.05]].reverse(),{seg:40});D.push({mesh:mesh(dg),M:M4.id(),col:[0.42,0.29,0.19],rim:0.2,spec:0.1});for(let i=0;i<40;i++){const a=hash(i*3.3)*TAU,r=NPIT.r+0.3+hash(i*1.7)*1.3;G.sphere(g,M4.chain(M4.T(Math.cos(a)*r,0.2+hash(i)*0.15,Math.sin(a)*r),M4.S(0.25+hash(i*5)*0.25,0.15,0.25+hash(i*7)*0.2)),i%2?'#5a3e28':'#7a5a3a',{su:7,sv:5});}}
function fence(g){for(let z=-14;z<=10;z+=1.0)BX(g,[-6,0,z],[0.08,1.5,0.16],'#e8e2d4');BX(g,[-5.96,1.15,-2],[0.06,0.12,24.2],'#e8e2d4');BX(g,[-5.96,0.45,-2],[0.06,0.12,24.2],'#e8e2d4');for(let x=-22;x<=-6;x+=1.0)BX(g,[x,0,-14],[0.16,1.5,0.08],'#e8e2d4');BX(g,[-14,1.15,-13.96],[16.2,0.12,0.06],'#e8e2d4');}
function houseN(g,x,z,s=1,col='#d8c8a8',roof='#8a3a2a',o={}){BX(g,[x,0,z],[8*s,4.6*s,7*s],col);for(const sd of [-1,1])BX(g,[x+sd*2.1*s,4.4*s,z],[4.8*s,0.3*s,7.6*s],roof,{rz:-sd*0.6});BX(g,[x,4.6*s,z],[0.4*s,2.4*s,0.4*s],col);
  for(const dx of [-2.4,2.4])BX(g,[x+dx*s,1.6*s,z+3.52*s],[1.3*s,1.3*s,0.06],o.lit?'#ffd890':'#3a4a5a');BX(g,[x,0,z+3.52*s],[1.1*s,2.2*s,0.06],'#5a3a24');BX(g,[x+3*s,3.2*s,z+1.5*s],[0.7*s,2.4*s,0.7*s],'#7a5040');}
function treeN(g,x,z,h=6,seed=0){G.cyl(g,M4.chain(M4.T(x,0,z),M4.S(0.25,h*0.5,0.25)),'#5a3e26',{seg:8,rt:0.7});for(let k=0;k<14;k++){const a=hash(seed+k)*TAU,r=hash(seed*3+k)*h*0.28;G.sphere(g,M4.chain(M4.T(x+Math.cos(a)*r,h*0.62+hash(k+seed*5)*h*0.3,z+Math.sin(a)*r),M4.S(h*0.2,h*0.17,h*0.2)),['#3e6a24','#4a7a2a','#355e1e'][k%3],{su:10,sv:7});}}
// pellet pile (dark grey ceramic cylinders) sitting in the pit
function pellets(g,y0,n=140){for(let i=0;i<n;i++){const a=hash(i*1.7)*TAU,r=Math.sqrt(hash(i*2.3))*1.9;const h=Math.max(0,1.2-r*0.55)*hash(i*3.1);G.cyl(g,M4.chain(M4.T(Math.cos(a)*r,y0+h,Math.sin(a)*r),M4.RX(hash(i*5)*3),M4.RZ(hash(i*7)*3),M4.S(0.16,0.32,0.16)),i%3?'#2e3034':'#3e4046',{seg:10});}}
// the machine parts (each added by a flag)
function gantry(g){for(const sx of [-1,1])for(const sz of [-1,1])BX(g,[sx*2.8,0,sz*2.8],[0.3,6.8,0.3],'#e8b830');BX(g,[0,6.8,0],[6.2,0.4,6.2],'#e8b830');BX(g,[0,7.2,0],[2.6,0.9,2.6],'#3a3e44');}
function turbineHall(g,gl){// boiler drum + turbine casing + generator on a concrete pad to the right
  BX(g,[13,0,0],[14,0.4,8],'#a8a8a0');G.cyl(g,M4.chain(M4.T(8.6,0.4,0),M4.S(1.6,5.6,1.6)),'#d8dadc',{seg:24});G.sphere(g,M4.chain(M4.T(8.6,6.0,0),M4.S(1.6,0.9,1.6)),'#d8dadc',{su:20,sv:10});
  G.cyl(g,M4.chain(M4.T(13.2,1.9,0),M4.RZ(-Math.PI/2),M4.S(1.3,4.2,1.3)),'#6a8aa8',{seg:24,rt:0.7});BX(g,[17.6,0.4,0],[2.6,2.8,2.6],'#2a5a3a');BX(g,[17.6,3.2,0],[2.2,0.3,2.2],'#c8a030');
  G.cyl(g,M4.chain(M4.T(10.2,5.2,0),M4.RZ(-Math.PI/2.6),M4.S(0.35,3.2,0.35)),'#c8ccd0',{seg:12});}
function loops(g,o={}){// primary (red) loop from the pit to a steam generator; secondary (blue) loop from steam generator to the turbine
  const tube=(a,b,r,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz);const yaw=Math.atan2(-dz,dx),pitch=Math.atan2(dy,Math.hypot(dx,dz));G.cyl(g,M4.chain(M4.T(...a),M4.RY(yaw),M4.RZ(pitch-Math.PI/2),M4.S(r,L,r)),col,{seg:12});};
  const R='#c83a2a',B='#2a6ac8';tube([2.2,0.6,1.2],[6.2,0.6,1.2],0.32,R);tube([2.2,0.6,-1.2],[6.2,0.6,-1.2],0.32,R);tube([6.2,0.6,1.2],[6.2,3.6,1.2],0.32,R);tube([6.2,0.6,-1.2],[6.2,3.6,-1.2],0.32,R);
  tube([9.8,5.2,0.8],[12,2.4,0.8],0.28,B);tube([15,1.0,-0.8],[9.8,1.0,-0.8],0.28,B);}
function dome(g,D){const dg=new Geo();G.cyl(dg,M4.chain(M4.T(0,0,0),M4.S(5.2,6,5.2)),'#ffffff',{seg:40});G.lathe(dg,M4.T(0,6,0),'#ffffff',[[0.001,4.4],[2.4,3.8],[4.3,2.2],[5.15,0.6],[5.2,0]],{seg:40});D.push(ND(dg,concTex(),{rim:0.3,spec:0.4}));}
function coolTower(g,x,z,s=1){G.lathe(g,M4.T(x,0,z),'#d8d6d0',[[7.2*s,0],[5.6*s,6*s],[4.4*s,13*s],[4.1*s,16*s],[4.4*s,20*s],[4.8*s,22*s],[4.6*s,22.4*s]].map(p=>p),{seg:40});for(let i=0;i<12;i++){const a=i/12*TAU;BX(g,[x+Math.cos(a)*7.1*s,0,z+Math.sin(a)*7.1*s],[0.4,1.4,0.4],'#a8a6a0');}}
function pylon(g,x,z,h=11){for(const sx of [-1,1])for(const sz of [-1,1])BX(g,[x+sx*0.9,0,z+sz*0.9],[0.2,h,0.2],'#8a8e94');BX(g,[x,h*0.62,z],[5,0.18,0.2],'#8a8e94');BX(g,[x,h*0.84,z],[3.8,0.18,0.2],'#8a8e94');BX(g,[x,h,z],[0.4,1,0.4],'#8a8e94');}
function buildYard(o={}){texInit();const D=[],g=new Geo(),gl=new Geo(),lt=new Geo();
  const gr=new Geo();const Q=3.3,E=300;for(const [cx,cz,sx,sz] of [[-(E+Q)/2,0,E-Q,2*E],[(E+Q)/2,0,E-Q,2*E],[0,(E+Q)/2,2*Q,E-Q],[0,-(E+Q)/2,2*Q,E-Q]])G.plane(gr,M4.chain(M4.T(cx,0,cz),M4.S(sx,1,sz)),[1,1,1],{uv:Math.max(sx,sz)/4});D.push(ND(gr,grassTex(),{rim:0,spec:0.15}));pit(D,g);
  houseN(g,-12,-6,1.1,'#e8dcc4','#7a3a2a',{lit:o.town});fence(g);for(const [x,z,h,sd] of [[-18,4,6,1],[-20,-20,8,2],[-30,-8,7,3],[22,12,6.5,4],[4,-30,7,5]])treeN(g,x,z,h,sd*11);
  BX(g,[-9,0,3],[1.6,0.8,0.8],'#c83a2a');BX(g,[-9.2,0.8,3],[0.2,0.5,0.6],'#2a2a2a');// his garden grill
  for(let i=0;i<6;i++)BX(g,[-12+i*0.6,0,5.5],[0.1,0.9,0.1],'#5a8a3a');
  BX(g,[-5.6,0,3.4],[0.12,1.6,0.12],'#7a5a3a');BX(g,[-5.6,1.6,3.4],[0.5,0.7,0.06],'#9a9aa2');// shovel stuck in the dirt
  if(o.u)pellets(g,-NPIT.d+0.05);
  if(false&&o.water){const w=new Geo();G.cyl(w,M4.chain(M4.T(0,-0.55,0),M4.S(NPIT.r*0.97,0.02,NPIT.r*0.97)),'#ffffff',{seg:40});D.push({mesh:mesh(w),M:M4.id(),col:o.melt?[1.4,0.55,0.15]:[0.25,0.5,0.72],spec:3.4,rim:0.3,emis:o.melt?[1.6,0.5,0.1]:undefined,alpha:0.82});}
  if(o.rods&&!o.dome)gantry(g);if(o.hall)turbineHall(g,gl);if(o.loops)loops(g);if(o.dome)dome(g,D);if(o.tower)coolTower(g,14,-14,0.72);
  if(o.town){for(let i=0;i<5;i++)pylon(g,20+i*16,-20-i*8,12);for(let i=0;i<14;i++)houseN(g,70+hash(i)*60,-60-hash(i*3)*50,0.9,['#e8dcc4','#c8d8e8','#e8c8a8'][i%3],'#5a3a2a',{lit:1});}
  D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.4});return {D,pts:o.town?[[0,4,8,14,[1.2,1.0,0.7]]]:[]};}
// the pellet vs coal tabletop
function buildPellet(){texInit();const D=[],g=new Geo();const fl=new Geo();G.plane(fl,M4.S(40,1,40),[1,1,1],{uv:6});D.push(ND(fl,TX.planks||concTex(),{rim:0,spec:0.5,col:[0.55,0.42,0.32]}));
  for(let i=0;i<220;i++){const a=hash(i*1.3)*TAU,r=Math.sqrt(hash(i*2.1))*0.75,h=Math.max(0,0.75-r*0.85)*hash(i*3.7);G.sphere(g,M4.chain(M4.T(1.5+Math.cos(a)*r,h+0.05,Math.sin(a)*r),M4.RY(hash(i)*3),M4.S(0.09,0.07,0.08)),i%2?'#1a1a1c':'#2a2a2e',{su:6,sv:5});}
  G.cyl(g,M4.chain(M4.T(0.75,0,1.1),M4.S(0.035,0.045,0.035)),'#5a5c62',{seg:24});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.6});return {D,pts:[[0.75,0.8,1.4,3,[1.4,1.3,1.1]]]};}
LIGHT5.yardDay={sunDir:[-0.45,0.72,0.5],sunCol:[1.6,1.5,1.3],sky:[0.6,0.66,0.74],gnd:[0.4,0.48,0.3],fog:[0.78,0.84,0.92],fogD:0.0024,fogH:0,skyTop:[0.32,0.55,0.9],skyHor:[0.85,0.9,0.96],skyBot:[0.6,0.7,0.6],cloud:0.35,stars:0,sunSize:900,sunGlow:[1.0,0.95,0.8],
  post:{bloom:0.22,thr:1.1,sat:1.25,expo:0.92,lift:[0,0,0.01],gain:[1.0,1.0,0.98],vig:1.05,ink:1.25,inkW:3.0,inkFar:0.95}};
LIGHT5.yardDusk={sunDir:[0.7,0.2,0.3],sunCol:[1.9,1.2,0.7],sky:[0.45,0.42,0.52],gnd:[0.34,0.32,0.26],fog:[0.88,0.68,0.55],fogD:0.0022,fogH:0,skyTop:[0.16,0.22,0.46],skyHor:[1.0,0.62,0.38],skyBot:[0.6,0.5,0.45],cloud:0.4,stars:0,sunSize:700,sunGlow:[1.6,0.9,0.5],
  post:{bloom:0.45,thr:0.9,sat:1.2,expo:0.95,lift:[0.01,0.0,0.02],gain:[1.06,0.98,0.9],vig:1.2,ink:1.25,inkW:3.0,inkFar:0.95}};
LIGHT5.table={sunDir:[-0.4,0.8,0.5],sunCol:[1.3,1.2,1.05],sky:[0.3,0.28,0.26],gnd:[0.18,0.15,0.12],fog:[0.1,0.09,0.08],fogD:0.02,fogH:0,skyTop:[0.08,0.07,0.06],skyHor:[0.1,0.09,0.08],skyBot:[0.06,0.05,0.05],cloud:0,stars:0,sunSize:3000,sunGlow:[0,0,0],
  post:{bloom:0.5,thr:0.85,sat:1.1,expo:1.35,lift:[0.02,0.015,0.01],gain:[1.06,1.0,0.94],vig:1.3,ink:1.25,inkW:3.0,inkFar:0.95}};
{const _gn=getSet;getSet=function(k){const S={y0:{},y1:{u:1},y2:{u:1,water:1},y4:{u:1,water:1,rods:1},y5:{u:1,water:1,rods:1,hall:1},y6:{u:1,water:1,rods:1,hall:1,loops:1},y7:{u:1,water:1,rods:1,hall:1,loops:1,dome:1},y8:{u:1,water:1,rods:1,hall:1,loops:1,dome:1,tower:1},y9:{u:1,water:1,rods:1,hall:1,loops:1,dome:1,tower:1,town:1}};
  if(S[k])return SETS[k]||(SETS[k]=buildYard(S[k]));if(k==='pellet')return SETS[k]||(SETS[k]=buildPellet());return _gn(k);};}
// one hero camera (3/4 high, the whole yard) used for every build stage so each new part "appears"; plus close-ups
const NCAM=[[0,8.5,15],[-3.4,-0.4,-2],48],NPITC=[[2,6.5,8.5],[0,-1.2,0],42],NBIG=[[15,20,44],[5.5,4,-6],48];
PL.push(
 ...['y0','y1','y4'].map(k=>['n_'+k,k,'yardDay',...NCAM]),...['y5','y6','y7','y8'].map(k=>['n_'+k,k,'yardDay',...NBIG]),
 ['n_y9','y9','yardDusk',...NBIG],['n_y8w','y8','yardDay',...NBIG],
 ...['y1','y4'].map(k=>['p_'+k,k,'yardDay',...NPITC]),
 ['n_turb','y5','yardDay',[21,6.5,13],[13.8,2.2,0],40],['n_gen','y5','yardDay',[24,5.5,11],[16.6,2.0,0],38],
 ['n_town','y9','yardDusk',[44,7,-6],[86,5,-62],46],['c_rods','y4','yardDay',[2.6,1.1,3.6],[0,-0.6,0],40],['c_turb','y5','yardDay',[18.5,3.6,7.5],[14.6,2.0,0],38],['c_tower','y8','yardDay',[6,1.6,-3],[14,9,-14],52],['c_dome','y7','yardDay',[9,1.6,10],[0,3.2,0],44],['n_pel','pellet','table',[-0.1,0.55,2.9],[0.9,0.2,0.5],42],
);
