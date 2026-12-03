'use strict';
// ===================== Harrison Okene, 2013 · 60 hours in an air pocket · shots =====================
KEY.clear();['TRAPPED','SINKING','30','LIGHT','OUT','DEAD','HARRISON','OKENE','IMPOSSIBLE','2013','CAPSIZED','NIGERIA','COOK','BATHROOM','UNEXPECTED','AIR','POCKET','OXYGEN','ALIVE','60','HOURS','DARKNESS','FREEZING','DIVERS','BODIES','MOVING','HAND','THREE','DAYS','SURFACE'].forEach(k=>KEY.add(k));
const XO={};
function glowAt(c,x,y,R,col,a){if(a<=0)return;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.restore();}
function glowDot(c,x,y,r,col='200,230,255',a=1){glowAt(c,x,y,r*4,col,a);}
function label3x(c,t,s,x,y,k,col='#8ad8ff'){if(k<=0)return;c.save();c.globalAlpha=clamp(k*2);c.fillStyle='rgba(6,12,18,0.85)';c.strokeStyle=col;c.lineWidth=4;c.font='900 44px "Inter Display"';const w=c.measureText(s).width+70;c.beginPath();c.roundRect(x-w/2,y-40,w,80,40);c.fill();c.stroke();txt(c,s,x,y+2,44,col,{stroke:false,ls:4});c.restore();}
function stamp2(c,s,x,y,k,col,size=120){if(k<=0)return;c.save();c.translate(x,y);const sc=lerp(2,1,eo(clamp(k*1.6)));c.scale(sc,sc);c.globalAlpha=clamp(k*3);txt(c,s,0,0,size,col,{sw:size*0.18});c.restore();}
function fadeB(c,a){if(a<=0)return;c.fillStyle=`rgba(0,0,0,${clamp(a)})`;c.fillRect(0,0,W,H);}
function bubbles(c,t,x0,x1,y0,y1,n=30,a=0.6){c.save();for(let i=0;i<n;i++){const ph=(t*(0.25+hash(i)*0.3)+hash(i*3))%1;const x=lerp(x0,x1,hash(i*5))+Math.sin(t*3+i)*10,y=lerp(y1,y0,ph);c.strokeStyle=`rgba(220,245,255,${a*(1-ph*0.6)})`;c.lineWidth=2;c.beginPath();c.arc(x,y,2+hash(i*7)*7,0,TAU);c.stroke();}c.restore();}
function particles(c,t,n=60,a=0.35){c.save();for(let i=0;i<n;i++){const x=((hash(i)*W+t*12*(hash(i*3)-0.5)*4)+W)%W,y=((hash(i*5)*H-t*(6+hash(i*7)*10))+H*10)%H;c.fillStyle=`rgba(200,230,240,${a*hash(i*9)})`;c.fillRect(x,y,2+hash(i)*2,2+hash(i)*2);}c.restore();}
function caustics(c,t,a=0.12){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=hash(i)*W+Math.sin(t*0.6+i)*60;const g=c.createLinearGradient(x,0,x+160,H);g.addColorStop(0,`rgba(140,220,255,${a})`);g.addColorStop(1,'rgba(140,220,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-30,0);c.lineTo(x+40,0);c.lineTo(x+260,H);c.lineTo(x+120,H);c.fill();}c.restore();}
// ---------- the bathroom: water volume + air pocket (wl = water level in metres above the room's bottom) ----------
const RW=1.2,RD=1.0,RH=2.4;
function bathWater(c,t,wl,o={}){const S=[[-RW,wl,-RD],[RW,wl,-RD],[RW,wl,RD],[-RW,wl,RD]].map(pp),Fr=[[-RW,-0.02,RD],[RW,-0.02,RD],[RW,wl,RD],[-RW,wl,RD]].map(pp);if(S.concat(Fr).some(q=>q.w<=0.05))return;
  const poly=(P,fill)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fillStyle=fill;c.fill();};
  const deep=o.dark?0.78:0.6;poly(S,`rgba(30,90,120,${deep*0.7})`);const g=c.createLinearGradient(0,Fr[3].y,0,Fr[0].y);g.addColorStop(0,`rgba(30,100,130,${deep*0.75})`);g.addColorStop(1,`rgba(6,30,46,${deep+0.15})`);poly(Fr,g);
  c.save();c.beginPath();S.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.clip();for(let k=0;k<4;k++){const ph=(t*0.5+k/4)%1;c.strokeStyle=`rgba(200,240,255,${0.35*(1-ph)})`;c.lineWidth=2;const m=pp([o.rx??0,wl,o.rz??0.2]);c.beginPath();c.ellipse(m.x,m.y,ph*300,ph*60,0,0,TAU);c.stroke();}c.restore();
  c.save();c.beginPath();Fr.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.clip();bubbles(c,t,Fr[0].x,Fr[1].x,Fr[3].y,Fr[0].y,22,0.45);c.restore();
  c.strokeStyle='rgba(220,245,255,0.85)';c.lineWidth=3;c.beginPath();for(let i=0;i<=40;i++){const x=lerp(-RW,RW,i/40);const q=pp([x,wl+Math.sin(t*3+x*5)*0.015,RD]);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}c.stroke();}
// Harrison in the room, waist-deep; o.cold → shiver, o.hand raised etc.
function harrisonBath(c,t,pos,o={}){const sh=o.cold?Math.sin(t*40)*1.2:0;return who(c,o.kind||'harrisonW',pos,F(o.e||'wide',o.b||'worried',o.m||'o',Object.assign({seed:3,dx:sh,sweat:o.sweat},o.extra||{})));}
function torch(c,x,y,ang,len,a=0.5){c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(x,y,x+Math.cos(ang)*len,y+Math.sin(ang)*len);g.addColorStop(0,`rgba(255,250,220,${a})`);g.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=g;const w=0.32;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(ang-w)*len,y+Math.sin(ang-w)*len);c.lineTo(x+Math.cos(ang+w)*len,y+Math.sin(ang+w)*len);c.closePath();c.fill();c.restore();glowAt(c,x,y,60,'255,250,220',a);}
function depthGauge(c,k,m,x=860,y=560){if(k<=0)return;c.save();c.globalAlpha=clamp(k*2);c.translate(x,y);c.fillStyle='rgba(6,14,22,0.88)';c.strokeStyle='#8ad8ff';c.lineWidth=5;c.beginPath();c.arc(0,0,120,0,TAU);c.fill();c.stroke();for(let i=0;i<12;i++){const a=i/12*TAU;c.strokeStyle='#8ad8ff';c.lineWidth=3;seg(c,Math.cos(a)*96,Math.sin(a)*96,Math.cos(a)*110,Math.sin(a)*110);}
  txt(c,Math.round(m)+' M',0,6,52,'#ffffff',{stroke:false});txt(c,'DEPTH',0,56,22,'#8ad8ff',{stroke:false,ls:4});c.restore();}
