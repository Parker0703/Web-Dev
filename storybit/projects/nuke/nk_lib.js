'use strict';
// ===================== live 3D parts drawn on top of the plates (projected with pp, flat-lit, ink outline) =====================
const NPIT={r:3.2,d:2.4};
const LDIR=[-0.45,0.72,0.5];const ln=Math.hypot(...LDIR);const LN=LDIR.map(v=>v/ln);
function shadeC(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`;}
function face(c,P3,col,o={}){const P=P3.map(pp);if(P.some(q=>q.w<=0.05))return;const a=P[1].x-P[0].x,b=P[1].y-P[0].y,d=P[2].x-P[0].x,e=P[2].y-P[0].y;if(!o.both&&a*e-b*d>0)return;
  const u=[P3[1][0]-P3[0][0],P3[1][1]-P3[0][1],P3[1][2]-P3[0][2]],v=[P3[2][0]-P3[0][0],P3[2][1]-P3[0][1],P3[2][2]-P3[0][2]];const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const nl=Math.hypot(...n)||1;
  const dl=Math.max(0,-(n[0]*LN[0]+n[1]*LN[1]+n[2]*LN[2])/nl);c.fillStyle=o.flat?col:shadeC(col,0.55+0.6*dl);c.beginPath();P.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fill();
  if(o.ink!==false){c.strokeStyle='rgba(14,14,18,0.85)';c.lineWidth=Math.max(1.2,(o.lw||2.4));c.lineJoin='round';c.stroke();}}
// axis-aligned box (optionally rotated about y), centre-bottom anchored
function box3(c,p,s,col,o={}){const ry=o.ry||0,cy=Math.cos(ry),sy=Math.sin(ry);const V=(dx,dy,dz)=>[p[0]+dx*cy+dz*sy,p[1]+dy,p[2]-dx*sy+dz*cy];const x=s[0]/2,z=s[2]/2,h=s[1];
  const F=[[V(-x,0,z),V(x,0,z),V(x,h,z),V(-x,h,z)],[V(x,0,-z),V(-x,0,-z),V(-x,h,-z),V(x,h,-z)],[V(x,0,z),V(x,0,-z),V(x,h,-z),V(x,h,z)],[V(-x,0,-z),V(-x,0,z),V(-x,h,z),V(-x,h,-z)],[V(-x,h,z),V(x,h,z),V(x,h,-z),V(-x,h,-z)],[V(-x,0,-z),V(x,0,-z),V(x,0,z),V(-x,0,z)]];
  F.map(f=>({f,d:pp([(f[0][0]+f[2][0])/2,(f[0][1]+f[2][1])/2,(f[0][2]+f[2][2])/2]).w})).sort((a,b)=>b.d-a.d).forEach(q=>face(c,q.f,col,o));}
// vertical cylinder (base centre p)
function cyl3(c,p,r,h,col,o={}){const n=o.seg||18;const ring=y=>Array.from({length:n},(_,i)=>{const a=i/n*TAU;return [p[0]+Math.cos(a)*r,p[1]+y,p[2]+Math.sin(a)*r];});const B=ring(0),T=ring(h);
  const S=[];for(let i=0;i<n;i++){const j=(i+1)%n;S.push([B[j],B[i],T[i],T[j]]);}S.map(f=>({f,d:pp(f[0]).w+pp(f[1]).w})).sort((a,b)=>b.d-a.d).forEach(q=>face(c,q.f,col,Object.assign({},o,{lw:1.4})));face(c,T.slice().reverse(),o.top||col,o);}
// glowing particle
function glowDot(c,x,y,r,col='120,220,255',a=1){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(0.25,`rgba(${col},${0.9*a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8);c.restore();}
function glowAt(c,x,y,R,col,a){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.restore();}
// pit-space helpers: ellipse of the water surface at height y
function pitEllipse(y,r){const N=40;return Array.from({length:N},(_,i)=>{const a=i/N*TAU;return pp([Math.cos(a)*r,y,Math.sin(a)*r]);});}
function pitWater(c,t,level,o={}){// level 0..1 (bottom→near rim); translucent water with ripples + caustic sparkle
  const y=lerp(-NPIT.d+0.1,-0.35,level),r=lerp(NPIT.r*0.8,NPIT.r*0.985,level);const E=pitEllipse(y,r);if(E.some(q=>q.w<=0.05))return;
  c.save();c.beginPath();E.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();const cx=E.reduce((s,q)=>s+q.x,0)/E.length,cy=E.reduce((s,q)=>s+q.y,0)/E.length;
  const hot=o.hot||0;const g=c.createRadialGradient(cx,cy,10,cx,cy,Math.abs(E[0].x-cx)*1.1);g.addColorStop(0,hot>0?`rgba(${lerp(60,255,hot)|0},${lerp(150,120,hot)|0},${lerp(210,40,hot)|0},0.7)`:'rgba(70,160,220,0.62)');g.addColorStop(1,hot>0?`rgba(${lerp(30,200,hot)|0},${lerp(90,60,hot)|0},${lerp(160,20,hot)|0},0.8)`:'rgba(30,90,160,0.72)');c.fillStyle=g;c.fill();c.clip();
  c.strokeStyle=`rgba(255,255,255,${0.25})`;c.lineWidth=2;for(let k=0;k<5;k++){const rr=((t*0.35+k/5)%1)*r;const R2=pitEllipse(y,rr);c.beginPath();R2.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.globalAlpha=1-((t*0.35+k/5)%1);c.stroke();}c.globalAlpha=1;
  for(let i=0;i<30;i++){const a=hash(i)*TAU,rr=Math.sqrt(hash(i*3))*r;const q=pp([Math.cos(a)*rr,y,Math.sin(a)*rr]);c.fillStyle=`rgba(255,255,255,${0.5*Math.max(0,Math.sin(t*3+i*1.7))})`;c.fillRect(q.x,q.y,5,2);}
  if(o.boil){for(let i=0;i<40;i++){const a=hash(i*5)*TAU,rr=Math.sqrt(hash(i*7))*r;const q=pp([Math.cos(a)*rr,y,Math.sin(a)*rr]);const ph=(t*2+hash(i))%1;c.strokeStyle=`rgba(255,240,220,${o.boil*(1-ph)})`;c.lineWidth=2;c.beginPath();c.arc(q.x,q.y,2+ph*10,0,TAU);c.stroke();}}
  c.restore();c.strokeStyle='rgba(220,240,255,0.7)';c.lineWidth=3;c.beginPath();E.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.stroke();return {cx,cy};}
function steamPuffs(c,t,x,y,s,n=12,a=0.6,spd=1){c.save();c.filter='blur(6px)';for(let i=0;i<n;i++){const ph=(t*0.5*spd+i/n)%1;const px=x+Math.sin(ph*6+i)*30*s+(hash(i)-0.5)*40*s,py=y-ph*320*s;c.fillStyle=`rgba(245,245,250,${a*(1-ph)})`;c.beginPath();c.arc(px,py,(20+ph*70)*s,0,TAU);c.fill();}c.restore();}
function heatHaze(c,t,x,y,w,h,a){if(a<=0)return;c.save();c.globalAlpha=a;c.filter='blur(10px)';for(let i=0;i<10;i++){const ph=(t*0.7+i/10)%1;c.fillStyle='rgba(255,170,80,0.25)';c.beginPath();c.ellipse(x+Math.sin(t*3+i)*w*0.3,y-ph*h,w*0.3,30,0,0,TAU);c.fill();}c.restore();}
function gauge(c,x,y,r,v,label,o={}){c.save();c.translate(x,y);c.fillStyle='rgba(10,14,22,0.85)';c.strokeStyle='#e8eef4';c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.stroke();
  const a0=Math.PI*0.75,a1=Math.PI*2.25;for(let i=0;i<=10;i++){const a=lerp(a0,a1,i/10);c.strokeStyle=i>7?'#ff4a3a':'#c8d4e0';c.lineWidth=4;seg(c,Math.cos(a)*r*0.78,Math.sin(a)*r*0.78,Math.cos(a)*r*0.92,Math.sin(a)*r*0.92);}
  const a=lerp(a0,a1,clamp(v));c.strokeStyle=v>0.7?'#ff4a3a':'#ffd23f';c.lineWidth=8;c.lineCap='round';seg(c,0,0,Math.cos(a)*r*0.72,Math.sin(a)*r*0.72);c.fillStyle='#e8eef4';c.beginPath();c.arc(0,0,10,0,TAU);c.fill();
  txt(c,label,0,r*0.45,r*0.28,o.col||'#fff',{stroke:false});c.restore();}
function trefoil(c,x,y,r,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.fillStyle='#ffd23f';c.strokeStyle='#111';c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.stroke();c.fillStyle='#111';for(let k=0;k<3;k++){const a0=-Math.PI/2+k*TAU/3-0.5;c.beginPath();c.moveTo(Math.cos(a0)*r*0.22,Math.sin(a0)*r*0.22);c.arc(0,0,r*0.82,a0,a0+1.0);c.arc(0,0,r*0.22,a0+1.0,a0,true);c.fill();}c.beginPath();c.arc(0,0,r*0.14,0,TAU);c.fill();c.restore();}
function label3(c,s,p3,col='#fff',size=40,o={}){const q=pp(p3);if(q.w<=0.05)return;const k=o.k??1;if(k<=0)return;c.save();c.globalAlpha=clamp(k*2);txt(c,s,Math.max(130,Math.min(950,q.x+(o.dx||0))),q.y+(o.dy||-40),size,col,{sw:size*0.2});if(o.line){c.strokeStyle=col;c.lineWidth=3;seg(c,q.x,q.y,q.x+(o.dx||0),q.y+(o.dy||-40)+size*0.6);}c.restore();}
function fadeB(c,a){if(a<=0)return;c.fillStyle=`rgba(0,0,0,${clamp(a)})`;c.fillRect(0,0,W,H);}
// polyline flow along 3D path with moving dots
function flow(c,t,path,col,spd=1,n=16,r=7){const P=path.map(pp);if(P.some(q=>q.w<=0.05))return;let L=0;const sg=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);sg.push(l);L+=l;}
  for(let k=0;k<n;k++){let d=((t*spd*120+k*L/n)%L);let i=0;while(i<sg.length-1&&d>sg[i]){d-=sg[i];i++;}const f=sg[i]?d/sg[i]:0;glowDot(c,lerp(P[i].x,P[i+1].x,f),lerp(P[i].y,P[i+1].y,f),r,col,0.95);}}
