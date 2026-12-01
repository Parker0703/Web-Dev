'use strict';
// ===================== v2 · diorama cut-away: the lot next to his house, sliced open at the front (z = ZF) =====================
const ZF=3,PX=3,PZ0=-2.5,PD=4.5,SLAB=7;
function lawnTex(){return TX.lawn=TX.lawn||cvTex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#5c9a34':'#68a83c';x.fillRect(i*64,0,64,h);}speck(x,w,h,7000,['rgba(30,70,10,0.35)','rgba(170,220,90,0.35)','rgba(80,130,30,0.4)'],2);
  for(let i=0;i<1600;i++){const px=hash(i*1.3)*w,py=hash(i*2.7)*h;x.strokeStyle=`rgba(${hash(i)>0.5?'40,90,20':'160,210,90'},0.55)`;x.lineWidth=1.4;x.beginPath();x.moveTo(px,py);x.lineTo(px+(hash(i*5)-0.5)*4,py-4-hash(i*7)*6);x.stroke();}},{repeat:1});}
function strataTex(){return TX.strata=TX.strata||cvTex(512,512,(x,w,h)=>{const L=[[0.92,1,'#4a7a2a'],[0.7,0.92,'#5a3a22'],[0.45,0.7,'#7a5232'],[0.2,0.45,'#8a6a44'],[0,0.2,'#6a5a4a']];
  for(const [a,b,c] of L){x.fillStyle=c;x.fillRect(0,a*h,w,(b-a)*h+1);}speck(x,w,h,6000,['rgba(20,12,6,0.35)','rgba(200,170,130,0.25)'],2);
  for(let i=0;i<140;i++){const yy=(hash(i*3)*0.7)*h;x.fillStyle=`rgba(${150+hash(i)*60|0},${140+hash(i)*50|0},${120+hash(i)*40|0},0.8)`;x.strokeStyle='rgba(30,20,10,0.6)';x.lineWidth=2;x.beginPath();x.ellipse(hash(i*7)*w,yy,4+hash(i*5)*12,3+hash(i*9)*7,hash(i)*3,0,TAU);x.fill();x.stroke();}
  for(let i=0;i<30;i++){x.strokeStyle='rgba(60,40,20,0.5)';x.lineWidth=2;x.beginPath();x.moveTo(hash(i*11)*w,h*0.92);for(let k=1;k<6;k++)x.lineTo(hash(i*11)*w+(hash(i+k)-0.5)*30,h*0.92-k*h*0.05);x.stroke();}},{repeat:1});}
function asphTex2(){return TX.asphN=TX.asphN||cvTex(256,256,(x,w,h)=>{x.fillStyle='#4a4c50';x.fillRect(0,0,w,h);speck(x,w,h,2000,['rgba(0,0,0,0.3)','rgba(255,255,255,0.08)'],2);x.fillStyle='#e8d850';for(let i=0;i<4;i++)x.fillRect(i*64+8,h/2-3,40,6);},{repeat:1});}
// double-sided quad (p0..p3 in order around the face), uv scaled by world size/us
function qd(g,P,col,us=4){const u=vv.sub(P[1],P[0]),v=vv.sub(P[3],P[0]);const n=vv.norm(vv.cross(u,v));const lu=Math.hypot(...u)/us,lv=Math.hypot(...v)/us;const UV=[[0,0],[lu,0],[lu,lv],[0,lv]];
  const cc=C(col);g.quad(VI,VNI,cc,[P[0],n,UV[0]],[P[1],n,UV[1]],[P[2],n,UV[2]],[P[3],n,UV[3]]);const m=vv.mul(n,-1);g.quad(VI,VNI,cc,[P[3],m,UV[3]],[P[2],m,UV[2]],[P[1],m,UV[1]],[P[0],m,UV[0]]);}