const WL=1.25,HP=[0.05,0,0.15];
function bathScene(c,t,wl,actors,o={}){const A=actors.slice().sort((a,b)=>pp(b[0]).w-pp(a[0]).w);A.forEach(([p,f])=>f());bathWater(c,t,wl,o);
  A.forEach(([p,f])=>{const q=pp([p[0],wl,p[2]]);c.save();c.beginPath();c.rect(-2000,-2000,6000,q.y+2000);c.clip();f();c.restore();});
  A.forEach(([p,f])=>{const a=pp([p[0]-0.35,wl,p[2]]),b=pp([p[0]+0.35,wl,p[2]]);c.strokeStyle='rgba(220,245,255,0.8)';c.lineWidth=3;c.beginPath();c.ellipse((a.x+b.x)/2,a.y,Math.abs(b.x-a.x)/2,8,0,0,TAU);c.stroke();});}
// ---------- SHOTS ----------
// 1 · "Imagine being trapped inside a sinking ship, 30 meters beneath the ocean." the room tilts, water rushes in, then the depth gauge spins to 30
XO.hook=(c,t,u,d)=>{const rot=Math.sin(Math.min(u,2.2)*1.3)*0.08*(1-clamp(u/3));camAt(c,'o_bath',[0,1.2,0],1.08,{r:rot});const wl=lerp(0.3,WL+0.2,eo(clamp(u/3.6)));
  bathScene(c,t,wl,[[HP,()=>harrisonBath(c,t,HP,{e:'shock',b:'up',m:'scream'})]]);c.restore();particles(c,t,40,0.3);cgrade(c,t,{tint:'rgba(20,60,90,0.45)',v:0.75});
  for(let i=0;i<10;i++){const ph=(t*1.6+i/10)%1;c.strokeStyle=`rgba(200,240,255,${0.5*(1-ph)})`;c.lineWidth=6;seg(c,980-hash(i)*60,ph*900,940-hash(i)*60,ph*900+120);}
  depthGauge(c,clamp((t-TW('30'))/0.3),lerp(0,30,eo(clamp((t-TW('30'))/1.2))));};
