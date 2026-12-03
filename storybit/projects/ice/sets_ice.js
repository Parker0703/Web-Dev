'use strict';
// ===================== Iceland 2008 · Reykjavík street + Hallgrímskirkja, the three bank towers, parliament square, bedroom, harbour =====================
function snowTex(){return TX.snow3=TX.snow3||cvTex(512,512,(x,w,h)=>{x.fillStyle='#e8eef4';x.fillRect(0,0,w,h);speck(x,w,h,3000,['rgba(150,170,200,0.25)','rgba(255,255,255,0.6)'],2);for(let i=0;i<40;i++){x.fillStyle='rgba(120,140,170,0.12)';x.beginPath();x.ellipse(hash(i)*w,hash(i*3)*h,30+hash(i*5)*80,6+hash(i*7)*10,0,0,TAU);x.fill();}},{repeat:1});}
function asphTex(){return TX.asph2=TX.asph2||cvTex(512,512,(x,w,h)=>{x.fillStyle='#3a3e44';x.fillRect(0,0,w,h);speck(x,w,h,2500,['rgba(0,0,0,0.3)','rgba(255,255,255,0.08)'],2);x.fillStyle='rgba(230,236,244,0.55)';for(let i=0;i<60;i++){x.beginPath();x.ellipse(hash(i*2)*w,hash(i*5)*h,10+hash(i)*40,3+hash(i*3)*6,0,0,TAU);x.fill();}},{repeat:1});}
const TD=(g,tex,o={})=>({mesh:mesh(g),M:M4.id(),tex,col:o.col||[1,1,1],rim:o.rim??0.2,spec:o.spec??0.3});
// Icelandic house: corrugated-iron walls in bright colours, steep coloured roof with snow, white window frames
function iceHouse(g,x,z,w,d,h,col,roof,face=1,o={}){BX(g,[x,0,z],[w,h,d],col);for(let k=0;k<Math.floor(w/0.45);k++)BX(g,[x-w/2+0.2+k*0.45,0.2,z+face*(d/2+0.01)],[0.06,h-0.4,0.03],shdM(col,-0.12));
  const rh=w*0.42;for(const s of [-1,1])BX(g,[x+s*w*0.26,h-0.05,z],[w*0.56,0.18,d+0.5],roof,{rz:-s*0.62});
  BX(g,[x,h+rh*0.62,z],[0.3,0.16,d+0.5],'#f4f8fc');for(const s of [-1,1])BX(g,[x+s*w*0.2,h+0.2,z],[w*0.46,0.1,d+0.52],'#f6f9fc',{rz:-s*0.62});
  BX(g,[x,0,z+face*(d/2+0.02)],[w*0.95,h*0.1,0.05],'#f4f4f0');const nw=Math.max(1,Math.floor(w/1.6));for(let i=0;i<nw;i++)for(let f=0;f<(o.floors||2);f++){const wx=x-w/2+(i+0.5)*w/nw;BX(g,[wx,0.9+f*2.6,z+face*(d/2+0.03)],[0.95,1.3,0.06],'#f8f8f4');BX(g,[wx,1.0+f*2.6,z+face*(d/2+0.06)],[0.75,1.1,0.04],f===0&&i%2?'#ffd890':'#2a3444');}
  if(o.door)BX(g,[x+w*0.3,0,z+face*(d/2+0.05)],[0.9,2.1,0.06],'#5a2a20');}
// Hallgrímskirkja: stepped basalt-column wings rising to the central tower, spire, nave behind
function hallgrims(g,x,z,s=1){const C='#c8ccd0',D='#a8acb2';const B=(p,q,c)=>BX(g,[x+p[0]*s,p[1]*s,z+p[2]*s],[q[0]*s,q[1]*s,q[2]*s],c);
  for(let i=0;i<9;i++){const hh=10+i*6.2;for(const sd of [-1,1])B([sd*(25-i*2.6),0,0],[2.6,hh,9-i*0.3],i%2?C:D);}
  B([0,0,0],[8,74,8],C);B([0,74,0],[6.4,6,6.4],D);for(const sd of [-1,1])B([sd*3.2,60,4.05],[0.4,8,0.05],'#3a4048');B([0,82,0],[1.2,14,1.2],'#8a9098');B([0,96,0],[0.4,6,0.4],'#7a8088');B([0,100,0],[0.18,2,1.6],'#7a8088');
  B([0,0,-22],[16,22,36],D);for(let k=0;k<6;k++)B([0,22,-8-k*5],[16.4,0.4,0.4],C);B([0,0,4.1],[3.2,6,0.2],'#4a3a2a');G.cyl(g,M4.chain(M4.T(x,72*s,z+4.1*s),M4.RX(Math.PI/2),M4.S(1.8*s,0.2*s,1.8*s)),'#2a3038',{seg:20});}