function slab(D){const top=new Geo(),cut=new Geo(),pit=new Geo();const X0=-40,X1=44,Z0=-90,B=-SLAB;
  const R=(x0,x1,z0,z1)=>qd(top,[[x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0]],'#ffffff',5);R(X0,-PX,Z0,ZF);R(PX,X1,Z0,ZF);R(-PX,PX,Z0,PZ0);
  const F=(x0,x1,y0,y1)=>qd(cut,[[x0,y0,ZF],[x1,y0,ZF],[x1,y1,ZF],[x0,y1,ZF]],'#ffffff',SLAB);F(X0,-PX,B,0);F(PX,X1,B,0);F(-PX,PX,B,-PD);
  qd(cut,[[X1,B,ZF],[X1,B,Z0],[X1,0,Z0],[X1,0,ZF]],'#ffffff',SLAB);qd(cut,[[X0,B,Z0],[X0,B,ZF],[X0,0,ZF],[X0,0,Z0]],'#ffffff',SLAB);
  qd(pit,[[-PX,-PD,PZ0],[PX,-PD,PZ0],[PX,0,PZ0],[-PX,0,PZ0]],'#ffffff',SLAB);qd(pit,[[-PX,-PD,ZF],[-PX,-PD,PZ0],[-PX,0,PZ0],[-PX,0,ZF]],'#ffffff',SLAB);qd(pit,[[PX,-PD,PZ0],[PX,-PD,ZF],[PX,0,ZF],[PX,0,PZ0]],'#ffffff',SLAB);
  qd(pit,[[-PX,-PD,ZF],[PX,-PD,ZF],[PX,-PD,PZ0],[-PX,-PD,PZ0]],'#8a6a4a',3);
  D.push({mesh:mesh(top),M:M4.id(),tex:lawnTex(),col:[1,1,1],rim:0.2,spec:0.15});D.push({mesh:mesh(cut),M:M4.id(),tex:strataTex(),col:[1,1,1],rim:0.2,spec:0.1});D.push({mesh:mesh(pit),M:M4.id(),tex:strataTex(),col:[0.85,0.8,0.78],rim:0.2,spec:0.1});}
function house2(g,x,z,s,col,roof,o={}){BX(g,[x,0,z],[9*s,5.2*s,7*s],col);for(const sd of [-1,1])BX(g,[x+sd*2.35*s,5.0*s,z],[5.4*s,0.32*s,7.8*s],roof,{rz:-sd*0.55});BX(g,[x+2.6*s,5.4*s,z-1*s],[0.8*s,2.6*s,0.8*s],'#8a5a44');
  const fz=z+3.52*s;for(const dx of [-3,-1.2,1.2,3])for(const fy of [1.2,3.3]){BX(g,[x+dx*s,fy*s,fz],[1.2*s,1.4*s,0.08],'#f4f4f0');BX(g,[x+dx*s,(fy+0.1)*s,fz+0.03],[0.95*s,1.2*s,0.06],o.lit?'#ffd890':'#2e3e52');BX(g,[x+(dx-0.75)*s,fy*s,fz],[0.25*s,1.4*s,0.1],o.sh||'#2a4a7a');BX(g,[x+(dx+0.75)*s,fy*s,fz],[0.25*s,1.4*s,0.1],o.sh||'#2a4a7a');}
  BX(g,[x,0,fz],[1.2*s,2.4*s,0.1],o.door||'#2a4a7a');BX(g,[x,0,fz+0.6*s],[2.4*s,0.3*s,1.2*s],'#b8b4ac');}