// 2 · "No light. No way out." the light flickers out; the door is under water
XO.nolight=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.04+u*0.03,{});bathScene(c,t,WL,[[HP,()=>harrisonBath(c,t,HP,{e:'wide',b:'worried',m:'grit'})]],{dark:1});c.restore();const off=t>TW('light')+0.1;
  if(!off||Math.sin(t*50)>0.4){glowAt(c,540,300,500,'255,240,200',0.25);}regrade(c,`brightness(${off?0.45:0.85})`);cgrade(c,t,{tint:'rgba(10,40,70,0.5)',v:0.85});
  const k=clamp((t-TW('way')+0.1)/0.3);if(k>0){const dq=pp([RW,0.9,0.2]);label3x(c,t,'DOOR: UNDERWATER',540,560,k,'#ff6a5a');}};
// 3 · "And everyone thinks you're dead." on the surface: the dive ship searches a slick of debris at dawn
XO.dead=(c,t,u,d)=>{camAt(c,'o_ship',[8,4,-30],1.0+u*0.03,{});c.restore();cgrade(c,t,{flare:[240,620],v:0.55});
  for(let i=0;i<14;i++){const x=200+hash(i)*700,y=1180+hash(i*3)*260+Math.sin(t*1.5+i)*8;c.fillStyle=['#e87a1a','#7a5a3a','#e8e4dc','#2a2a2a'][i%4];c.strokeStyle=OL;c.lineWidth=3;c.save();c.translate(x,y);c.rotate(hash(i*5)*3);c.fillRect(-18-hash(i)*20,-6,36+hash(i)*40,12);c.strokeRect(-18-hash(i)*20,-6,36+hash(i)*40,12);c.restore();}
  stamp2(c,'NO SURVIVORS',540,560,clamp((t-TW('dead')+0.1)/0.25),'#ff4a3a',90);};
// 4 · "But Harrison Okene was about to survive something almost impossible." on deck before the storm, name tag
XO.intro=(c,t,u,d)=>{camAt(c,'o_up',[0,3,0],1.0+u*0.03,hh(t,3));c.restore();regrade(c,'blur(5px) brightness(0.85)');cgrade(c,t,{v:0.55});
  who(c,'harrison',[0,0,0],F('focus','flat','smile',{seed:3,abs:{x:540,y:2080,s:3.1}}));tagC(c,540,420,'HARRISON OKENE · SHIP\'S COOK',clamp((t-TW('okene'))/0.3));};
// 5 · "In 2013, a tugboat capsized off the coast of Nigeria." 2013 → the tug rolls over in the swell
XO.capsize=(c,t,u,d)=>{const tr=TW('capsized')-0.2;const id=t<tr?'o_up':t<tr+0.9?'o_roll':'o_down';camAt(c,id,[0,2,0],1.0+u*0.02,dzSh(t,t>tr?8:3));c.restore();if(Math.abs(t-tr)<0.08||Math.abs(t-tr-0.9)<0.08){c.fillStyle='rgba(255,255,255,0.35)';c.fillRect(0,0,W,H);}
  for(let i=0;i<120;i++){const x=(hash(i)*W+t*200)%W,y=(hash(i*3)*H+t*1400)%H;c.strokeStyle='rgba(200,210,230,0.4)';c.lineWidth=2;seg(c,x,y,x-14,y+40);}cgrade(c,t,{tint:'rgba(30,40,60,0.4)',v:0.7});
  dzYear(c,'2013',clamp((t-TW('2013')+0.1)/0.35));tagC(c,540,560,'OFF THE COAST OF NIGERIA',clamp((t-TW('nigeria')+0.2)/0.3));};