function streetLamp(g,lt,x,z,h=6){BX(g,[x,0,z],[0.16,h,0.16],'#2a2e34');BX(g,[x+0.5,h,z],[1.2,0.12,0.2],'#2a2e34');G.sphere(lt,M4.chain(M4.T(x+1.0,h-0.15,z),M4.S(0.28,0.14,0.28)),'#ffffff',{su:10,sv:6});}
function mountains(g,R,n,seed,cols,snow=1){for(let i=0;i<n;i++){const a=Math.PI*(1.15+hash(i*1.3+seed)*0.7),r=R*(1+hash(i*2.7+seed)*0.5);const x=Math.cos(a)*r,z=Math.sin(a)*r,sh=40+hash(i*3.3+seed)*50,w=sh*2.6;
  G.sphere(g,M4.chain(M4.T(x,-sh*0.55,z),M4.S(w,sh,w*0.7)),cols[i%cols.length],{su:18,sv:10});if(snow)G.sphere(g,M4.chain(M4.T(x,sh*0.25,z),M4.S(w*0.45,sh*0.22,w*0.32)),'#eef2f8',{su:14,sv:8});}}
// ---------------- Skólavörðustígur: a snowy street of coloured houses climbing to Hallgrímskirkja ----------------
function buildRvk(){texInit();const D=[],g=new Geo(),lt=new Geo();
  const sn=new Geo();G.plane(sn,M4.S(400,1,400),[1,1,1],{uv:60});D.push(TD(sn,snowTex(),{rim:0,spec:0.5}));const rd=new Geo();G.plane(rd,M4.chain(M4.T(0,0.02,-30),M4.S(8,1,160)),[1,1,1],{uv:20});D.push(TD(rd,asphTex(),{rim:0,spec:0.8}));
  const COLS=[['#c8302a','#2a3a4a'],['#e8b830','#a82a24'],['#3a6aa8','#e8e8e8'],['#f2efe6','#c8302a'],['#4a8a6a','#2a2a2a'],['#e86a2a','#2a3a4a'],['#7a4a8a','#e8e8e8'],['#d8d0c0','#3a6aa8']];
  for(const s of [-1,1])for(let i=0;i<12;i++){const z=16-i*7.4,w=6.4,h=5.2+hash(i*3+s)*3,[c,r]=COLS[(i*3+(s>0?1:0))%COLS.length];iceHouse(g,s*(4+w/2+0.3),z,w,6.8,h,c,r,-s,{door:i%3===0,floors:h>7?3:2});
    if(i%2===0)streetLamp(g,lt,s*4.6,z+2,5.5);}
  for(let i=0;i<14;i++)BX(g,[(hash(i)>0.5?1:-1)*(4.3+hash(i*3)*0.5),0,10-i*6],[0.5+hash(i)*0.6,0.4,1.4+hash(i*5)],'#f4f8fc');
  hallgrims(g,0,-120,0.8);for(let i=0;i<30;i++){const x=-70+hash(i*1.7)*140,z=-90-hash(i*2.9)*60;if(Math.abs(x)<26)continue;const [c,r]=COLS[i%COLS.length];iceHouse(g,x,z,6,6,5+hash(i)*4,c,r,1);}
  mountains(g,330,14,7,['#6a7484','#5a6474','#7a8494']);
  D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[1.6,1.3,0.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.4});return {D,pts:[]};}
// ---------------- Borgartún: the three bank towers on the waterfront ----------------
function bankTower(g,gl,x,z,w,d,h,col,band){BX(g,[x,0,z],[w,1.2,d],'#3a3e44');BX(gl,[x,1.2,z],[w,h,d],col);for(let f=1;f<h/3.6;f++){BX(g,[x,1.2+f*3.6,z],[w+0.12,0.26,d+0.12],band);}
  for(const sx of [-1,1])BX(g,[x+sx*(w/2+0.03),1.2,z],[0.18,h,d+0.06],band);BX(g,[x,h+1.2,z],[w+0.3,0.8,d+0.3],band);BX(g,[x-w*0.2,h+2,z],[w*0.3,2.2,d*0.4],'#4a5058');}