function tree2(g,x,z,h=6,seed=0){G.cyl(g,M4.chain(M4.T(x,0,z),M4.S(0.3,h*0.5,0.3)),'#5a3e26',{seg:8,rt:0.7});for(let k=0;k<18;k++){const a=hash(seed+k)*TAU,r=hash(seed*3+k)*h*0.3;G.sphere(g,M4.chain(M4.T(x+Math.cos(a)*r,h*0.6+hash(k+seed*5)*h*0.32,z+Math.sin(a)*r),M4.S(h*0.2,h*0.17,h*0.2)),['#3e6a24','#4a7a2a','#355e1e','#568a30'][k%4],{su:10,sv:7});}}
function pole(g,x,z,h=9){G.cyl(g,M4.chain(M4.T(x,0,z),M4.S(0.18,h,0.18)),'#6a4a30',{seg:8});BX(g,[x,h-0.8,z],[3.2,0.18,0.18],'#5a3a24');for(const dx of [-1.3,0,1.3])G.cyl(g,M4.chain(M4.T(x+dx,h-0.62,z),M4.S(0.08,0.2,0.08)),'#c8d0d8',{seg:6});}
function halfDome(D,R0,R1,H){const g=new Geo(),cx=0,cz=ZF;const N=28,M=12;const P=(r,a,b)=>[cx+Math.cos(a)*Math.cos(b)*r,Math.sin(b)*H/R1*r,cz-Math.sin(a)*Math.cos(b)*r];
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a0=i/N*Math.PI,a1=(i+1)/N*Math.PI,b0=j/M*Math.PI/2,b1=(j+1)/M*Math.PI/2;for(const r of [R0,R1])qd(g,[P(r,a0,b0),P(r,a1,b0),P(r,a1,b1),P(r,a0,b1)],'#ffffff',4);}
  for(const a of [0,Math.PI])for(let j=0;j<M;j++){const b0=j/M*Math.PI/2,b1=(j+1)/M*Math.PI/2;qd(g,[P(R0,a,b0),P(R1,a,b0),P(R1,a,b1),P(R0,a,b1)],'#ffffff',2);}
  D.push({mesh:mesh(g),M:M4.id(),tex:concTex(),col:[1,1,1],rim:0.3,spec:0.4});
  const rb=new Geo();for(let j=0;j<M;j++){for(let k=0;k<4;k++){const b=(j+0.5)/M*Math.PI/2,r=lerp(R0,R1,(k+0.5)/4);for(const a of [0,Math.PI]){const p=P(r,a,b);G.sphere(rb,M4.chain(M4.T(p[0],p[1],p[2]+0.02),M4.S(0.09,0.09,0.09)),'#8a4a2a',{su:6,sv:4});}}}D.push({mesh:mesh(rb),M:M4.id(),col:[1,1,1],rim:0,spec:0.2});}