// 6 · "As the ship sank, Harrison, a cook aboard the vessel, became trapped inside a tiny bathroom." the wreck sinks to the bottom → inside, the water rises
XO.sank=(c,t,u,d)=>{const ti=TW('trapped')-0.3;if(t<ti){camAt(c,'o_bed',[0,5,0],1.0+u*0.03,{});c.restore();caustics(c,t);particles(c,t);cgrade(c,t,{v:0.65});depthGauge(c,1,30);
    const k=clamp((t-TW('cook')+0.1)/0.3);if(k>0)label3x(c,t,'SHIP\'S COOK',540,420,k,'#ffd23f');return;}
  camAt(c,'o_bath',[0,1.2,0],1.06+(t-ti)*0.03,{});const wl=lerp(0.6,WL+0.15,eo(clamp((t-ti)/1.4)));bathScene(c,t,wl,[[HP,()=>harrisonBath(c,t,HP,{e:'shock',b:'up',m:'scream'})]]);c.restore();cgrade(c,t,{tint:'rgba(20,60,90,0.45)',v:0.75});
  tagC(c,540,420,'A TINY BATHROOM',clamp((t-TW('bathroom')+0.1)/0.3));};
// 7 · "Then something unexpected happened." the water stops rising; it stalls just under his chin
XO.unexp=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.06+u*0.04,{});const wl=WL+0.15-0.15*eo(clamp(u/1.2));bathScene(c,t,wl,[[HP,()=>harrisonBath(c,t,HP,{e:'wide',b:'up',m:'o'})]]);c.restore();cgrade(c,t,{tint:'rgba(20,60,90,0.45)',v:0.75});
  const q=clamp((u-0.6)/0.3);if(q>0)stamp2(c,'?',840,560,q,'#ffd23f',160);};
// 8 · "An air pocket formed inside the room." the trapped air is shown: a bracket over the pocket
XO.pocket=(c,t,u,d)=>{camAt(c,'o_bath',[0,1.2,0],1.06,{});bathScene(c,t,WL,[[HP,()=>harrisonBath(c,t,HP,{e:'wide',b:'up',m:'o'})]]);const a=pp([-RW,RH,RD]),b=pp([-RW,WL,RD]);c.restore();cgrade(c,t,{tint:'rgba(20,60,90,0.4)',v:0.7});
  const k=clamp((t-TW('pocket')+0.1)/0.4);if(k>0){c.save();c.globalAlpha=k;const m=c.getTransform();c.fillStyle='rgba(140,220,255,0.12)';c.fillRect(120,300,840,530);c.strokeStyle='#8ad8ff';c.lineWidth=6;c.setLineDash([18,10]);c.strokeRect(120,300,840,530);c.setLineDash([]);c.restore();label3x(c,t,'AIR POCKET',540,300,k,'#8ad8ff');}
  for(let i=0;i<16;i++){const ph=(t*0.6+i/16)%1;c.fillStyle=`rgba(200,240,255,${0.5*(1-ph)})`;c.beginPath();c.arc(150+hash(i)*780,820-ph*480,3+hash(i*3)*3,0,TAU);c.fill();}};
// 9 · "It gave him just enough oxygen to stay alive." he gasps the air; O2 bar
XO.oxygen=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.1+u*0.04,{});bathScene(c,t,WL,[[HP,()=>harrisonBath(c,t,HP,{e:'closed',b:'worried',m:'o'})]]);c.restore();cgrade(c,t,{tint:'rgba(20,60,90,0.4)',v:0.75});
  for(let i=0;i<3;i++){const ph=((t*0.9+i/3)%1);c.save();c.globalAlpha=0.5*(1-ph);c.fillStyle='#e8f6ff';c.beginPath();c.arc(560+Math.sin(i)*20,780-ph*160,12+ph*30,0,TAU);c.fill();c.restore();}
  const k=clamp((t-TW('oxygen')+0.2)/0.3);if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(6,14,22,0.88)';c.strokeStyle='#8ad8ff';c.lineWidth=5;c.beginPath();c.roundRect(240,380,600,140,24);c.fill();c.stroke();txt(c,'OXYGEN',380,450,40,'#8ad8ff',{stroke:false,ls:4});c.fillStyle='#2a3448';c.fillRect(500,428,300,44);const v=0.62-0.04*Math.sin(t);c.fillStyle=v>0.3?'#4ade80':'#ff5a4a';c.fillRect(500,428,300*v,44);c.restore();}};