function buildFin(o={}){texInit();const D=[],g=new Geo(),gl=new Geo(),lt=new Geo();
  const sn=new Geo();G.plane(sn,M4.S(500,1,500),[1,1,1],{uv:70});D.push(TD(sn,snowTex(),{rim:0,spec:0.5}));const pz=new Geo();G.plane(pz,M4.chain(M4.T(0,0.02,6),M4.S(70,1,30)),[1,1,1],{uv:10});D.push(TD(pz,asphTex(),{rim:0,spec:1.0}));
  const sea=new Geo();G.plane(sea,M4.chain(M4.T(0,0.05,-260),M4.S(800,1,300)),[1,1,1],{uv:1});D.push({mesh:mesh(sea),M:M4.id(),col:[0.22,0.32,0.42],spec:3.0,rim:0});
  if(!o.ruin){bankTower(g,gl,-22,-14,13,13,58,'#2a4a6a','#c8d0d8');bankTower(g,gl,0,-22,15,15,74,'#1e3a5a','#d8dee4');bankTower(g,gl,23,-12,12,12,52,'#2a5060','#c0c8d0');}
  else{for(const [x,z,w] of [[-22,-14,13],[0,-22,15],[23,-12,12]]){for(let i=0;i<26;i++)BX(g,[x+(hash(i+x)-0.5)*w*1.6,0,z+(hash(i*3+x)-0.5)*w*1.4],[1+hash(i*5)*4,0.6+hash(i*7)*3.4,1+hash(i*9)*4],i%3?'#4a5868':'#8a949e',{ry:hash(i)*3});BX(g,[x,0,z],[w,5+hash(x)*4,w],'#3a3e44');}}
  for(const [x,z,w,h,c] of [[-50,-30,16,18,'#c8c0b0'],[46,-34,18,22,'#b8c0c8'],[-62,-8,12,12,'#d8d0c0'],[62,-6,14,14,'#a8b0b8'],[-36,-60,20,26,'#b0b8c0'],[36,-64,22,30,'#c0c4c8']])iceHouse(g,x,z,w,w*0.8,h,c,'#4a5058',1,{floors:Math.floor(h/3)});
  for(let x=-30;x<=30;x+=10)streetLamp(g,lt,x,14,6);mountains(g,320,12,3,['#5a6474','#6a7484','#4a5464']);
  D.push({mesh:mesh(gl),M:M4.id(),col:[1,1,1],spec:3.2,rim:0.5,emis:[0.05,0.06,0.08]});D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[1.6,1.3,0.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.5});return {D,pts:[]};}
// ---------------- Austurvöllur: parliament house (grey basalt) across the snowy square ----------------
function buildGov(){texInit();const D=[],g=new Geo(),lt=new Geo();
  const sn=new Geo();G.plane(sn,M4.S(300,1,300),[1,1,1],{uv:50});D.push(TD(sn,snowTex(),{rim:0,spec:0.5}));
  const P='#5a5e64';BX(g,[0,0,-14],[30,11,12],P);BX(g,[0,11,-14],[30.6,0.5,12.6],'#4a4e54');for(const s of [-1,1])BX(g,[s*7.6,11.5,-14],[15.4,0.25,13],'#3a4a40',{rz:-s*0.2});
  for(let i=0;i<9;i++)for(let f=0;f<2;f++){const x=-12+i*3;BX(g,[x,1.8+f*4.4,-7.95],[1.4,2.6,0.08],'#f0ece0');BX(g,[x,1.95+f*4.4,-7.9],[1.1,2.3,0.06],f===0&&i%2?'#ffd890':'#2a3038');}
  BX(g,[0,0,-7.9],[2.4,3.6,0.1],'#3a2a20');BX(g,[0,4.0,-7.9],[2.2,1.4,0.1],'#c8a040');
  for(const [x,c,h] of [[-26,'#e8e2d4',14],[26,'#b8302a',12],[-42,'#3a6aa8',10],[42,'#e8b830',10]])iceHouse(g,x,-14,12,12,h,c,'#2a3a4a',1,{floors:3});
  BX(g,[0,0,10],[2.2,2.6,2.2],'#6a6e74');BX(g,[0,2.6,10],[1.0,3.2,1.0],'#3a4a44');G.sphere(g,M4.chain(M4.T(0,6.2,10),M4.S(0.5,0.5,0.5)),'#3a4a44',{su:10,sv:8});
  for(let i=0;i<16;i++){const a=i/16*TAU;BX(g,[Math.cos(a)*16,0,8+Math.sin(a)*10],[0.6,0.45,1.6],'#f4f8fc',{ry:a});}
  for(let x=-24;x<=24;x+=12){streetLamp(g,lt,x,-3,5);}mountains(g,300,10,9,['#6a7484','#5a6474']);
  D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[1.6,1.3,0.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.5});return {D,pts:[]};}