function buildLot(o={}){texInit();const D=[],g=new Geo(),lt=new Geo();slab(D);
  // his house + fence + garden next door (left), the street and neighbours behind
  house2(g,-15,-8,1.1,'#ece4d2','#a8442e',{lit:o.town});for(let z=-14;z<=ZF;z+=0.9)BX(g,[-6.5,0,z],[0.1,1.4,0.16],'#f4f0e6');BX(g,[-6.48,1.05,(ZF-14)/2],[0.06,0.12,ZF+14],'#f4f0e6');BX(g,[-6.48,0.4,(ZF-14)/2],[0.06,0.12,ZF+14],'#f4f0e6');
  BX(g,[-11,0,0],[1.6,0.9,0.9],'#2a2a2e');BX(g,[-11,0.9,0],[1.7,0.08,1.0],'#4a4a50');for(let i=0;i<8;i++)G.sphere(g,M4.chain(M4.T(-14+i*0.9,0.3,2),M4.S(0.35,0.3,0.35)),['#d84a6a','#e8c040','#c84ad8'][i%3],{su:8,sv:6});
  const st=new Geo();qd(st,[[-40,0.02,-30],[44,0.02,-30],[44,0.02,-22],[-40,0.02,-22]],'#ffffff',8);D.push({mesh:mesh(st),M:M4.id(),tex:asphTex2(),col:[1,1,1],rim:0,spec:0.4});
  const NC=[['#e8dcc4','#a8442e','#2a4a7a'],['#c8d8e8','#4a4a52','#7a2a2a'],['#e8e0b8','#8a3a2a','#2a5a3a'],['#f0ece4','#3a4a5a','#3a3a5a'],['#e0c8a8','#6a3a2a','#2a4a7a']];
  for(let i=0;i<8;i++){const [c1,r1,s1]=NC[i%5];house2(g,-36+i*10.5,-40,0.85,c1,r1,{sh:s1,lit:o.town});}for(let i=0;i<9;i++)pole(g,-36+i*10,-21);
  for(const [x,z,h,sd] of [[-22,-2,7,1],[-26,-16,8,2],...(o.noRT?[]:[[24,-12,7,3],[30,0,6,4]]),[-30,-48,8,5],[6,-50,7,6],[34,-46,8,7]])tree2(g,x,z,h,sd*13);
  const ug=new Geo();if(o.u)for(let i=0;i<180;i++){const x=(hash(i*1.7)-0.5)*5,z=PZ0+0.4+hash(i*2.3)*(ZF-PZ0-0.8);const h=Math.max(0,1.1-Math.abs(x)*0.25-Math.abs(z-0.3)*0.25)*hash(i*3.1);G.cyl(ug,M4.chain(M4.T(x,-PD+h,z),M4.RX(hash(i*5)*3),M4.RZ(hash(i*7)*3),M4.S(0.18,0.34,0.18)),i%3?'#1e7a22':'#2e9a2a',{seg:10});}
  if(o.u)D.push({mesh:mesh(ug),M:M4.id(),col:[1,1,1],emis:[0.1,0.75,0.08],rim:0.9,spec:1.2,noShadow:1});
  if(o.rods&&!o.dome){for(const sx of [-1,1])for(const sz of [PZ0+0.4,ZF-0.4])BX(g,[sx*2.7,0,sz],[0.3,7.6,0.3],'#e8b830');BX(g,[0,7.6,(PZ0+ZF)/2],[6,0.4,ZF-PZ0],'#e8b830');BX(g,[0,8,(PZ0+ZF)/2],[3,1,2.2],'#3a3e44');}
  // one equipment line along the cut-away (z = EZ): steam generator, turbine, generator — every pipe joined with elbows + collars
  const EZ=1.7,PR=0.32;const tube=(a,b,r,col)=>{const d=vv.sub(b,a),L=Math.hypot(...d);const yaw=Math.atan2(-d[2],d[0]),pitch=Math.atan2(d[1],Math.hypot(d[0],d[2]));G.cyl(g,M4.chain(M4.T(...a),M4.RY(yaw),M4.RZ(pitch-Math.PI/2),M4.S(r,L,r)),col,{seg:14});};
  const run=(P,r,col)=>{for(let i=1;i<P.length;i++)tube(P[i-1],P[i],r,col);for(let i=1;i<P.length-1;i++)G.sphere(g,M4.chain(M4.T(...P[i]),M4.S(r*1.02,r*1.02,r*1.02)),col,{su:12,sv:8});};
  const collar=(p,ax,r)=>{const M=ax==='x'?M4.RZ(-Math.PI/2):ax==='z'?M4.RX(Math.PI/2):M4.id();G.cyl(g,M4.chain(M4.T(...p),M,M4.S(r*1.45,0.16,r*1.45),M4.T(0,-0.5,0)),'#8a8e94',{seg:14});};
  if(o.hall){G.cyl(g,M4.chain(M4.T(7.2,0,EZ),M4.S(1.3,6.6,1.3)),'#dfe1e3',{seg:32});G.sphere(g,M4.chain(M4.T(7.2,6.6,EZ),M4.S(1.3,0.75,1.3)),'#dfe1e3',{su:28,sv:12});for(const y of [1.2,3.3,5.4])G.cyl(g,M4.chain(M4.T(7.2,y,EZ),M4.S(1.34,0.12,1.34)),'#9aa0a6',{seg:32});
    BX(g,[12.6,0,1.5],[8.6,0.35,3],'#a8a8a0');BX(g,[11.6,0.35,EZ],[3,0.6,2.4],'#6a7078');// condenser under the turbine
    G.cyl(g,M4.chain(M4.T(9.4,2.2,EZ),M4.RZ(-Math.PI/2),M4.S(1.25,4.4,1.25)),'#3a6a9a',{seg:32,rt:0.68});for(const x of [9.6,13.6])BX(g,[x,0.35,EZ],[0.5,1.2,1.6],'#5a6068');
    BX(g,[15.4,0.35,EZ],[2.4,2.8,2.4],'#2a6a3a');BX(g,[15.4,3.15,EZ],[2.0,0.3,2.0],'#c8a030');tube([13.8,2.2,EZ],[14.2,2.2,EZ],0.35,'#8a8e94');
    run([[7.2,7.2,EZ],[7.2,8.0,EZ],[9.9,8.0,EZ],[9.9,3.3,EZ]],0.3,'#e8eaee');collar([9.9,3.35,EZ],'y',0.3);// steam line
    run([[11.6,0.35,EZ+1.25],[11.6,0.35,EZ+1.6],[8.5,0.35,EZ+1.6],[8.5,0.9,EZ+1.6],[8.0,0.9,EZ+1.05]],0.24,'#2e72d0');}// feed water back to the steam generator
  if(o.loops){const R='#d0402e',ZP=ZF-0.05;// hot leg (upper) + cold leg (lower), both through the cut face into the steam generator
    run([[PX,-2.0,ZP],[6.85,-2.0,ZP],[6.85,0.9,ZP],[6.85,0.9,2.95]],PR,R);run([[PX,-3.4,ZP],[7.55,-3.4,ZP],[7.55,0.9,ZP],[7.55,0.9,2.95]],PR,R);
    for(const y of [-2.0,-3.4])collar([PX+0.1,y,ZP],'x',PR);for(const x of [6.85,7.55])collar([x,0.9,2.95],'z',PR);G.cyl(g,M4.chain(M4.T(6.85,-1.0,ZP),M4.S(0.5,0.6,0.5)),'#6a6e74',{seg:14});}
  if(o.dome)halfDome(D,4.6,5.6,5.6);
  if(o.tower)coolTower(g,17,-12,0.6);
  if(o.town){for(let i=0;i<4;i++)pole(g,18+i*7,-6-i*4,10);}
  D.push({mesh:mesh(lt),M:M4.id(),col:[1,1,1],emis:[1.6,1.3,0.8],rim:0,noShadow:1});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.35,spec:0.4});return {D,pts:(o.u&&!o.dome?[[0,-PD+1.2,0.3,7,[0.3,1.8,0.25]]]:[]).concat(o.town?[[0,4,8,14,[1.2,1.0,0.7]]]:[])};}