// 10 · "But could he survive until someone found him?" the wreck on the seabed, one tiny pocket of light inside
XO.could=(c,t,u,d)=>{camAt(c,'o_bed',[0,5,0],lerp(1.15,1.0,eo(clamp(u/d))),{});const q=pp([1,5.5,2]);c.restore();caustics(c,t);particles(c,t);glowAt(c,q.x,q.y,180,'140,220,255',0.35+0.15*Math.sin(t*2));cgrade(c,t,{v:0.7});stamp2(c,'?',540,520,clamp((t-TW('found'))/0.25),'#ffd23f',170);};
// 11 · "For nearly 60 hours … darkness … freezing seawater … no idea if rescue was coming." near-black room, shivering, the clock spins
XO.hours=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.08+u*0.02,{});bathScene(c,t,WL,[[HP,()=>harrisonBath(c,t,HP,{e:'half',b:'worried',m:'grit',cold:t>TW('freezing')-0.2})]],{dark:1});c.restore();regrade(c,'brightness(0.4) saturate(0.6)');cgrade(c,t,{tint:'rgba(10,30,60,0.55)',v:0.9});
  const k=clamp((t-TW('60')+0.2)/0.3);if(k>0){const h=Math.min(60,Math.round(lerp(0,60,clamp((t-TW('60'))/5.5))));c.save();c.globalAlpha=k;c.fillStyle='rgba(6,10,16,0.85)';c.strokeStyle='#e8eef4';c.lineWidth=5;c.beginPath();c.roundRect(300,360,480,180,26);c.fill();c.stroke();txt(c,String(h).padStart(2,'0')+':00',540,438,96,'#ffffff',{stroke:false});txt(c,'HOURS TRAPPED',540,508,28,'#8ad8ff',{stroke:false,ls:4});c.restore();}
  if(t>TW('freezing')-0.2){c.save();c.globalAlpha=0.25;c.strokeStyle='#bfe8ff';c.lineWidth=3;for(let i=0;i<20;i++){const x=hash(i)*W,y=hash(i*3)*H;seg(c,x,y,x+20,y+20);seg(c,x+20,y,x,y+20);}c.restore();}};
// 12 · "Then divers arrived to recover the bodies." dawn, the dive ship, divers drop in
XO.divers=(c,t,u,d)=>{camAt(c,'o_ship',[8,4,-30],1.06+u*0.03,{});c.restore();cgrade(c,t,{flare:[240,620],v:0.5});
  for(let i=0;i<3;i++){const k=clamp((u-0.3-i*0.4)/0.8);if(k<=0)continue;const x=420+i*180,y=lerp(860,1250,k*k);c.save();if(k>=1){c.globalAlpha=0;}tanks(c,null,{abs:{x,y,s:1.4}});who(c,i%2?'diver2':'diver',[0,0,0],F('focus','flat','flat',{seed:40+i,abs:{x,y,s:1.4}}));c.restore();
    if(k>0.85){const sp=clamp((k-0.85)/0.15);for(let j=0;j<10;j++){c.fillStyle=`rgba(255,255,255,${0.8*(1-sp)})`;c.beginPath();c.arc(x+(hash(j+i)-0.5)*120*sp,1240-hash(j*3)*120*sp,6,0,TAU);c.fill();}}}
  tagC(c,540,420,'RECOVERY DIVERS',clamp((t-TW('divers'))/0.3));};
// 13 · "One diver entered the wreckage and suddenly spotted something moving." inside the wreck: a torch beam cuts the dark
XO.inside=(c,t,u,d)=>{camAt(c,'o_bedL',[2,3,0],1.08+u*0.04,{});c.restore();regrade(c,'brightness(0.5)');particles(c,t,80,0.4);
  tanks(c,null,{abs:{x:300,y:1720,s:2.2}});who(c,'diver',[0,0,0],F('focus','flat','flat',{seed:41,f:1,view:'3q',abs:{x:300,y:1720,s:2.2},hf:[120,-150]}));torch(c,430,1020,-0.35+Math.sin(t*1.2)*0.15,900,0.55);
  const k=clamp((t-TW('moving')+0.3)/0.3);if(k>0){c.save();c.globalAlpha=k*(0.5+0.5*Math.sin(t*9));c.fillStyle='#c89a76';c.beginPath();c.arc(860,700,14,0,TAU);c.fill();c.restore();}cgrade(c,t,{tint:'rgba(10,40,60,0.45)',v:0.85});};
