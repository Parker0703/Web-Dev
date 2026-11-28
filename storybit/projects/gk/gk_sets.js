'use strict';
// ===== the steppe, gers, the night river, the kurultai, the empire map (Style B canvas sets) =====
// steppe: o.sky = 'frost' (icy dusk) | 'winter' (grey day, snow) | 'night' | 'gold' (warm day) | 'storm'
function steppe(c,t,v={},o={}){const GY=o.GY||1300,sky=o.sky||'frost';c.save();dof(c,lensBlur(v),c=>{c.save();cam(c,v);
  const SK={frost:['#1e2a48','#7a7a9a','#e8b8a0'],winter:['#6a7488','#a8b0c0','#d8dce4'],night:['#060a18','#14203a','#2a3a5a'],gold:['#3a5a9a','#e8c890','#fff0c8'],storm:['#1a1e2a','#3a4050','#6a7080'],dawn:['#2a3a6a','#e89a70','#ffd8a0']}[sky];
  const g=c.createLinearGradient(0,-600,0,GY);g.addColorStop(0,SK[0]);g.addColorStop(0.6,SK[1]);g.addColorStop(1,SK[2]);c.fillStyle=g;c.fillRect(-2000,-600,5000,GY+700);
  if(sky==='night'){for(let i=0;i<220;i++){const x=hash(i)*3000-900,y=-600+hash(i*3)*(GY+300);c.fillStyle=`rgba(255,255,255,${0.3+0.7*hash(i*5)*(0.6+0.4*Math.sin(t*2+i))})`;c.fillRect(x,y,2+hash(i*7)*2,2+hash(i*7)*2);}
    const mx=o.moonX??780,my=GY-700;c.save();c.globalCompositeOperation='lighter';const mg=c.createRadialGradient(mx,my,0,mx,my,420);mg.addColorStop(0,'rgba(200,220,255,0.5)');mg.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=mg;c.fillRect(mx-420,my-420,840,840);c.restore();c.fillStyle='#eef2ff';c.beginPath();c.arc(mx,my,70,0,TAU);c.fill();c.fillStyle='rgba(180,190,220,0.5)';for(const [dx,dy,r] of [[-20,-10,14],[18,20,10],[10,-28,8]]){c.beginPath();c.arc(mx+dx,my+dy,r,0,TAU);c.fill();}}
  else if(sky!=='storm'&&sky!=='winter'){const sx=o.sunX??760,sy=GY-(sky==='gold'?520:150);c.fillStyle='#fff4dc';c.beginPath();c.arc(sx,sy,80,0,TAU);c.fill();c.save();c.globalCompositeOperation='lighter';const sg=c.createRadialGradient(sx,sy,0,sx,sy,900);sg.addColorStop(0,sky==='frost'?'rgba(255,170,140,0.55)':'rgba(255,220,150,0.6)');sg.addColorStop(1,'rgba(255,200,150,0)');c.fillStyle=sg;c.fillRect(-900,-600,2800,2400);c.restore();}
  // clouds
  for(let i=0;i<7;i++){const x=((hash(i)*2600+t*(10+i*3))%2600)-800,y=-260+hash(i*3)*560;c.fillStyle=sky==='night'?'rgba(30,40,70,0.6)':sky==='storm'?'rgba(30,34,44,0.85)':sky==='frost'?'rgba(120,110,140,0.55)':'rgba(255,250,240,0.6)';for(let k=0;k<5;k++){c.beginPath();c.ellipse(x+k*80,y+Math.sin(k)*16,90+hash(i+k)*50,40+hash(i*2+k)*20,0,0,TAU);c.fill();}}
  // far snowy mountains (Khentii), then rolling steppe bands
  const MT={frost:['#4a4a6a','#e8d8e0'],winter:['#7a8294','#eef0f6'],night:['#1a2438','#8a98b8'],gold:['#6a7a9a','#f4f0e8'],storm:['#3a4050','#9aa0b0'],dawn:['#5a5a7a','#f8e0d0']}[sky];
  c.fillStyle=MT[0];c.beginPath();c.moveTo(-2000,GY-180);for(let x=-2000;x<=3000;x+=60){const y=GY-260-Math.abs(Math.sin(x*0.004+1.3))*220-Math.sin(x*0.013)*40;c.lineTo(x,y);}c.lineTo(3000,GY);c.lineTo(-2000,GY);c.fill();
  c.fillStyle=MT[1];for(let x=-2000;x<=3000;x+=60){const y=GY-260-Math.abs(Math.sin(x*0.004+1.3))*220-Math.sin(x*0.013)*40;if(Math.abs(Math.sin(x*0.004+1.3))>0.75){c.beginPath();c.moveTo(x-50,y+46);c.lineTo(x,y);c.lineTo(x+50,y+46);c.fill();}}
  const snowy=sky==='frost'||sky==='winter'||sky==='night'||o.snow;
  const HC=snowy?(sky==='night'?['#2a3654','#334262','#3c4c70']:['#b8bccc','#cfd2dc','#e2e4ec']):['#8a8a5a','#7a8a4a','#6a7a3a'];
  const hill=(y0,amp,col,ph)=>{c.fillStyle=col;c.beginPath();c.moveTo(-2000,GY);for(let x=-2000;x<=3000;x+=50)c.lineTo(x,y0-Math.sin(x*0.0022+ph)*amp-Math.sin(x*0.006+ph*2)*amp*0.3);c.lineTo(3000,2800);c.lineTo(-2000,2800);c.fill();};
  hill(GY-110,60,HC[0],0.5);if(o.gers)for(const [x,sc] of o.gers)ger(c,x,GY-80,sc,t);
  if(o.far)o.far(c,GY);hill(GY-30,40,HC[1],1.9);hill(GY+50,30,HC[2],2.7);
  // ground detail: snow drifts + dry grass poking through / grass tufts
  for(let i=0;i<70;i++){const x=hash(i*7)*2400-700,y=GY+80+hash(i*3)*1100;if(snowy){c.fillStyle=sky==='night'?'rgba(120,140,190,0.35)':'rgba(255,255,255,0.8)';c.beginPath();c.ellipse(x,y,70+hash(i)*110,12,0,0,TAU);c.fill();}
    c.strokeStyle=snowy?(sky==='night'?'rgba(140,130,100,0.5)':'rgba(140,120,80,0.75)'):'rgba(70,80,30,0.7)';c.lineWidth=3;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(x+k*4,y);c.lineTo(x+k*9+Math.sin(t*2+i)*4,y-18-hash(i+k)*14);c.stroke();}}
  c.restore();});cam(c,v);if(o.world)o.world(c,GY);c.restore();
  // weather
  if(o.snowfall??(sky==='frost'||sky==='winter')){c.save();c.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<150;i++){const sp=0.5+hash(i*5);const x=(hash(i)*W+Math.sin(t*1.5+i)*30+t*(160+(o.wind||0))*sp)%W,y=(hash(i*3)*H+t*240*sp)%H;c.beginPath();c.arc(x,y,2+hash(i*7)*4,0,TAU);c.fill();}c.restore();}
  if(o.wind){c.save();c.strokeStyle='rgba(255,255,255,0.18)';c.lineWidth=2;for(let i=0;i<30;i++){const y=hash(i*3)*H,x=((hash(i)*1600+t*900)%1600)-300;seg(c,x,y,x+160+hash(i)*140,y+10);}c.restore();}}