// ---------------- a bedroom on a dark October morning: bed, window with snow + streetlight glow, phone on the nightstand ----------------
function buildBed(){texInit();const D=[],g=new Geo(),lt=new Geo();
  const fl=new Geo();G.plane(fl,M4.S(10,1,10),[1,1,1],{uv:3});D.push(TD(fl,TX.planks||asphTex(),{rim:0,spec:0.4,col:[0.8,0.72,0.62]}));
  BX(g,[0,0,-4],[10,4,0.2],'#b8c4cc');BX(g,[-4,0,0],[0.2,4,10],'#a8b4bc');BX(g,[4,0,0],[0.2,4,10],'#a8b4bc');BX(g,[0,4,0],[10,0.2,10],'#d8dee2');
  BX(g,[0.6,1.2,-3.88],[2.2,1.8,0.04],'#1a2a44');BX(g,[0.6,1.2,-3.86],[2.4,0.08,0.06],'#f4f4f0');BX(g,[0.6,3.0,-3.86],[2.4,0.08,0.06],'#f4f4f0');for(const sx of [-1,1])BX(g,[0.6+sx*1.15,1.2,-3.86],[0.08,1.88,0.06],'#f4f4f0');BX(g,[0.6,1.2,-3.86],[0.06,1.88,0.06],'#f4f4f0');
  BX(g,[0.6,1.05,-3.7],[2.6,0.12,0.4],'#e8e8e4');
  BX(g,[-1.2,0,-1.6],[2.2,0.45,3.0],'#6a4a32');BX(g,[-1.2,0.45,-1.6],[2.1,0.28,2.9],'#f0f0ec');BX(g,[-1.2,0.73,-1.1],[2.15,0.12,2.0],'#3a5a8a');BX(g,[-1.2,0.6,-2.8],[1.6,0.22,0.6],'#f8f8f4');BX(g,[-1.2,0,-3.15],[2.3,1.4,0.12],'#5a3a24');
  BX(g,[0.6,0,-2.6],[0.6,0.55,0.5],'#5a3a24');BX(g,[0.6,0.55,-2.6],[0.18,0.02,0.32],'#111418');G.cyl(g,M4.chain(M4.T(0.45,0.55,-2.75),M4.S(0.08,0.3,0.08)),'#d8c8a0',{seg:10});
  G.sphere(lt,M4.chain(M4.T(0.6,0.56,-2.6),M4.S(0.07,0.01,0.13)),'#ffffff',{su:8,sv:4});
  D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[0.8,1.2,1.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.3,spec:0.4});return {D,pts:[[0.6,0.8,-2.4,3,[0.4,0.6,1.0]],[0.6,1.8,-3.4,4,[0.5,0.55,0.7]]]};}
// ---------------- the old harbour: fishing boats, red warehouses, Esja across the bay ----------------
function buildHarbor(){texInit();const D=[],g=new Geo(),lt=new Geo();
  const sea=new Geo();G.plane(sea,M4.chain(M4.T(0,-0.3,-120),M4.S(800,1,260)),[1,1,1],{uv:1});D.push({mesh:mesh(sea),M:M4.id(),col:[0.2,0.3,0.42],spec:3.4,rim:0});
  const q=new Geo();G.plane(q,M4.chain(M4.T(0,0,40),M4.S(300,1,60)),[1,1,1],{uv:20});D.push(TD(q,snowTex(),{rim:0,spec:0.5}));BX(g,[0,-0.3,10],[300,0.5,1.2],'#6a6e74');
  for(let i=0;i<5;i++){const x=-30+i*15,z=-6-hash(i)*8;BX(g,[x,-0.6,z],[11,2.2,3.6],['#c8302a','#2a5a8a','#e8e8e0','#2a6a4a','#e8b830'][i]);BX(g,[x-2,1.6,z],[3.4,2.4,2.8],'#f4f4f0');BX(g,[x-2,4.0,z],[3.0,0.2,2.6],'#2a2a2a');BX(g,[x+2.5,1.6,z],[0.18,6,0.18],'#3a3a3a');BX(g,[x+2.5,6,z],[3.2,0.12,0.12],'#3a3a3a');}
  for(const [x,c] of [[-40,'#b8302a'],[-24,'#e8e2d4'],[-8,'#3a6aa8'],[8,'#b8302a'],[24,'#e8b830'],[40,'#4a8a6a']])iceHouse(g,x,30,12,10,8,c,'#2a3a4a',-1,{floors:2});
  for(let x=-36;x<=36;x+=12)streetLamp(g,lt,x,16,5);mountains(g,260,10,4,['#5a6474','#6a7484','#4a5464']);
  D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[1.6,1.3,0.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.5});return {D,pts:[]};}