LIGHT5.lotDay={sunDir:[-0.35,0.66,0.62],sunCol:[1.7,1.6,1.4],sky:[0.6,0.66,0.76],gnd:[0.4,0.5,0.3],fog:[0.78,0.86,0.96],fogD:0.0016,fogH:0,skyTop:[0.22,0.46,0.86],skyHor:[0.78,0.88,0.98],skyBot:[0.6,0.7,0.6],cloud:0.55,stars:0,sunSize:900,sunGlow:[1.0,0.95,0.8],
  post:{bloom:0.22,thr:1.1,sat:1.3,expo:0.92,lift:[0,0,0.01],gain:[1.0,1.0,0.98],vig:1.05,ink:1.25,inkW:2.8,inkFar:0.9}};
LIGHT5.lotDusk=Object.assign({},LIGHT5.yardDusk,{post:Object.assign({},LIGHT5.yardDusk.post,{ink:1.25,inkW:2.8,inkFar:0.9})});
{const _gl=getSet;getSet=function(k){const S={L0:{},L1:{u:1},L4:{u:1,rods:1},L5:{u:1,rods:1,hall:1},L6:{u:1,rods:1,hall:1,loops:1},L7:{u:1,rods:1,hall:1,loops:1,dome:1},L8:{u:1,rods:1,hall:1,loops:1,dome:1,tower:1},L9:{u:1,rods:1,hall:1,loops:1,dome:1,tower:1,town:1},L9t:{u:1,rods:1,hall:1,loops:1,dome:1,tower:1,town:1,noRT:1}};
  if(S[k])return SETS[k]||(SETS[k]=buildLot(S[k]));return _gl(k);};}