// a felt ger (yurt): lattice wall, domed roof, roof ring, orange door, smoke
function ger(c,x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';const W2=110,H1=60,H2=50;
  c.fillStyle='rgba(0,0,0,0.25)';c.beginPath();c.ellipse(0,4,W2*1.15,14,0,0,TAU);c.fill();
  const g=c.createLinearGradient(-W2,0,W2,0);g.addColorStop(0,'#b8b0a0');g.addColorStop(0.45,'#f4efe4');g.addColorStop(1,'#a8a090');c.fillStyle=g;c.strokeStyle=K2;c.lineWidth=4;
  c.beginPath();c.moveTo(-W2,0);c.lineTo(-W2,-H1);c.quadraticCurveTo(0,-H1-H2*1.7,W2,-H1);c.lineTo(W2,0);c.quadraticCurveTo(0,10,-W2,0);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(90,60,40,0.7)';c.lineWidth=5;for(const yy of [-H1+6,-H1*0.45]){c.beginPath();c.moveTo(-W2,yy);c.quadraticCurveTo(0,yy+8,W2,yy);c.stroke();}
  c.strokeStyle='rgba(90,60,40,0.4)';c.lineWidth=2.5;for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*W2/5,-H1-8+Math.abs(i)*3);c.quadraticCurveTo(i*W2/9,-H1-H2*0.9,0,-H1-H2*0.82);c.stroke();}
  c.fillStyle='#c8641e';c.strokeStyle=K2;c.lineWidth=3;c.fillRect(-16,-46,32,46);c.strokeRect(-16,-46,32,46);c.fillStyle='#e8a030';c.fillRect(-12,-40,24,8);
  if(o.smoke!==0)for(let i=0;i<5;i++){const p=((t*0.35+i/5)%1);c.fillStyle=`rgba(200,200,210,${0.4*(1-p)})`;c.beginPath();c.arc(Math.sin(p*5+i)*10+p*40,-H1-H2*0.8-p*260,10+p*30,0,TAU);c.fill();}c.restore();}
