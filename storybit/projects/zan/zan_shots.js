'use strict';
// ===================== The Anglo-Zanzibar War, 27 Aug 1896 · 38 minutes · shots =====================
KEY.clear();['WAR','LOST','LUNCH','1896','BRITISH','EMPIRE','ZANZIBAR','ISLAND','AFRICA','SULTAN','DIED','KHALID','BARGHASH','THRONE','APPROVAL','ONE','DEMAND','LEAVE','PALACE','REFUSED','ULTIMATUM','STILL','WARSHIPS','FIRE','OUTMATCHED','HIT','COLLAPSED','FLED','UNBELIEVABLE','38','MINUTES','THINK','STARTED','DESTROYED','FORCED','TELEVISION','SHORTEST','HISTORY','INDEPENDENCE','CONTROL'].forEach(k=>KEY.add(k));
const XZ={};
function glowAt(c,x,y,R,col,a){if(a<=0)return;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.restore();}
function stamp2(c,s,x,y,k,col,size=120){if(k<=0)return;c.save();c.translate(x,y);const sc=lerp(2,1,eo(clamp(k*1.6)));c.scale(sc,sc);c.globalAlpha=clamp(k*3);txt(c,s,0,0,size,col,{sw:size*0.18});c.restore();}
function fadeB(c,a){if(a<=0)return;c.fillStyle=`rgba(0,0,0,${clamp(a)})`;c.fillRect(0,0,W,H);}
function flash(c,a){if(a<=0)return;c.fillStyle=`rgba(255,250,235,${clamp(a)})`;c.fillRect(0,0,W,H);}
const kk=(t,t0,d=0.3)=>clamp((t-t0)/d);
// smoke column rising from (x,y) since t0, plate pixels
function smokeCol(c,t,x,y,t0,s=1,dark=0.55,n=14){const a=t-t0;if(a<0)return;c.save();for(let i=n-1;i>=0;i--){const ph=((a*0.35+i/n)%1);if(a*0.35<i/n&&a<3)continue;const r=(30+ph*130)*s,yy=y-ph*520*s,xx=x+Math.sin(i*1.7+t*0.8)*20*s+ph*90*s;const g=c.createRadialGradient(xx,yy,0,xx,yy,r);const v=Math.round(60+ph*90);g.addColorStop(0,`rgba(${v},${v-6},${v-10},${dark*(1-ph)})`);g.addColorStop(1,`rgba(${v},${v-6},${v-10},0)`);c.fillStyle=g;c.beginPath();c.arc(xx,yy,r,0,TAU);c.fill();}c.restore();}
// explosion: flash ball + fire + debris, at plate px (x,y), age a
function boomAt(c,x,y,a,s=1,seed=0){if(a<0||a>2.2)return;c.save();const k=clamp(a/0.25);const R=(60+260*eo(clamp(a/0.5)))*s;if(a<0.9){const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(255,250,210,${1-a})`);g.addColorStop(0.35,`rgba(255,170,60,${0.9*(1-a)})`);g.addColorStop(0.7,`rgba(200,70,20,${0.6*(1-a)})`);g.addColorStop(1,'rgba(120,40,10,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill();}
  for(let i=0;i<16;i++){const an=hash(i+seed)*TAU,v=(300+hash(i*3+seed)*600)*s;const px=x+Math.cos(an)*v*a,py=y+Math.sin(an)*v*a*0.7+500*a*a*s;c.fillStyle=i%3?'#3a2e26':'#d8cfbe';c.strokeStyle=OL;c.lineWidth=2;c.save();c.translate(px,py);c.rotate(a*8+i);c.fillRect(-7*s,-5*s,14*s,10*s);c.strokeRect(-7*s,-5*s,14*s,10*s);c.restore();}
  for(let i=0;i<9;i++){const ph=clamp(a/2.2);const an=hash(i*7+seed)*TAU;const r=(50+ph*120)*s,px=x+Math.cos(an)*R*0.6,py=y+Math.sin(an)*R*0.4-ph*200*s;c.fillStyle=`rgba(70,62,56,${0.55*(1-ph)*k})`;c.beginPath();c.arc(px,py,r,0,TAU);c.fill();}c.restore();}
function muzzle(c,x,y,a,s=1,dir=-1){if(a<0||a>1.6)return;c.save();if(a<0.15){glowAt(c,x,y,220*s,'255,230,160',1-a/0.15);c.fillStyle='#fff6d0';c.beginPath();c.moveTo(x,y-14*s);c.lineTo(x+dir*150*s,y);c.lineTo(x,y+14*s);c.fill();}
  for(let i=0;i<7;i++){const ph=clamp(a/1.6);const r=(18+ph*80)*s*(0.6+hash(i)*0.6);c.fillStyle=`rgba(225,222,214,${0.75*(1-ph)})`;c.beginPath();c.arc(x+dir*(30+i*22+ph*60)*s,y-ph*50*s-hash(i*3)*20*s,r,0,TAU);c.fill();}c.restore();}
function splashAt(c,x,y,a,s=1){if(a<0||a>1.4)return;c.save();const h=280*s*Math.sin(Math.PI*clamp(a/1.2));c.fillStyle='rgba(240,250,252,0.9)';c.strokeStyle='rgba(120,170,190,0.9)';c.lineWidth=3;c.beginPath();c.moveTo(x-40*s,y);c.quadraticCurveTo(x-20*s,y-h,x,y-h*1.05);c.quadraticCurveTo(x+20*s,y-h,x+40*s,y);c.fill();c.stroke();c.restore();}
// lunch on the table (foreground), bites = 0..3
function lunch(c,t,bites,shake=0,o={}){c.save();c.translate(Math.sin(t*60)*shake*6,0);const g=c.createLinearGradient(0,1560,0,H);g.addColorStop(0,'#8a5a34');g.addColorStop(1,'#5a3820');c.fillStyle=g;c.fillRect(-20,1560,W+40,400);c.strokeStyle=OL;c.lineWidth=6;seg(c,-20,1560,W+20,1560);c.strokeStyle='rgba(40,20,10,0.35)';c.lineWidth=3;for(let i=0;i<6;i++)seg(c,0,1620+i*55,W,1620+i*55+((i%2)?8:-6));
  c.fillStyle='#f4f2ec';c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.ellipse(470,1700,300,92,0,0,TAU);c.fill();c.stroke();c.strokeStyle='#4a6aa8';c.lineWidth=5;c.beginPath();c.ellipse(470,1700,250,72,0,0,TAU);c.stroke();
  // sandwich: two triangles, bitten
  // sandwich triangle; bites = number of scalloped bites taken from the tip, bt = time since last bite (crumbs)
  const BITES=[[60,-38],[10,-18],[-40,2]];
  const tri=(x,y,flip,bit,bt)=>{const oc=window._SWC||(window._SWC=document.createElement('canvas'));oc.width=300;oc.height=200;const o=oc.getContext('2d');o.translate(150,110);
      const sh=()=>{o.beginPath();o.moveTo(-110,30);o.lineTo(110,30);o.lineTo(-60,-70);o.closePath();};
      o.save();sh();o.clip();o.fillStyle='#e8c88a';o.fillRect(-120,-80,240,120);o.fillStyle='#c89a5a';o.fillRect(-120,26,240,6);o.fillStyle='#5aa83a';o.fillRect(-120,-8,240,14);o.fillStyle='#d8503a';o.fillRect(-120,6,240,10);o.fillStyle='#f0dca8';o.fillRect(-120,16,240,10);o.restore();
      o.strokeStyle=OL;o.lineWidth=10;sh();o.save();o.clip();o.stroke();o.restore();
      const C=[];for(let b=0;b<bit;b++){const [bx,by]=BITES[b];C.push([bx,by,40]);for(let k=-2;k<=2;k++){const an=-2.2+k*0.35;C.push([bx+Math.cos(an)*42,by+Math.sin(an)*42,13]);}}
      o.globalCompositeOperation='destination-out';for(const [cx,cy,r] of C){o.beginPath();o.arc(cx,cy,r,0,TAU);o.fill();}
      o.globalCompositeOperation='source-atop';o.strokeStyle='#f0dca8';o.lineWidth=14;for(const [cx,cy,r] of C){o.beginPath();o.arc(cx,cy,r,0,TAU);o.stroke();}o.strokeStyle=OL;o.lineWidth=8;for(const [cx,cy,r] of C){o.beginPath();o.arc(cx,cy,r,0,TAU);o.stroke();}
      c.save();c.translate(x,y);c.scale(flip,1);c.drawImage(oc,-150,-110);
      if(bt!=null&&bt<0.8&&bit>0){const [bx,by]=BITES[bit-1];for(let k=0;k<9;k++){const an=hash(k*3+bit)*TAU,v=60+hash(k*7)*120;c.fillStyle=k%2?'#e8c88a':'#c89a5a';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.arc(bx+Math.cos(an)*v*bt,by-30+Math.sin(an)*v*bt*0.5+300*bt*bt,4+hash(k)*4,0,TAU);c.fill();c.stroke();}}
      c.restore();};
  tri(380,1690,1,Math.min(bites,3),o.bt);tri(570,1700,-1,0,null);
  // teacup with ripples
  c.fillStyle='#f4f2ec';c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.ellipse(880,1700,120,36,0,0,TAU);c.fill();c.stroke();c.beginPath();c.moveTo(800,1600);c.lineTo(960,1600);c.quadraticCurveTo(955,1690,880,1695);c.quadraticCurveTo(805,1690,800,1600);c.fill();c.stroke();
  c.beginPath();c.ellipse(975,1635,26,32,0,-1.2,1.4);c.lineWidth=10;c.stroke();c.lineWidth=5;c.strokeStyle='#4a6aa8';seg(c,810,1640,950,1640);
  c.fillStyle='#8a5a2a';c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.ellipse(880,1600,80,16,0,0,TAU);c.fill();c.stroke();for(let i=0;i<3;i++){const ph=((t*1.5+i/3)%1);c.strokeStyle=`rgba(255,230,200,${0.6*(1-ph)*Math.min(1,shake*3+0.2)})`;c.lineWidth=2;c.beginPath();c.ellipse(880,1600,ph*72,ph*13,0,0,TAU);c.stroke();}c.restore();}
// palace geometry anchors (world)
const PAL={flag:[-14,22.5,-14],roofL:[-25,14,-8],roofR:[-3,14,-8],c1:[-18,10,-8],c2:[-9,6,-8],c3:[-14,3,-8],how:[24,12,-10]};
function palFlag(c,t,o={}){const p=pp(PAL.flag),b=pp([-14,14.5,-14]);const s=Math.abs(b.y-p.y)/8;const y=lerp(p.y,b.y-0.25*(b.y-p.y),o.lower||0);if(o.uj)ujack(c,p.x+2,y+(o.ujLow||0)*(b.y-p.y)*0.6,3.2*s,1.7*s,t);else redFlag(c,p.x+2,y,3.0*s,1.8*s,t);}
// fleet anchors in z_fleet plate px: muzzle points of the 4 visible ships
const FLEETM=[[170,960,1.0],[690,965,0.7],[880,970,0.55],[400,955,0.5]];
// the clock on the House of Wonders (z_clock plate)
function towerClock(c,t,mins,o={}){const C=pp([24,26,-8.6]),R=pp([25.9,26,-8.6]),U=pp([24,27.9,-8.6]);const rx=Math.abs(R.x-C.x),ry=Math.abs(U.y-C.y);c.save();c.translate(C.x,C.y);c.scale(1,ry/rx);
  c.fillStyle='#fbf8ee';c.beginPath();c.arc(0,0,rx*0.98,0,TAU);c.fill();for(let i=0;i<60;i++){const a=i/60*TAU;const r0=i%5?rx*0.86:rx*0.8;c.strokeStyle='#1a1a1a';c.lineWidth=i%5?2:6;seg(c,Math.sin(a)*r0,-Math.cos(a)*r0,Math.sin(a)*rx*0.92,-Math.cos(a)*rx*0.92);}
  const RN=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<12;i++){const a=i/12*TAU;txt(c,RN[i],Math.sin(a)*rx*0.64,-Math.cos(a)*rx*0.64+rx*0.03,rx*0.13,'#1a1a1a',{stroke:false});}
  if(o.arc){c.fillStyle='rgba(220,40,30,0.35)';c.beginPath();c.moveTo(0,0);c.arc(0,0,rx*0.92,-Math.PI/2+o.arc[0]/60*TAU,-Math.PI/2+o.arc[1]/60*TAU);c.closePath();c.fill();}
  const hA=((9+mins/60)/12)*TAU,mA=(mins/60)*TAU;c.lineCap='round';c.strokeStyle='#1a1a1a';c.lineWidth=rx*0.07;seg(c,0,0,Math.sin(hA)*rx*0.45,-Math.cos(hA)*rx*0.45);c.lineWidth=rx*0.045;seg(c,0,0,Math.sin(mA)*rx*0.78,-Math.cos(mA)*rx*0.78);c.fillStyle='#1a1a1a';c.beginPath();c.arc(0,0,rx*0.06,0,TAU);c.fill();c.restore();}
// map of Africa → Zanzibar
const AFR=[[-17,14.7],[-16.5,19],[-13,27.5],[-9.8,30],[-5.9,35.8],[10,37.3],[11,33],[20,30.5],[32,31.3],[34.5,28],[39,21],[43.3,12.6],[51.3,11.8],[51,10.4],[45,1.5],[41.5,-1.7],[40.2,-2.6],[39.6,-4.0],[39.2,-4.6],[39.05,-5.1],[38.95,-5.5],[38.8,-6.1],[38.85,-6.45],[39.3,-6.85],[39.3,-7.3],[39.4,-7.9],[39.2,-8.4],[39.7,-10],[40.4,-11],[40.5,-15],[35.5,-23],[32.9,-26],[32.6,-28.5],[27.5,-33.8],[20,-34.8],[18.4,-34],[17,-29],[14.5,-22.5],[12.2,-17],[13.5,-11],[12.3,-6],[9.3,0],[9.7,3.7],[8.5,4.5],[4.5,6.3],[1,5.9],[-3,5],[-7.5,4.4],[-11.5,6.9],[-13.3,9.5],[-16.7,12.4]];
const MAD=[[49.3,-12],[50.4,-15.5],[47.1,-25],[45,-25.5],[43.3,-22],[44.3,-17],[46,-15.8],[48,-13.5]];
const UNG=[[39.3,-5.72],[39.42,-5.9],[39.55,-6.15],[39.5,-6.35],[39.43,-6.47],[39.35,-6.3],[39.2,-6.1],[39.25,-5.85]],PEM=[[39.68,-4.88],[39.8,-5.1],[39.75,-5.4],[39.62,-5.45],[39.6,-5.2]];
function mapDraw(c,t,z,o={}){const lon0=o.fix?39.3:lerp(22,39.3,z),lat0=o.fix?-6.1:lerp(1,-6.1,z),k=14*Math.pow(260/14,z);const P=([lo,la])=>[540+(lo-lon0)*k,860-(la-lat0)*k];
  c.fillStyle='#2a6a8a';c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,0.08)';c.lineWidth=2;for(let g=-40;g<=60;g+=5){const a=P([g,0]);seg(c,a[0],0,a[0],H);const b=P([0,g]);seg(c,0,b[1],W,b[1]);}
  for(let r=0;r<3;r++){c.strokeStyle=`rgba(200,240,255,${0.18-r*0.05})`;c.lineWidth=14-r*4;const sh=(poly)=>{c.beginPath();poly.forEach((q,i)=>{const [x,y]=P(q);i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.stroke();};sh(AFR);}
  const land=(poly,col)=>{c.beginPath();poly.forEach((q,i)=>{const [x,y]=P(q);i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OL;c.lineWidth=5;c.stroke();};
  land(AFR,'#d8c08a');land(MAD,'#d8c08a');land(PEM,'#d8c08a');land(UNG,o.zcol||'#e8503a');
  c.save();c.globalAlpha=0.25;c.fillStyle='#8a6a3a';for(let i=0;i<300;i++){const q=P([-15+hash(i)*60,-33+hash(i*3)*68]);c.fillRect(q[0],q[1],3,3);}c.restore();
  const zc=P([39.38,-6.1]);if(o.ring){const pr=1+Math.sin(t*5)*0.08;c.strokeStyle='#ffd23f';c.lineWidth=6;c.beginPath();c.arc(zc[0],zc[1],Math.max(40,k*0.6)*pr,0,TAU);c.stroke();}
  return {zc,P,k};}
// cheap crowd of askari soldiers on the quay (z_palC/z_ruinC)
function askariLine(c,t,n,x0,x1,z,o={}){const L=[];for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1))+(hash(i*3)-0.5)*0.8,zz=z+(hash(i*5)-0.5)*2.5;L.push([x,zz,i]);}L.sort((a,b)=>a[1]-b[1]);
  for(const [x,zz,i] of L){const p=pp([x,0,zz]);if(p.w<=0.1)continue;who(c,i%2?'askari':'askari2',[x,0,zz],F(o.e||'focus',o.b||'angry',o.m||'grit',{seed:20+i,hb:[-20,40]}));rifle(c,p.x+p.s*0.18/0.0061*0.12,p.y-p.s/0.0061*0.95,p.s/0.0061*0.0055,-1.45);}}
// ---------- SHOTS ----------
// 1 · "What if an entire country went to war and lost before you could finish your lunch?" lunch in front, the palace under fire behind
XZ.hook=(c,t,u,d)=>{const tl=TW('lost');const id=t<tl?'z_pal':'z_ruin';camAt(c,id,[-6,9,-14],1.25+u*0.02,{});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,0.6,0.8);smokeCol(c,t,pp(PAL.c2).x,pp(PAL.c2).y,1.6,0.7);
  palFlag(c,t,{lower:t>tl?1:0});const hits=[[0.5,PAL.c1],[1.5,PAL.c2],[2.6,PAL.c3],[tl-0.05,PAL.c1]];for(const [ht,w] of hits){const q=pp(w);boomAt(c,q.x,q.y,t-ht,0.6,ht*10);}c.restore();
  cgrade(c,t,{tint:'rgba(255,190,120,0.25)',v:0.5});const sh=Math.max(...hits.map(([ht])=>clamp(1-(t-ht)/0.4)*(t>ht?1:0)));regrade(c,'blur(2.5px)');
  const BT=[0.9,2.1,3.3];const bites=BT.filter(b=>u>=b).length;const lb=bites?u-BT[bites-1]:null;lunch(c,t,bites,sh,{bt:lb});flash(c,sh*0.12);};
// 2 · "In 1896, the British Empire went to war with Zanzibar, a small island kingdom off the coast of East Africa." the squadron → map zooms to the island
XZ.empire=(c,t,u,d)=>{const tz=TW('zanzibar')-0.15;if(t<tz){camAt(c,'z_fleet',[18,10,190],1.0+u*0.02,{});c.restore();cgrade(c,t,{v:0.4});
    for(const [x,y,s] of FLEETM.slice(0,3))ujack(c,x-40*s,y-260*s,90*s,48*s,t,x);dzYear(c,'1896',kk(t,TW('1896')-0.1,0.35),420);
    tagC(c,540,600,'THE BRITISH EMPIRE',kk(t,TW('british')-0.1));return;}
  const z=eo(clamp((t-tz)/2.6));const m=mapDraw(c,t,z,{ring:t>TW('island')});cgrade(c,t,{v:0.35});
  tagC(c,540,330,'ZANZIBAR',kk(t,tz+0.2));if(z>0.6){c.save();c.globalAlpha=clamp((z-0.6)*3);txt(c,'INDIAN OCEAN',800,1250,40,'#bfe8ff',{stroke:false,ls:6});txt(c,'EAST AFRICA',260,700,44,'#5a3a1a',{stroke:false,ls:6});c.restore();}
  else{c.save();c.globalAlpha=clamp((0.5-z)*3);txt(c,'AFRICA',m.P([20,5])[0],m.P([20,5])[1],80,'#5a3a1a',{stroke:false,ls:10});c.restore();}};
// 3 · "It started when the sultan suddenly died." the throne room, his portrait, a black mourning cloth falls
function portrait(c,t,kind,o={}){const a=pp([-3.2,4.1,-4.76]),b=pp([-2.0,2.4,-4.76]);const x=(a.x+b.x)/2,y=(a.y+b.y)/2,w=Math.abs(b.x-a.x),h=Math.abs(b.y-a.y);c.save();c.beginPath();c.rect(x-w/2,y-h/2,w,h);c.clip();const g=c.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,'#5a4a3a');g.addColorStop(1,'#2a1e16');c.fillStyle=g;c.fillRect(x-w/2,y-h/2,w,h);
  who(c,kind,[0,0,0],F(o.e||'focus',o.b||'flat',o.m||'flat',{seed:9,abs:{x,y:y+h*0.95,s:h*0.0036}}));if(o.grey){c.globalCompositeOperation='saturation';c.fillStyle=`rgba(128,128,128,${o.grey})`;c.fillRect(x-w/2,y-h/2,w,h);}c.restore();
  if(o.cloth>0){c.save();c.fillStyle='#141416';c.strokeStyle=OL;c.lineWidth=3;const k=eo(o.cloth);c.beginPath();c.moveTo(x-w*0.6,y-h*0.55);c.lineTo(x-w*0.1,y-h*0.55);c.lineTo(x+w*0.55,y-h*0.55+h*1.0*k);c.lineTo(x+w*0.3,y-h*0.55+h*1.0*k);c.lineTo(x-w*0.6,y-h*0.55+h*0.25*k);c.closePath();c.fill();c.stroke();c.restore();}return {x,y,w,h};}
XZ.died=(c,t,u,d)=>{const td=TW('died');camAt(c,'z_throne',[-2.0,3.1,-4.8],lerp(1.3,1.5,eo(clamp(u/d))),{});const pr=portrait(c,t,'hamad',{e:t<td?'focus':'closed',m:t<td?'smile':'flat',grey:clamp((t-td)/0.6),cloth:clamp((t-td-0.1)/0.5)});c.restore();
  cgrade(c,t,{tint:'rgba(40,30,20,0.35)',v:0.7});if(t>td)regrade(c,`saturate(${lerp(1,0.55,clamp((t-td)/0.8))})`);tagC(c,540,420,'SULTAN HAMAD · DIED 25 AUG 1896',kk(t,td+0.1),'#e8e8e8');};
// 4 · "The new ruler, Khalid bin Barghash, took the throne without British approval." Khalid strides in and claims the throne
XZ.khalid=(c,t,u,d)=>{camAt(c,'z_throne',[0.6,1.5,-2],lerp(1.25,1.45,eo(clamp(u/d))),{});const tt0=TW('took')+0.2;const k=eo(clamp(u/(tt0-LT(3))));const P=[lerp(3.6,0.15,k),k>0.85?lerp(0,0.55,(k-0.85)/0.15):0,lerp(1.6,-2.9,k)];
  const walking=k<0.98;who(c,'khalid',P,F(walking?'focus':'sly','smug','smirk',walking?{seed:5,f:-1,view:'3q',walk:1,ph:t*6}:{seed:5,hb:[-30,40]}));c.restore();cgrade(c,t,{tint:'rgba(60,40,20,0.3)',v:0.6});
  tagC(c,540,330,'KHALID BIN BARGHASH',kk(t,TW('khalid')-0.1));stamp2(c,'NOT APPROVED',540,560,kk(t,TW('approval')-0.15,0.3),'#ff3a2a',100);};
// 5 · "Britain had one demand." the British consul, Basil Cave, at the quay with a letter
XZ.demand=(c,t,u,d)=>{camAt(c,'z_palC',[-14,9,-14],1.0,{});c.restore();regrade(c,'blur(7px) brightness(0.95)');cgrade(c,t,{v:0.5});
  const p={x:540,y:2120,s:3.0};who(c,'cave',[0,0,0],F('focus','flat','flat',{seed:7,abs:p,hf:[40,-150]}));
  // letter held in the front hand, back toward camera, in front of his chest — not covering the face
  c.save();c.translate(660,1350);c.rotate(-0.12);c.fillStyle='#f4ecd8';c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.rect(-90,-120,180,240);c.fill();c.stroke();c.strokeStyle='rgba(60,40,20,0.35)';c.lineWidth=3;for(let i=0;i<6;i++)seg(c,-60,-80+i*32,60,-80+i*32);c.fillStyle='#b8282a';c.beginPath();c.arc(0,90,18,0,TAU);c.fill();c.restore();
  tagC(c,540,360,'BRITISH CONSUL · BASIL CAVE',kk(t,LT(4)+0.1));stamp2(c,'ONE DEMAND',540,540,kk(t,TW('demand')-0.1),'#ffd23f',96);};
// 6 · "Leave the palace." the letter itself
XZ.leave=(c,t,u,d)=>{camAt(c,'z_palC',[-14,9,-14],1.0+u*0.02,{});c.restore();regrade(c,'blur(9px) brightness(0.7)');const k=eo(clamp(u/0.35));c.save();c.translate(540,lerp(1500,820,k));c.rotate(-0.04);
  c.fillStyle='#f4ecd8';c.strokeStyle=OL;c.lineWidth=7;c.beginPath();c.rect(-360,-460,720,920);c.fill();c.stroke();c.strokeStyle='rgba(120,90,50,0.3)';c.lineWidth=2;for(let i=0;i<14;i++)seg(c,-300,-300+i*48,300,-300+i*48);
  txt(c,'H.B.M. AGENCY · ZANZIBAR',0,-380,30,'#4a3a2a',{stroke:false,ls:4});txt(c,'25th August 1896',0,-320,28,'#4a3a2a',{stroke:false});c.font='italic 700 74px Georgia';c.fillStyle='#1a2a5a';c.textAlign='center';c.fillText('Stand down.',0,-130);c.fillText('Leave the',0,0);c.fillText('palace.',0,110);
  c.fillStyle='#b8282a';c.beginPath();c.arc(220,330,60,0,TAU);c.fill();c.strokeStyle='#7a1a1a';c.lineWidth=4;c.stroke();c.restore();};
// 7 · "Khalid refused." he crosses his arms; his soldiers fill the palace square
XZ.refused=(c,t,u,d)=>{camAt(c,'z_palC',[-14,9,-14],1.05,{});askariLine(c,t,12,-24,-4,-3.5);palFlag(c,t);c.restore();regrade(c,'blur(4px)');cgrade(c,t,{v:0.5});
  const shake=Math.sin(u*14)*clamp(u/0.2)*clamp((0.9-u)/0.2);who(c,'khalid',[0,0,0],F('glare','angry','grit',{seed:5,abs:{x:540,y:2100,s:3.0},tilt:shake*0.12,hf:[60,-60]}));tagC(c,540,420,'2,800 SOLDIERS DIG IN',kk(t,TW('refused')));};
// 8 · "So the British issued an ultimatum." Admiral Rawson; the deadline
XZ.ultimatum=(c,t,u,d)=>{camAt(c,'z_fleet',[18,10,190],1.08,{});for(const [x,y,s] of FLEETM.slice(0,3))ujack(c,x-40*s,y-260*s,90*s,48*s,t,x);c.restore();regrade(c,'blur(4px)');cgrade(c,t,{v:0.45});
  who(c,'rawson',[0,0,0],F('glare','angry','flat',{seed:8,abs:{x:540,y:2120,s:3.0}}));const k=kk(t,TW('ultimatum')-0.3,0.35);if(k>0){c.save();c.globalAlpha=k;c.translate(540,lerp(300,420,eo(k)));c.fillStyle='#f4ecd8';c.strokeStyle=OL;c.lineWidth=6;c.beginPath();c.rect(-400,-200,800,400);c.fill();c.stroke();
    txt(c,'ULTIMATUM',0,-120,72,'#b8282a',{stroke:false,ls:6});txt(c,'HAUL DOWN YOUR FLAG',0,-30,46,'#1a1a1a',{stroke:false});txt(c,'BY 9:00 AM, 27 AUGUST',0,40,46,'#1a1a1a',{stroke:false});txt(c,'OR WE OPEN FIRE',0,120,40,'#b8282a',{stroke:false,ls:3});c.restore();}
  tagC(c,540,110,'REAR ADMIRAL HARRY RAWSON',kk(t,LT(7)+0.1),'#e8e8e8');};
// 9 · "He still refused." 9:00 — the red flag still flies
XZ.still=(c,t,u,d)=>{camAt(c,'z_pal',[-6,12,-14],lerp(1.5,1.7,eo(clamp(u/d))),{});askariLine(c,t,10,-22,-6,-3.5);palFlag(c,t);c.restore();cgrade(c,t,{v:0.5});
  const k=kk(t,LT(8)+0.1);if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(8,10,16,0.88)';c.strokeStyle='#ffd23f';c.lineWidth=5;c.beginPath();c.roundRect(300,300,480,150,24);c.fill();c.stroke();txt(c,'9:00 AM',540,368,72,'#ffd23f',{stroke:false});txt(c,'DEADLINE PASSES',540,425,26,'#e8eef4',{stroke:false,ls:4});c.restore();}};
// 10 · "Then British warships opened fire on the palace." broadsides → shells land on the palace
XZ.fire=(c,t,u,d)=>{const tf=TW('fire')-0.05,tp=WT(9,7)-0.1;if(t<tp){camAt(c,'z_fleet',[18,10,190],1.05+u*0.03,dzSh(t,t>tf?6:0));for(const [x,y,s] of FLEETM.slice(0,3))ujack(c,x-40*s,y-260*s,90*s,48*s,t,x);
      FLEETM.forEach(([x,y,s],i)=>{for(let r=0;r<3;r++)muzzle(c,x+(i?0:-60),y-30*s,t-(tf+i*0.12+r*0.55),s*1.4,-1);});c.restore();flash(c,t>tf?clamp(1-(t-tf)/0.15)*0.5:0);cgrade(c,t,{v:0.45});return;}
  camAt(c,'z_palC',[-14,9,-14],1.05,dzSh(t,9));const H1=[[tp,PAL.c1],[tp+0.35,PAL.c2],[tp+0.8,PAL.c3],[tp+1.2,PAL.roofL]];H1.forEach(([ht,w],i)=>{const q=pp(w);boomAt(c,q.x,q.y,t-ht,1.0,i);});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,tp+0.2,1.1);palFlag(c,t);c.restore();
  flash(c,clamp(1-(t-tp)/0.15)*0.6);cgrade(c,t,{tint:'rgba(255,170,90,0.3)',v:0.5});};
// 11 · "Zanzibar's forces were completely outmatched." the royal yacht Glasgow goes down; 5 warships vs 1 old yacht
function shipIcon(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=4/s;c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.lineTo(48,22);c.lineTo(-52,22);c.closePath();c.fill();c.stroke();c.fillRect(-26,-18,40,18);c.strokeRect(-26,-18,40,18);c.fillRect(-6,-38,10,20);c.strokeRect(-6,-38,10,20);c.restore();}
XZ.outmatched=(c,t,u,d)=>{camAt(c,'z_fleetS',[18,10,190],1.15+u*0.02,{});const m=pp([-14,0,46]);for(let i=0;i<4;i++)splashAt(c,m.x-120+i*90,m.y+20,(t-LT(10)-0.2-i*0.4)%1.6,0.7);smokeCol(c,t,m.x,m.y,LT(10)-1,0.9,0.6);
  FLEETM.forEach(([x,y,s],i)=>muzzle(c,x,y-30*s,(t-LT(10)-i*0.3)%1.4,s*1.2,-1));c.restore();cgrade(c,t,{tint:'rgba(255,160,90,0.3)',v:0.5});tagC(c,540,1300,'THE SULTAN\'S YACHT "GLASGOW" — SUNK',kk(t,LT(10)+0.6),'#e8e8e8');
  const k=kk(t,TW('outmatched')-0.4,0.3);if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(8,10,16,0.88)';c.strokeStyle='#ffd23f';c.lineWidth=5;c.beginPath();c.roundRect(110,250,860,300,28);c.fill();c.stroke();
    for(let i=0;i<5;i++)shipIcon(c,170+i*95,390,0.75,'#3a4050');txt(c,'5 WARSHIPS',340,480,40,'#e8eef4',{stroke:false});txt(c,'VS',680,395,60,'#ff3a2a',{stroke:false});shipIcon(c,850,390,1.0,'#f2f0ea');txt(c,'1 OLD YACHT',850,480,40,'#e8eef4',{stroke:false});c.restore();}};
// 12 · "The palace was hit, the defenses collapsed, and the new sultan fled." direct hits → it comes down → Khalid runs
XZ.collapse=(c,t,u,d)=>{const tc=TW('collapsed')-0.1,tfl=TW('fled')-0.5;const id=t<tc?'z_palC':'z_ruin';camAt(c,id,[-14,8,-14],t<tc?1.05:1.6,dzSh(t,t<tc+0.8?9:3));
  if(t<tc){[[LT(11)+0.2,PAL.c2],[TW('hit')-0.05,PAL.c1],[TW('hit')+0.4,PAL.roofR]].forEach(([ht,w],i)=>{const q=pp(w);boomAt(c,q.x,q.y,t-ht,1.1,i+5);});}
  smokeCol(c,t,pp([-18,6,-10]).x,pp([-18,6,-10]).y,LT(11),1.3,0.6);smokeCol(c,t,pp([-9,4,-10]).x,pp([-9,4,-10]).y,tc,1.2,0.55);
  if(t>=tc){const q=pp([-14,4,-10]);c.save();const a=t-tc;c.fillStyle=`rgba(200,190,170,${0.85*clamp(1-a/1.6)})`;c.beginPath();c.ellipse(q.x,q.y+80,500*eo(clamp(a/0.6)),260*eo(clamp(a/0.6)),0,0,TAU);c.fill();c.restore();}
  c.restore();if(t>tfl){regrade(c,'blur(3px)');const k=clamp((t-tfl)/1.6);who(c,'khalid',[0,0,0],F('shock','worried','yell',{seed:5,f:1,view:'3q',run:1,ph:t*9,abs:{x:lerp(-150,1250,k),y:1960,s:2.6}}));}flash(c,t<tc+0.3&&t>tc?0.4:0);cgrade(c,t,{tint:'rgba(255,160,90,0.3)',v:0.55});tagC(c,540,380,'KHALID FLEES',kk(t,TW('fled')));};
// 13 · "And here's the unbelievable part." up the House of Wonders to its clock
XZ.unbeliev=(c,t,u,d)=>{camAt(c,'z_clock',[24,26,-8.6],lerp(0.8,1.15,eo(clamp(u/d))),{});towerClock(c,t,2);c.restore();cgrade(c,t,{v:0.45});smokeCol(c,t,80,1400,LT(12)-3,1.4,0.35);};
// 14 · "The entire conflict lasted approximately 38 minutes." the minute hand sweeps 9:02 → 9:40
XZ.minutes=(c,t,u,d)=>{camAt(c,'z_clock',[24,26,-8.6],1.2,{});const k=eio(clamp((t-LT(13)-0.3)/(TW('minutes')-LT(13)-0.3)));const m=lerp(2,40,k);towerClock(c,t,m,{arc:[2,m]});c.restore();cgrade(c,t,{v:0.45});
  stamp2(c,'38 MINUTES',540,1180,kk(t,TW('38')-0.1,0.3),'#ffd23f',150);tagC(c,540,1320,'9:02 → 9:40 AM',kk(t,TW('minutes')),'#e8e8e8');};

// 15 · "Think about that." back to the lunch — still half a sandwich left
XZ.think=(c,t,u,d)=>{camAt(c,'z_ruin',[-6,9,-14],1.25,{});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,LT(14)-4,0.8);palFlag(c,t,{uj:1,ujLow:0});c.restore();cgrade(c,t,{tint:'rgba(255,190,120,0.25)',v:0.5});regrade(c,'blur(2.5px)');lunch(c,t,3,0);};
// 16 · "A war started, a palace was destroyed, a ruler was forced out, all in less time than a television episode." three beats → a TV episode bar
function tvSet(c,t,k,prog){c.save();c.translate(540,lerp(1100,780,eo(k)));c.globalAlpha=clamp(k*2);c.fillStyle='#5a3a24';c.strokeStyle=OL;c.lineWidth=8;c.beginPath();c.roundRect(-400,-300,800,560,40);c.fill();c.stroke();
  c.fillStyle='#1a1e24';c.beginPath();c.roundRect(-340,-250,560,420,50);c.fill();c.stroke();const g=c.createRadialGradient(-60,-40,40,-60,-40,360);g.addColorStop(0,'#3a6a8a');g.addColorStop(1,'#16222e');c.fillStyle=g;c.beginPath();c.roundRect(-320,-232,520,384,44);c.fill();
  txt(c,'EPISODE 1',-60,-120,40,'#e8eef4',{stroke:false,ls:4});c.fillStyle='#e8eef4';c.beginPath();c.moveTo(-90,-60);c.lineTo(-90,20);c.lineTo(-20,-20);c.fill();
  c.fillStyle='rgba(255,255,255,0.25)';c.fillRect(-290,80,460,16);c.fillStyle='#ff3a2a';c.fillRect(-290,80,460*prog,16);c.beginPath();c.arc(-290+460*prog,88,14,0,TAU);c.fill();txt(c,Math.round(prog*45)+':00 / 45:00',-60,130,30,'#e8eef4',{stroke:false});
  for(const [y,col] of [[-140,'#c8a050'],[-40,'#c8a050']]){c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.arc(300,y,34,0,TAU);c.fill();c.stroke();}c.fillStyle='#3a2a1a';for(let i=0;i<6;i++)c.fillRect(260,30+i*22,80,10);
  c.strokeStyle=OL;c.lineWidth=10;seg(c,-300,260,-340,330);seg(c,300,260,340,330);seg(c,-60,-300,-180,-420);seg(c,-60,-300,60,-430);c.restore();}
XZ.montage=(c,t,u,d)=>{const t1=WT(15,4)-0.1,t2=WT(15,8)-0.1,t3=TW('all')-0.1;
  if(t<t1){camAt(c,'z_fleet',[18,10,190],1.1,dzSh(t,5));FLEETM.forEach(([x,y,s],i)=>muzzle(c,x,y-30*s,(t-LT(15)-i*0.15)%1.2,s*1.4,-1));c.restore();cgrade(c,t,{v:0.45});stamp2(c,'WAR STARTED',540,460,kk(t,LT(15)),'#ffd23f',100);return;}
  if(t<t2){camAt(c,'z_ruinC',[-14,8,-14],1.15,{});smokeCol(c,t,pp([-18,6,-10]).x,pp([-18,6,-10]).y,t1-3,1.3);smokeCol(c,t,pp([-9,4,-10]).x,pp([-9,4,-10]).y,t1-2,1.2);c.restore();cgrade(c,t,{tint:'rgba(255,160,90,0.3)',v:0.5});stamp2(c,'PALACE DESTROYED',540,460,kk(t,t1),'#ff4a3a',76);return;}
  if(t<t3){camAt(c,'z_ruin',[-14,8,-14],1.5,{});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,t1-3,1.0);c.restore();regrade(c,'blur(3px)');const k=clamp((t-t2)/1.4);who(c,'khalid',[0,0,0],F('shock','worried','yell',{seed:5,f:1,view:'3q',run:1,ph:t*9,abs:{x:lerp(-150,1250,k),y:1960,s:2.6}}));cgrade(c,t,{v:0.5});stamp2(c,'RULER FORCED OUT',540,460,kk(t,t2),'#ffd23f',76);return;}
  camAt(c,'z_throne',[0,1.7,-2],1.1,{});c.restore();regrade(c,'blur(9px) brightness(0.45)');tvSet(c,t,kk(t,t3,0.35),lerp(0,38/45,eio(clamp((t-t3-0.3)/1.8))));
  const k=kk(t,TW('episode')-0.1);if(k>0){c.save();c.globalAlpha=k;txt(c,'WAR: 38 MIN',540,1270,64,'#ffd23f',{sw:12});c.restore();}};
// 17 · "It's remembered as the shortest recorded war in history." a brass plaque over the smoking ruins
XZ.shortest=(c,t,u,d)=>{camAt(c,'z_ruin',[-6,9,-14],lerp(1.2,1.35,eo(clamp(u/d))),{});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,LT(16)-4,0.9);palFlag(c,t,{uj:1});c.restore();cgrade(c,t,{tint:'rgba(255,190,120,0.3)',v:0.55});
  const k=kk(t,TW('shortest')-0.2,0.35);if(k>0){c.save();c.globalAlpha=clamp(k*2);c.translate(540,lerp(250,420,eo(k)));const g=c.createLinearGradient(0,-170,0,170);g.addColorStop(0,'#f0d070');g.addColorStop(0.5,'#c8962a');g.addColorStop(1,'#8a6018');c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=7;c.beginPath();c.roundRect(-420,-170,840,340,30);c.fill();c.stroke();
    c.strokeStyle='rgba(90,60,10,0.6)';c.lineWidth=4;c.beginPath();c.roundRect(-395,-145,790,290,22);c.stroke();for(const [x,y] of [[-370,-120],[370,-120],[-370,120],[370,120]]){c.fillStyle='#8a6018';c.beginPath();c.arc(x,y,10,0,TAU);c.fill();}
    txt(c,'THE SHORTEST WAR',0,-60,66,'#3a2408',{stroke:false,ls:3});txt(c,'IN HISTORY',0,15,66,'#3a2408',{stroke:false,ls:3});txt(c,'ZANZIBAR · 27 AUG 1896 · 38 MIN',0,95,30,'#4a3010',{stroke:false,ls:3});c.restore();
    const sp=(t*0.7)%1.4;if(sp<1){c.save();c.globalCompositeOperation='lighter';const gx=lerp(120,960,sp);const gg=c.createLinearGradient(gx-80,0,gx+80,0);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(0.5,'rgba(255,250,220,0.35)');gg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gg;c.fillRect(gx-80,250,160,340);c.restore();}}};
// 18 · "Zanzibar didn't just lose a battle. It lost its independence to British control." the red flag comes down, the Union Jack goes up → map turns British red → fade
XZ.control=(c,t,u,d)=>{const tm=TW('independence')-0.2;if(t<tm){camAt(c,'z_ruin',[-6,12,-14],1.6,{});const k=clamp((t-LT(17))/1.4);smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,LT(17)-4,0.9);
      const p=pp(PAL.flag),b=pp([-14,14.5,-14]);const s=Math.abs(b.y-p.y)/8;if(k<1)redFlag(c,p.x+2,lerp(p.y,b.y-1.8*s,eo(k)),3.0*s,1.8*s,t);if(t>TW('battle'))ujack(c,p.x+2,lerp(b.y-1.7*s,p.y,eo(clamp((t-TW('battle'))/1.2))),3.2*s,1.7*s,t);c.restore();cgrade(c,t,{tint:'rgba(255,190,120,0.3)',v:0.55});return;}
  const z=lerp(1,0.55,eo(clamp((t-tm)/2.5)));const kr=clamp((t-WT(17,11))/0.6);mapDraw(c,t,z,{zcol:kr>0.5?'#c8202a':'#e8503a',ring:1,fix:1});cgrade(c,t,{v:0.35});
  if(kr>0){c.save();c.globalAlpha=kr;ujack(c,420,360,240,128,t);c.restore();tagC(c,540,600,'UNDER BRITISH CONTROL',kr,'#ffd23f');}fadeB(c,(t-(END-1.7))/1.7);};
const XSEQ=[['hook',0],['empire',LT(1)-0.1],['died',LT(2)-0.1],['khalid',LT(3)-0.1],['demand',LT(4)-0.1],['leave',LT(5)-0.1],['refused',LT(6)-0.1],['ultimatum',LT(7)-0.1],['still',LT(8)-0.1],['fire',LT(9)-0.1],['outmatched',LT(10)-0.1],
  ['collapse',LT(11)-0.1],['unbeliev',LT(12)-0.1],['minutes',LT(13)-0.1],['think',LT(14)-0.1],['montage',LT(15)-0.1],['shortest',LT(16)-0.1],['control',LT(17)-0.1]];
SHOTS.length=0;XSEQ.forEach(([k,t0],i)=>{const t1=i+1<XSEQ.length?XSEQ[i+1][1]:END;SHOTS.push([t0,(c,t)=>XZ[k](c,t,t-t0,t1-t0)]);});SHOTS.sort((a,b)=>a[0]-b[0]);