// 14 · "A hand." a hand rises out of the black water into the torch beam
function handUp(c,x,y,sc,t){c.save();c.translate(x,y);c.scale(sc,sc);c.lineJoin='round';const g=c.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#5a3622');g.addColorStop(0.45,'#8a5a3a');g.addColorStop(1,'#4a2c1a');c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=6;
  c.beginPath();c.moveTo(-34,300);c.lineTo(-40,40);c.quadraticCurveTo(-48,-20,-44,-50);c.lineTo(44,-50);c.quadraticCurveTo(50,-10,40,40);c.lineTo(34,300);c.closePath();c.fill();c.stroke();
  const F2=[[-36,-50,-0.18,92],[-12,-56,-0.05,112],[12,-56,0.05,106],[34,-50,0.16,86]];const tw=Math.sin(t*5)*0.04;
  for(const [fx,fy,a,L] of F2){c.save();c.translate(fx,fy);c.rotate(a+tw);c.beginPath();c.roundRect(-11,-L,22,L+10,11);c.fill();c.stroke();c.strokeStyle='rgba(40,20,10,0.5)';c.lineWidth=2;seg(c,-6,-L*0.45,6,-L*0.45);seg(c,-6,-L*0.72,6,-L*0.72);c.fillStyle='rgba(240,200,180,0.6)';c.beginPath();c.ellipse(0,-L+8,6,8,0,0,TAU);c.fill();c.restore();}
  c.save();c.translate(-46,10);c.rotate(-0.8);c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=6;c.beginPath();c.roundRect(-11,-70,22,80,11);c.fill();c.stroke();c.restore();
  c.strokeStyle='rgba(30,14,6,0.45)';c.lineWidth=3;c.beginPath();c.moveTo(-30,0);c.quadraticCurveTo(0,20,30,-6);c.stroke();c.fillStyle='rgba(255,255,255,0.18)';c.beginPath();c.ellipse(-20,60,8,70,0.05,0,TAU);c.fill();c.restore();}
XO.hand=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.25,{});bathWater(c,t,WL,{dark:1});const wq=pp([0.1,WL,0.4]);c.restore();regrade(c,'brightness(0.35)');torch(c,180,300,0.75,1200,0.6);const k=eo(clamp(u/0.6));
  c.save();c.beginPath();c.rect(0,0,W,1120);c.clip();handUp(c,560,1340-k*420,1.15,t);c.restore();c.save();c.globalAlpha=0.55;c.beginPath();c.rect(0,1120,W,H);c.clip();handUp(c,560,1340-k*420,1.15,t);c.restore();
  c.strokeStyle='rgba(220,245,255,0.85)';c.lineWidth=4;c.beginPath();c.ellipse(560,1122,90,16,0,0,TAU);c.stroke();for(let i=0;i<10;i++){const ph=(t*1.2+i/10)%1;c.fillStyle=`rgba(220,245,255,${0.7*(1-ph)})`;c.beginPath();c.arc(500+hash(i)*120,1110-ph*60-ph*ph*30,3+hash(i*3)*4,0,TAU);c.fill();}cgrade(c,t,{tint:'rgba(10,40,60,0.4)',v:0.8});};
XO.recoil=(c,t,u,d)=>{camAt(c,'o_bedL',[2,3,0],1.15,dzSh(t,u<0.4?10:0));c.restore();regrade(c,'brightness(0.45)');particles(c,t,80,0.4);
  tanks(c,null,{abs:{x:540,y:1780,s:2.7}});who(c,'diver',[0,0,0],F('shock','up','scream',{seed:41,abs:{x:540,y:1780,s:2.7}}));cgrade(c,t,{tint:'rgba(10,40,60,0.45)',v:0.8});};
// 16 · "It was Harrison." his face in the beam
XO.itwas=(c,t,u,d)=>{camAt(c,'o_bathC',[0,1.6,0],1.2+u*0.04,{});bathScene(c,t,WL,[[HP,()=>harrisonBath(c,t,HP,{e:'wide',b:'up',m:'o'})]],{dark:1});c.restore();regrade(c,'brightness(0.55)');torch(c,1000,300,2.3,1100,0.55);cgrade(c,t,{tint:'rgba(10,40,60,0.35)',v:0.8});
  tagC(c,540,420,'HARRISON OKENE',clamp((t-TW('harrison',2))/0.3),'#ffd23f');};