// the night river: dark water with moon reflection, reeds, ice at the banks
function river(c,t,v={},o={}){steppe(c,t,v,{sky:'night',GY:o.GY||1100,snowfall:false,world:(c2,GY)=>{
  const wy=GY+120;const g=c2.createLinearGradient(0,wy,0,2200);g.addColorStop(0,'#1a2a48');g.addColorStop(1,'#060c1a');c2.fillStyle=g;c2.fillRect(-1000,wy,3200,2000);
  c2.save();c2.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const y=wy+20+i*18,w=(60-i)*3+Math.sin(t*2+i)*20;c2.fillStyle=`rgba(180,200,255,${0.25*(1-i/40)})`;c2.fillRect(780-w/2+Math.sin(t*1.5+i*0.7)*14,y,w,4);}c2.restore();
  c2.strokeStyle='rgba(150,180,230,0.25)';c2.lineWidth=3;for(let i=0;i<24;i++){const y=wy+40+hash(i)*900,x=((hash(i*3)*1600+t*50)%1600)-300;seg(c2,x,y,x+120,y);}
  c2.fillStyle='rgba(220,235,255,0.55)';c2.beginPath();c2.moveTo(-1000,wy);c2.lineTo(2200,wy);c2.lineTo(2200,wy+24);for(let x=2200;x>=-1000;x-=60)c2.lineTo(x,wy+16+hash(x)*20);c2.closePath();c2.fill();
  for(let i=0;i<30;i++){const x=-100+i*45+hash(i)*20,h=120+hash(i*3)*120;c2.strokeStyle='#0c1424';c2.lineWidth=5;c2.beginPath();c2.moveTo(x,wy+40);c2.quadraticCurveTo(x+Math.sin(t+i)*10,wy-h*0.5,x+Math.sin(t*0.8+i)*20,wy-h+40);c2.stroke();}
  if(o.world)o.world(c2,GY,wy);}});}
// tug banners: nine white horse-tail standards of the kurultai
function tug(c,x,y,s,t,col='#f4f0e8'){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#3a2a1a';c.lineWidth=7;seg(c,0,0,0,-420);c.fillStyle='#c8a040';c.strokeStyle=K2;c.lineWidth=3;c.beginPath();c.moveTo(0,-470);c.lineTo(-14,-420);c.lineTo(14,-420);c.closePath();c.fill();c.stroke();
  c.fillStyle='#8a6a3a';c.beginPath();c.ellipse(0,-414,28,10,0,0,TAU);c.fill();c.stroke();for(let i=0;i<14;i++){const a=-0.6+i/13*1.2;c.strokeStyle=col;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(0,-410);c.quadraticCurveTo(Math.sin(a)*40+Math.sin(t*3+i)*6,-330,Math.sin(a)*46+Math.sin(t*2.4+i)*14,-250-hash(i)*30);c.stroke();}c.restore();}
// Asia map with the empire spreading (approx. coastlines, lon/lat)
const ASIA=[[26,41],[36,36],[35,31],[44,30],[48,30],[56,25],[57,20],[62,25],[67,24],[73,21],[77,8],[80,15],[88,22],[94,16],[98,8],[104,1],[104,10],[109,12],[106,20],[110,21],[117,23],[122,31],[121,37],[118,38],[121,41],[126,38],[129,35],[129,42],[135,43],[140,48],[141,53],[135,55],[140,60],[160,61],[170,66],[180,68],[180,74],[140,73],[110,77],[80,73],[68,69],[60,69],[50,68],[40,66],[30,60],[30,48],[28,45]];
const MONGOL1227=[[50,42],[54,47],[60,48],[68,43],[60,37],[62,33],[70,34],[76,38],[80,42],[88,42],[92,40],[98,36],[104,36],[108,38],[114,40],[118,42],[124,44],[126,48],[122,52],[114,52],[104,54],[94,54],[86,52],[76,50],[66,52],[58,52],[52,48]];
function asiaMap(c,t,o={}){const z=o.z||1,cx=o.cx??85,cy=o.cy??42,S=9.5*z;const P=([lo,la])=>[540+(lo-cx)*S,960-(la-cy)*S*1.25];
  c.fillStyle='#10243a';c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,0.05)';c.lineWidth=2;for(let lo=0;lo<=180;lo+=10){const a=P([lo,0]),b=P([lo,80]);seg(c,a[0],a[1],b[0],b[1]);}for(let la=0;la<=80;la+=10){const a=P([0,la]),b=P([180,la]);seg(c,a[0],a[1],b[0],b[1]);}
  const poly=(L,fill,stroke,lw=3)=>{c.beginPath();L.forEach((q,i)=>{const p=P(q);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);});c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
  poly(ASIA,'#c8b07a','#f4e8c8',3);c.save();c.beginPath();ASIA.forEach((q,i)=>{const p=P(q);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);});c.closePath();c.clip();for(let i=0;i<700;i++){c.fillStyle=`rgba(${hash(i)>0.5?'120,90,50':'255,240,200'},0.12)`;c.beginPath();c.arc(hash(i*1.3)*W,hash(i*2.9)*H,2+hash(i*5)*7,0,TAU);c.fill();}c.restore();
  const k=clamp(o.grow??1);if(k>0){const ctr=[103,47];const L=MONGOL1227.map(([lo,la])=>[lerp(ctr[0],lo,k),lerp(ctr[1],la,k)]);c.save();poly(L,`rgba(200,40,30,${0.55+0.1*Math.sin(t*3)})`,'#ffb0a0',4);c.restore();}
  const lab=(s,q,col='#fff',sz=38)=>{const p=P(q);txt(c,s,p[0],p[1],sz,col,{sw:9});};lab('MONGOLIA',[103,47],'#fff');if(o.labels){lab('CHINA',[112,35],'#f4e8c8',34);lab('PERSIA',[56,33],'#f4e8c8',34);}vignette(c,0.4);}