// ---------------- lights: blue winter dusk, grey crisis day, bedroom night, golden recovery sunrise ----------------
LIGHT5.iceDusk={sunDir:[-0.6,0.18,-0.5],sunCol:[1.5,1.0,0.8],sky:[0.36,0.42,0.56],gnd:[0.4,0.45,0.55],fog:[0.62,0.66,0.78],fogD:0.0024,fogH:0,skyTop:[0.12,0.18,0.36],skyHor:[0.9,0.62,0.55],skyBot:[0.5,0.55,0.66],cloud:0.35,stars:0,sunSize:700,sunGlow:[1.2,0.7,0.5],
  post:{bloom:0.45,thr:0.9,sat:1.1,expo:0.95,lift:[0.01,0.02,0.04],gain:[1.0,0.98,1.02],vig:1.2,ink:1}};
LIGHT5.iceGrey={sunDir:[0.3,0.5,0.4],sunCol:[1.0,1.02,1.08],sky:[0.5,0.54,0.6],gnd:[0.42,0.46,0.52],fog:[0.62,0.66,0.72],fogD:0.003,fogH:0,skyTop:[0.32,0.36,0.44],skyHor:[0.66,0.7,0.76],skyBot:[0.5,0.54,0.6],cloud:0.7,stars:0,sunSize:3000,sunGlow:[0.2,0.2,0.2],
  post:{bloom:0.2,thr:1.1,sat:0.85,expo:1.0,lift:[0.02,0.025,0.035],gain:[0.98,1.0,1.04],vig:1.2,ink:1}};
LIGHT5.iceNight={sunDir:[0.2,0.6,0.5],sunCol:[0.35,0.4,0.55],sky:[0.14,0.16,0.24],gnd:[0.08,0.08,0.12],fog:[0.06,0.08,0.14],fogD:0.01,fogH:0,skyTop:[0.04,0.05,0.1],skyHor:[0.08,0.1,0.18],skyBot:[0.04,0.05,0.08],cloud:0,stars:0,sunSize:3000,sunGlow:[0,0,0],
  post:{bloom:0.55,thr:0.8,sat:1.0,expo:1.5,lift:[0.02,0.025,0.05],gain:[0.96,1.0,1.08],vig:1.3,ink:1}};
LIGHT5.iceGold={sunDir:[0.7,0.22,-0.4],sunCol:[1.9,1.4,0.9],sky:[0.5,0.5,0.56],gnd:[0.45,0.42,0.42],fog:[0.92,0.8,0.68],fogD:0.0018,fogH:0,skyTop:[0.28,0.4,0.66],skyHor:[1.0,0.78,0.55],skyBot:[0.7,0.62,0.58],cloud:0.35,stars:0,sunSize:700,sunGlow:[1.5,1.0,0.6],
  post:{bloom:0.35,thr:1.0,sat:1.2,expo:0.95,lift:[0.01,0.01,0.01],gain:[1.06,1.0,0.92],vig:1.1,ink:1}};
{const _gi=getSet;getSet=function(k){const B={rvk:buildRvk,fin:()=>buildFin({}),finR:()=>buildFin({ruin:1}),gov:buildGov,bed:buildBed,harbor:buildHarbor};if(B[k])return SETS[k]||(SETS[k]=B[k]());return _gi(k);};}
PL.push(
 ['rv_wide','rvk','iceDusk',[1.8,1.9,26],[-0.8,9,-40],46],['rv_low','rvk','iceGrey',[0.8,1.4,14],[0,1.2,0],48],
 ['fi_wide','fin','iceDusk',[10,3,118],[0,30,-14],46],['fi_wideR','finR','iceGrey',[10,3,118],[0,30,-14],46],['fi_wideG','fin','iceGrey',[10,3,118],[0,30,-14],46],['fi_low','fin','iceGrey',[2,1.3,20],[0,20,-14],56],['fi_plaza','fin','iceGrey',[1.5,1.6,24],[0,1.4,8],46],
 ['gv_wide','gov','iceGrey',[3,1.7,32],[0,4.4,-10],46],['bd_room','bed','iceNight',[1.6,1.4,2.2],[-0.7,0.7,-1.8],50],
 ['hb_gold','harbor','iceGold',[-30,5,22],[4,3,-12],44],['rv_gold','rvk','iceGold',[1.8,1.9,26],[-0.8,9,-40],46],
);