// 17 · "He was alive." diver and Harrison, the diver's hand on his shoulder, Harrison weeps with relief
XO.alive=(c,t,u,d)=>{camAt(c,'o_bath',[0,1.2,0],1.1,{});const hp=[-0.5,0,0.15],dp=[0.6,0,0.25];bathScene(c,t,WL,[[hp,()=>harrisonBath(c,t,hp,{e:'happy',b:'up',m:'smile'})],[dp,()=>{tanks(c,dp);who(c,'diver',dp,F('happy','up','smile',{seed:41,f:-1,view:'3q',hf:[-70,30]}));}]]);c.restore();torch(c,900,520,2.6,900,0.4);cgrade(c,t,{tint:'rgba(20,60,90,0.35)',v:0.7});
  stamp2(c,'ALIVE',540,440,clamp((t-TW('alive'))/0.25),'#4ade80',130);};
// 18 · "The divers had come expecting to find bodies." the wreck wide with divers' lights
XO.expect=(c,t,u,d)=>{camAt(c,'o_bed',[0,5,0],1.04+u*0.02,{});const L=[[4,4,6],[-3,6,4]];const P=L.map(pp);c.restore();caustics(c,t);particles(c,t);P.forEach((q,i)=>{torch(c,q.x,q.y,0.6+i*1.6+Math.sin(t+i)*0.2,500,0.4);glowDot(c,q.x,q.y,10,'255,250,220',0.9);});cgrade(c,t,{v:0.7});};
// 19 · "Instead, they discovered a man who had survived almost three days at the bottom of the ocean." the counter + Harrison
XO.three=(c,t,u,d)=>{camAt(c,'o_bed',[0,5,0],1.1,{});c.restore();regrade(c,'blur(6px) brightness(0.6)');cgrade(c,t,{v:0.7});who(c,'harrisonW',[0,0,0],F('happy','up','smile',{seed:3,abs:{x:540,y:1820,s:2.8}}));
  const k=clamp((t-TW('three')+0.2)/0.3);if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(6,10,16,0.88)';c.strokeStyle='#ffd23f';c.lineWidth=5;c.beginPath();c.roundRect(240,360,600,210,26);c.fill();c.stroke();txt(c,'~60 HOURS',540,445,86,'#ffd23f',{stroke:false});txt(c,'30 M DOWN · IN AN AIR POCKET',540,520,26,'#e8eef4',{stroke:false,ls:2});c.restore();}};
// 20 · "And somehow, he made it back to the surface." sunrise above the sea, light breaking through → fade
XO.surface=(c,t,u,d)=>{camAt(c,'o_ship',[8,4,-30],lerp(1.12,1.0,eo(clamp(u/d))),{});c.restore();cgrade(c,t,{flare:[240,620],v:0.45});glowAt(c,240,620,900,'255,210,150',0.4*clamp(u/1.5));fadeB(c,(t-(END-1.7))/1.7);};
const XSEQ=[['hook',0],['nolight',LT(1)-0.1],['dead',LT(2)-0.1],['intro',LT(3)-0.1],['capsize',LT(4)-0.1],['sank',LT(5)-0.1],['unexp',LT(6)-0.1],['pocket',LT(7)-0.1],['oxygen',LT(8)-0.1],['could',LT(9)-0.1],['hours',LT(10)-0.1],
  ['divers',LT(11)-0.1],['inside',LT(12)-0.1],['hand',LT(13)-0.1],['recoil',LT(14)-0.1],['itwas',LT(15)-0.1],['alive',LT(16)-0.1],['expect',LT(17)-0.1],['three',LT(18)-0.1],['surface',LT(19)-0.1]];
SHOTS.length=0;XSEQ.forEach(([k,t0],i)=>{const t1=i+1<XSEQ.length?XSEQ[i+1][1]:END;SHOTS.push([t0,(c,t)=>XO[k](c,t,t-t0,t1-t0)]);});SHOTS.sort((a,b)=>a[0]-b[0]);