PL.push(['T_a','L1','lotDay',[8,3.2,17],[0.5,-1.4,0],46],['T_b','L6','lotDay',[16,5.5,24],[5,0.5,-2],48],['T_c','L4','lotDay',[0.6,-1.2,9.5],[0,-2.6,0],50],['T_d','L8','lotDay',[20,6,30],[5,3,-4],48]);
// ---------- camera moves (rendered frame sequences, 15 fps) + still plates ----------
const MOVES={hook:['L9','lotDusk',[12,30,72],[8,9,28],[4,4,-10],[3,2,-6],46,46,2.6],dig:['L0','lotDay',[14,5,22],[6,2.6,12.5],[0,-1.2,0],[0,-2,0],46,46,4.3],
 flood:['L1','lotDay',[9,-1,14],[1.5,-1.6,9.6],[0.5,-2.4,0],[0,-2.8,0],46,48,2.4],turb:['L5','lotDay',[12.6,4.2,12],[8.6,3.4,10],[12.6,2.4,1.7],[10.8,2.6,1.7],42,42,5.2],
 loops:['L6','lotDay',[0.5,-2.4,10.5],[11,3.5,17],[3.5,-2.6,ZF],[7.6,3,1.7],44,48,8.8],tower:['L8','lotDay',[25,1.8,3],[23,2.6,6],[17,3,-12],[17,12,-12],50,54,3.8],
 end:['L9','lotDusk',[6,2.6,14],[22,26,50],[2,-0.5,0],[5,3,-8],46,48,6.8]};
const QF=30;for(const [k,[set,mood,e0,e1,t0,t1,f0,f1,dur]] of Object.entries(MOVES)){const N=Math.ceil(dur*QF)+1;for(let i=0;i<N;i++){const u=i/(N-1),s=u*u*(3-2*u);const L=(a,b)=>a.map((v,j)=>v+(b[j]-v)*s);PL.push(['q_'+k+'_'+String(i).padStart(3,'0'),set,mood,L(e0,e1),L(t0,t1),f0+(f1-f0)*s]);}}
PL.push(['S_pile','L1','lotDay',[0.6,-1.2,9.5],[0,-2.6,0],50],['S_rods','L4','lotDay',[0.6,-1.2,9.5],[0,-2.6,0],50],['S_dig1','L1','lotDay',[6,2.6,12.5],[0,-2,0],46],['S_wide4','L4','lotDay',[9,3.4,18],[0.5,0.6,0],48],
 ['S_phone','L4','lotDay',[5.5,0.7,10],[1,-0.2,1],46],['S_gen','L5','lotDay',[22,4.2,12],[14.6,2,1.7],40],['S_pipe','L6','lotDay',[9.5,-1.2,9.5],[6.6,-1.4,ZF],44],
 ['S_d6','L6','lotDay',[13,4.5,23],[3,1.2,0],48],['S_d7','L7','lotDay',[13,4.5,23],[3,1.2,0],48],['S_rim','L7','lotDay',[8.5,2.2,10],[4.8,2.4,ZF],40],['S_town','L9t','lotDusk',[14,2.5,12],[30,7,-16],50]);
PL.push(['cv_hero','L9','lotDusk',[-2,-1.2,16],[6,3.5,-8],56],['cv_hero2','L9','lotDusk',[3,-0.5,19],[8,4,-8],54]);
PL.push(['cv_h3','L9','lotDusk',[-3,0.2,22],[7,5.5,-8],54],['cv_h4','L9','lotDusk',[2,-1.5,20],[8,6,-10],58]);
