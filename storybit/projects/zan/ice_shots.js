'use strict';
// ===================== Iceland 2008 · "Too big to save" · shots =====================
KEY.clear();['THREE','COLLAPSED','TEN','ICELAND','2008','POWERFUL','CRISIS','LENDING','CONFIDENCE','ONE','KRONA','80','IMPOSSIBLE','QUESTION','SAVE','BANKRUPTCY','IMF','SURPRISING','RUIN','RESTRUCTURED','REBUILT','REMARKABLE','BIG'].forEach(k=>KEY.add(k));
const XI={};
function snowFx(c,t,n=120,a=0.85,wind=60){c.save();c.fillStyle=`rgba(255,255,255,${a})`;for(let i=0;i<n;i++){const d=hash(i*5);const x=((hash(i)*1300+t*(wind+d*80)+Math.sin(t*1.4+i)*30)%1300)-110,y=((hash(i*3)*2100+t*(140+d*220))%2100)-90;c.beginPath();c.arc(x,y,1.6+d*4,0,TAU);c.fill();}c.restore();}
function stamp(c,s,x,y,k,col='#c8201a',rot=-0.12,size=110){if(k<=0)return;c.save();c.translate(x,y);c.rotate(rot);const sc=lerp(2.2,1,eo(clamp(k*1.6)));c.scale(sc,sc);c.globalAlpha=clamp(k*3);c.strokeStyle=col;c.lineWidth=10;c.font=`900 ${size}px "Inter Display"`;const w=c.measureText(s).width;
  c.strokeRect(-w/2-24,-size*0.62,w+48,size*1.2);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore();}
function fadeBlack(c,a){if(a<=0)return;c.fillStyle=`rgba(0,0,0,${clamp(a)})`;c.fillRect(0,0,W,H);}
function card(c,x,y,w,h,k,o={}){if(k<=0)return false;c.save();c.globalAlpha=clamp(k*2.5);c.translate(x,y+(1-eo(clamp(k*1.5)))*40);c.fillStyle=o.bg||'rgba(10,14,22,0.88)';c.strokeStyle=o.col||'#ffffff';c.lineWidth=4;c.beginPath();c.roundRect(-w/2,-h/2,w,h,18);c.fill();c.stroke();return true;}
function cardEnd(c){c.restore();}
// the three banks (positions on the waterfront set) and their screen outline
const BANKS=[{n:'GLITNIR',x:-22,z:-14,w:13,h:58},{n:'LANDSBANKI',x:0,z:-22,w:15,h:74},{n:'KAUPTHING',x:23,z:-12,w:12,h:52}];
function towerPoly(b){const P=[];for(const x of [b.x-b.w/2-0.4,b.x+b.w/2+0.4])for(const y of [0,b.h+4.4])for(const z of [b.z-b.w/2-0.4,b.z+b.w/2+0.4]){const q=pp([x,y,z]);P.push([q.x,q.y]);}
  P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}for(const p of P.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}return lo.slice(0,-1).concat(up.slice(0,-1));}
// draw the standing towers from the intact plate over the ruin plate; f[i] = fall progress 0..1 (sinks + tilts, dust)
function towers(c,t,f,o={}){const gy=pp([0,0,0]).y;BANKS.forEach((b,i)=>{const k=f[i]||0;if(k>=1)return;const poly=towerPoly(b);const base=pp([b.x,0,b.z]);const top=pp([b.x,b.h,b.z]);const H0=base.y-top.y;
    c.save();c.beginPath();c.rect(-200,-200,W+400,base.y+6+200);c.clip();c.translate(0,eio(k)*H0*1.05);c.translate(base.x,base.y);c.rotate((i-1)*0.12*k);c.translate(-base.x,-base.y);
    c.beginPath();poly.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.drawImage(IMG['fi_wideG'],0,0,W,H);c.restore();
    if(k>0&&!o.noDust){const d=clamp(k*1.4);for(let j=0;j<14;j++){const a=hash(j+i*7);c.fillStyle=`rgba(${190+a*30|0},${190+a*30|0},${195+a*30|0},${0.55*(1-clamp((k-0.7)/0.6))})`;c.beginPath();c.arc(base.x+(a-0.5)*H0*0.9*d,base.y-hash(j*3)*H0*0.35*d,(30+hash(j*5)*60)*(0.4+d),0,TAU);c.fill();}}});}
function moneyStream(c,t,x0,y0,x1,y1,n,k,sym='€£$¥'){if(k<=0)return;c.save();c.font='900 44px "Inter Display"';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<n;i++){const u=((t*0.6+i/n)%1);const x=lerp(x0,x1,u)+Math.sin(u*9+i)*40,y=lerp(y0,y1,u)-Math.sin(u*Math.PI)*120;c.globalAlpha=k*Math.sin(u*Math.PI);
    c.fillStyle='#7ad88a';c.strokeStyle='#0c2a14';c.lineWidth=7;const s=sym[i%sym.length];c.strokeText(s,x,y);c.fillText(s,x,y);}c.restore();}
function kronaCoin(c,x,y,r,rot=0,flip=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,Math.max(0.12,Math.abs(flip)));const g=c.createRadialGradient(-r*0.3,-r*0.4,r*0.1,0,0,r*1.1);g.addColorStop(0,'#ffffff');g.addColorStop(0.45,'#c8ccd2');g.addColorStop(1,'#6a7078');c.fillStyle=g;c.strokeStyle='#2a2e34';c.lineWidth=r*0.07;
  c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.stroke();c.strokeStyle='rgba(40,46,54,0.6)';c.lineWidth=r*0.04;c.beginPath();c.arc(0,0,r*0.82,0,TAU);c.stroke();c.fillStyle='#2a2e34';c.font=`900 ${r*0.62}px "Inter Display"`;c.textAlign='center';c.textBaseline='middle';c.fillText('KR',0,r*0.04);c.restore();}
// ===================== SHOTS =====================
// 1 · "Imagine waking up to discover … three biggest banks have collapsed..." dark bedroom, phone lights up, he bolts upright
XI.wake=(c,t,u,d)=>{camAt(c,'bd_room',[-0.7,0.7,-1.8],1.04+u*0.03,{});const up=clamp((t-TW('discover'))/0.5);const bp=gp(430,1530);
  const r=who(c,'sleeper',bp,F(up>0?'wide':'closed',up>0?'up':'flat',up>0?'o':'flat',{seed:3,crouch:lerp(70,20,eo(up)),hf:up>0?[60,-40]:[30,90]}));
  if(r&&up>0){c.save();c.translate(r.hf.x,r.hf.y);c.rotate(-0.15);c.fillStyle='#111418';c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.roundRect(-26,-50,52,96,8);c.fill();c.stroke();c.fillStyle='#bfe0ff';c.fillRect(-21,-42,42,78);c.restore();sysG(c,r.hf.x,r.hf.y,380,0.35);}
  c.restore();snowFx(c,t,40,0.5,20);cgrade(c,t,{tint:'rgba(20,40,90,0.35)',v:0.7});
  const k=clamp((t-TW('banks')+0.1)/0.3);if(card(c,540,250,820,300,k,{col:'#ff5a4a'})){txt(c,'BREAKING',0,-110,40,'#ff5a4a',{stroke:false,ls:8});BANKS.forEach((b,i)=>{const kk=clamp((t-TW('collapsed')+0.1-i*0.25)/0.25);txt(c,b.n,0,-40+i*62,48,'#fff',{stroke:false});if(kk>0){c.strokeStyle='#ff5a4a';c.lineWidth=8;seg(c,-200,-40+i*62,-200+400*eo(kk),-40+i*62);}});cardEnd(c);}};
function sysG(c,x,y,r,a){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(140,190,255,${a})`);g.addColorStop(1,'rgba(140,190,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
// 2 · "…and they're worth almost ten times the size of its entire economy." three towers vs one small block
XI.ten=(c,t,u,d)=>{camAt(c,'fi_wide',[0,30,-14],1.0+u*0.03,{});c.restore();snowFx(c,t,60,0.6);cgrade(c,t,{flare:[200,900],v:0.55});
  const k=clamp((t-TW('ten')+0.1)/0.4);if(k>0){c.save();c.globalAlpha=k;const bx=880,by=1080,s=42;c.fillStyle='#4ade80';c.strokeStyle=OL;c.lineWidth=5;c.fillRect(bx-s/2,by-s,s,s);c.strokeRect(bx-s/2,by-s,s,s);txt(c,"ICELAND'S",bx,by-s-80,30,'#fff',{sw:8});txt(c,'ECONOMY',bx,by-s-46,30,'#fff',{sw:8});
    txt(c,'BANKS',300,380,52,'#ffd23f',{sw:12});txt(c,'×10',540,560,190,'#ff4a3a',{sw:26});c.restore();}};
// 3 · "That's exactly what happened in Iceland in 2008." Skólavörðustígur up to Hallgrímskirkja, snow falling
XI.iceland=(c,t,u,d)=>{camAt(c,'rv_wide',[-0.8,9,-40],1.0+u*0.03,hh(t,2));const L=[];for(const [x,y,k] of [[380,1500,'ice1'],[700,1460,'ice2'],[560,1360,'ice4']]){const p=gp(x,y);L.push(A_(p,()=>who(c,k,p,F('dot','flat','flat',{seed:x,back:1,walk:1,ph:t*6+x}))));}depth(L);c.restore();
  snowFx(c,t,130,0.85);cgrade(c,t,{flare:[880,640],v:0.55});dzYear(c,'2008',clamp((t-TW('2008')+0.1)/0.35));tagC(c,540,560,'REYKJAVÍK, ICELAND',clamp((t-TW('iceland')+0.1)/0.3));};
// 4 · "…borrowing enormous amounts of money from abroad, expanding rapidly…" foreign money pours into the towers
const p2x=p=>pp(p).x;
function cash(c,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);for(let k=0;k<3;k++){c.fillStyle=['#5aa86a','#4a9a5a','#6ab87a'][k];c.strokeStyle='#123a1e';c.lineWidth=3;c.beginPath();c.roundRect(-40,-22-k*7,80,44,5);c.fill();c.stroke();}c.fillStyle='#e8e0c0';c.fillRect(-8,-36,16,44);c.restore();}
// 4 · "…borrowing enormous amounts of money from abroad, expanding rapidly…" foreign lenders hand over cash → the towers shoot up
XI.borrow=(c,t,u,d)=>{const te=TW('expanding')-0.15;
  if(t<te){camAt(c,'fi_wideG',[0,30,-14],1.1,{});c.restore();regrade(c,'blur(5px) brightness(0.8)');const k=clamp((t-TW('borrowing')+0.3)/1.4);
    const lend=[['investor',-1,'LONDON',150,1640,1.7],['investor2',1,'AMSTERDAM',930,1640,1.7],['investor',-1,'FRANKFURT',300,1470,1.25],['investor2',1,'LUXEMBOURG',780,1470,1.25]];
    lend.sort((a,b)=>a[4]-b[4]).forEach(([kind,side,city,x1,y,sc],i)=>{const kk=eo(clamp((t-TW('borrowing')+0.3-i*0.35)/1.0));const x=lerp(x1+side*500,x1,kk);
      const r=who(c,kind,[0,0,0],F('happy','up','smile',{seed:20+i,f:-side,view:'3q',walk:kk<1?1:0,ph:t*7+i,abs:{x,y,s:sc},hf:[-side*-1*-90,-20]}));
      if(r){cash(c,r.hf.x,r.hf.y+10,0.9*sc/1.7,side*0.2);txt(c,city,x,y-300*sc,30*sc/1.5,'#ffd23f',{sw:7});}});
    const r=who(c,'banker',[0,0,0],F('happy','smug','smirk',{seed:4,abs:{x:540,y:1760,s:2.0},hf:[30,40],hb:[-30,40]}));if(r){c.save();c.translate(r.hf.x-20,r.hf.y+30);c.fillStyle='#2a2018';c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.roundRect(-80,-10,160,90,8);c.fill();c.stroke();for(let n=0;n<Math.floor(k*6);n++)cash(c,-40+(n%3)*40,-14-Math.floor(n/3)*14,0.7,0);c.restore();}
    snowFx(c,t,50,0.6);cgrade(c,t,{v:0.5});tagC(c,540,420,'LOANS FROM ABROAD',clamp((t-TW('abroad')+0.1)/0.3));
    if(card(c,540,600,340,140,clamp((t-TW('enormous')+0.1)/0.3),{col:'#ff5a4a'})){txt(c,'ICELAND BANK DEBT',0,-36,28,'#ff5a4a',{stroke:false,ls:2});c.fillStyle='#2a3448';c.fillRect(-130,0,260,26);c.fillStyle='#ff5a4a';c.fillRect(-130,0,260*clamp(k*1.2),26);cardEnd(c);}return;}
  // expanding rapidly: the towers grow out of the ground, cash pouring in from both sides
  camAt(c,'fi_wideR',[0,30,-14],1.04,{});const g=eo(clamp((t-te)/1.6));towers(c,t,[0,1,2].map(i=>1-clamp(g*1.25-i*0.12)),{noDust:1});c.restore();
  for(let i=0;i<10;i++){const q=((t*0.7+i/10)%1);const side=i%2?1:-1;const tx=[300,560,820][i%3],ty=900;cash(c,lerp(side>0?1200:-120,tx,q),lerp(500+hash(i)*300,ty,q)-Math.sin(q*Math.PI)*160,0.9,q*3*side);}
  snowFx(c,t,40,0.5);cgrade(c,t,{flare:[200,900],v:0.5});tagC(c,540,420,'EXPANDING RAPIDLY',clamp((t-te)/0.3));};
// 5 · "…and becoming ridiculously powerful." the bankers on the plaza, champagne-level smug
XI.powerful=(c,t,u,d)=>{camAt(c,'fi_plaza',[0,1.4,8],1.04+u*0.03,{});const L=[];for(const [x,y,k,hf] of [[300,1580,'banker2',null],[540,1640,'banker',null],[790,1590,'banker3',null]]){const p=gp(x,y);L.push(A_(p,()=>who(c,k,p,F('sly','smug','smirk',Object.assign({seed:x,f:x<540?1:-1,view:x===540?'front':'3q'},hf?{hf}:{})))));}depth(L);c.restore();
  snowFx(c,t,50,0.6);cgrade(c,t,{v:0.5});tagC(c,540,420,'TOO BIG TO FAIL?',clamp((t-TW('ridiculously')+0.1)/0.3));};
// 6 · "But then the global financial crisis hit." storm rolls over the towers, lightning
XI.crisis=(c,t,u,d)=>{camAt(c,'fi_wideG',[0,30,-14],1.04,dzSh(t,u>0.8?6:0));c.restore();regrade(c,'brightness(0.6) saturate(0.7)');
  c.save();c.filter='blur(30px)';for(let i=0;i<9;i++){const x=((hash(i)*1400+t*120)%1600)-260,y=120+hash(i*3)*420;c.fillStyle='rgba(20,22,30,0.75)';c.beginPath();c.ellipse(x,y,260+hash(i*5)*200,110+hash(i*7)*60,0,0,TAU);c.fill();}c.restore();
  const lt=TW('crisis')+0.15;if(t>lt&&t<lt+0.18){c.fillStyle='rgba(220,230,255,0.55)';c.fillRect(0,0,W,H);c.strokeStyle='#eef4ff';c.lineWidth=6;c.beginPath();c.moveTo(600,0);c.lineTo(560,180);c.lineTo(620,260);c.lineTo(540,460);c.stroke();}
  cgrade(c,t,{tint:'rgba(30,40,70,0.4)',v:0.7});tagC(c,540,420,'GLOBAL FINANCIAL CRISIS',clamp((t-TW('global')+0.1)/0.3),'#ff6a5a');};
// 7 · "Investors stopped lending. Confidence disappeared. And suddenly, the banks couldn't pay what they owed."
XI.confidence=(c,t,u,d)=>{camAt(c,'fi_plaza',[0,1.4,8],1.06,{});const L=[];const ts=TW('stopped');
  for(const [x,y,k] of [[250,1600,'investor'],[820,1600,'investor2']]){const p=gp(x,y);const gone=clamp((t-ts)/1.0);L.push(A_(p,()=>who(c,k,gp(x+(x<540?-1:1)*gone*260,y),F('glare','angry','frown',{seed:x,f:x<540?-1:1,view:'3q',walk:gone>0?1:0,ph:t*6}))));}
  const bp=gp(540,1680);const owe=t>TW('pay')-0.2;L.push(A_(bp,()=>who(c,'banker',bp,F(owe?'shock':'wide','up',owe?'o':'flat',{seed:4,sweat:owe}))));depth(L);c.restore();cgrade(c,t,{v:0.6});
  const kc=clamp((t-TW('confidence')+0.1)/0.3);if(card(c,540,520,620,170,kc)){txt(c,'CONFIDENCE',-150,-30,34,'#8ac8ff',{stroke:false,ls:3});const v=1-eo(clamp((t-TW('confidence'))/1.3));c.fillStyle='#2a3448';c.fillRect(-260,10,520,40);c.fillStyle=v>0.3?'#4ade80':'#ff5a4a';c.fillRect(-260,10,520*v,40);cardEnd(c);}
  stamp(c,'PAYMENT DUE',540,770,clamp((t-TW('owed')+0.1)/0.3),'#ff4a3a',-0.08,72);};
// 8 · "Within just ONE week, all three of Iceland's biggest banks collapsed." the towers fall one by one
XI.collapse=(c,t,u,d)=>{const t0=TW('week');const f=[0,1,2].map(i=>clamp((t-(t0+0.3+i*0.9))/1.1));camAt(c,'fi_wideR',[0,30,-14],1.04,dzSh(t,f.some(k=>k>0&&k<1)?10:0));towers(c,t,f);c.restore();
  cgrade(c,t,{tint:'rgba(40,40,60,0.35)',v:0.65});const k=clamp((t-TW('one')+0.1)/0.3);if(k>0){txt(c,'1 WEEK',540,440,96,'#ffd23f',{sw:16});}
  BANKS.forEach((b,i)=>{const kk=clamp((t-(t0+0.5+i*0.9))/0.3);if(kk>0){c.save();c.globalAlpha=kk;txt(c,b.n,[260,560,830][i],[620,560,640][i],34,'#ff6a5a',{sw:8});c.restore();}});};
// 9 · "The country's currency, the krona, went into free fall." a giant krona tumbling down past the city
XI.krona=(c,t,u,d)=>{camAt(c,'rv_wide',[-0.8,9,-40],1.06,{});c.restore();regrade(c,'blur(6px) brightness(0.7) saturate(0.7)');const k=clamp((t-TW('krona')+0.3)/1.6);
  kronaCoin(c,540+Math.sin(t*3)*40,lerp(-200,1500,eio(k)),220,t*2.4,Math.cos(t*5));for(let i=0;i<14;i++){const y=lerp(-260,1460,eio(k))-i*60;c.strokeStyle=`rgba(255,255,255,${0.25*(1-i/14)})`;c.lineWidth=6;seg(c,360,y,720,y);}
  cgrade(c,t,{v:0.6});if(card(c,540,420,560,150,clamp((t-TW('fall')+0.1)/0.3),{col:'#ff5a4a'})){txt(c,'ISK ▼',0,4,80,'#ff5a4a',{stroke:false});cardEnd(c);}};
// 10 · "Its stock market lost over 80 percent of its value." the exchange board crashes
XI.stocks=(c,t,u,d)=>{c.fillStyle='#06080c';c.fillRect(0,0,W,H);const k=clamp((t-TW('lost')+0.2)/1.6);c.save();c.translate(540,880);
  c.fillStyle='#0c1018';c.strokeStyle='#2a3444';c.lineWidth=6;c.beginPath();c.roundRect(-460,-420,920,760,20);c.fill();c.stroke();txt(c,'ICELAND STOCK EXCHANGE',0,-360,36,'#8ab0d0',{stroke:false,ls:4});
  c.strokeStyle='rgba(120,160,200,0.15)';c.lineWidth=2;for(let i=0;i<6;i++)seg(c,-400,-280+i*100,400,-280+i*100);
  c.strokeStyle='#ff4a3a';c.lineWidth=10;c.lineJoin='round';c.beginPath();const N=40;let lx=0,ly=0;for(let i=0;i<=N*k;i++){const s=i/N;const v=s<0.2?0.85+Math.sin(s*60)*0.03:lerp(0.85,0.14,eio((s-0.2)/0.8))+Math.sin(s*50)*0.02;lx=-400+s*800;ly=220-v*500;i?c.lineTo(lx,ly):c.moveTo(lx,ly);}c.stroke();
  const pct=Math.round(lerp(0,83,eo(clamp((t-TW('80')+0.4)/1.0))));txt(c,'-'+pct+'%',0,-170,150,'#ff4a3a',{sw:0});c.restore();
  for(let i=0;i<10;i++){const y=((t*400+i*200)%1920);c.fillStyle='rgba(255,60,50,0.05)';c.fillRect(0,y,W,30);}};
// 11 · "And Iceland's government faced an impossible question:" parliament in the snow, the prime minister at the steps
XI.gov=(c,t,u,d)=>{camAt(c,'gv_wide',[0,4.4,-10],1.0+u*0.04,{});const p=gp(560,1560);const r=who(c,'pm',p,F('sad','worried','frown',{seed:5}));c.restore();snowFx(c,t,110,0.8);cgrade(c,t,{v:0.6});
  tagC(c,540,420,'THE GOVERNMENT',clamp((u-0.2)/0.3));stamp(c,'IMPOSSIBLE',540,620,clamp((t-TW('impossible')+0.1)/0.3),'#ff5a4a',-0.1,90);};
// 12 · "How do you save banks that are almost ten times bigger than your entire economy?" a tiny lifebuoy vs the giants
XI.question=(c,t,u,d)=>{camAt(c,'fi_low',[0,20,-14],1.1,{});c.restore();regrade(c,'brightness(0.55) saturate(0.6)');who(c,'pm',[0,0,0],F('wide','worried','o',{seed:5,abs:{x:540,y:1900,s:2.5}}));
  const k=clamp((t-TW('save')+0.1)/0.4);if(k>0){c.save();c.globalAlpha=k;c.translate(540,640);c.strokeStyle='#e8402a';c.lineWidth=30;c.beginPath();c.arc(0,0,60,0,TAU);c.stroke();c.strokeStyle='#fff';c.lineWidth=30;c.setLineDash([47,47]);c.beginPath();c.arc(0,0,60,0,TAU);c.stroke();c.setLineDash([]);c.restore();}
  const q=clamp((t-TW('bigger')+0.1)/0.3);if(q>0)txt(c,'?',540+Math.sin(t*3)*6,430,200,'#ffd23f',{sw:24});cgrade(c,t,{v:0.65});};
// 13 · "…took control of the failed banks, protected domestic banking operations, and allowed much of the foreign debt to go through bankruptcy proceedings."
XI.split=(c,t,u,d)=>{camAt(c,'fi_wideG',[0,30,-14],1.04,{});c.restore();regrade(c,'blur(8px) brightness(0.45)');
  const k1=clamp((t-TW('control')+0.1)/0.3);if(card(c,540,420,760,150,k1,{col:'#ffd23f'})){txt(c,'GOVERNMENT TAKES CONTROL',0,4,42,'#ffd23f',{stroke:false});cardEnd(c);}
  const k2=clamp((t-TW('protected')+0.1)/0.3);if(card(c,290,780,440,330,k2,{col:'#4ade80'})){txt(c,'NEW BANKS',0,-100,44,'#4ade80',{stroke:false});txt(c,'ICELANDIC',0,-20,36,'#fff',{stroke:false});txt(c,'SAVINGS',0,26,36,'#fff',{stroke:false});txt(c,'✔ PROTECTED',0,100,38,'#4ade80',{stroke:false});cardEnd(c);}
  const k3=clamp((t-TW('foreign')+0.1)/0.3);if(card(c,790,780,440,330,k3,{col:'#ff5a4a'})){txt(c,'OLD BANKS',0,-100,44,'#ff5a4a',{stroke:false});txt(c,'FOREIGN',0,-20,36,'#fff',{stroke:false});txt(c,'DEBT',0,26,36,'#fff',{stroke:false});cardEnd(c);}
  stamp(c,'BANKRUPTCY',790,880,clamp((t-TW('bankruptcy')+0.1)/0.3),'#ff4a3a',-0.12,62);cgrade(c,t,{v:0.6});};
// 14 · "It also received a $2.1 billion rescue loan from the IMF." the IMF envoy hands over the lifeline
XI.imf=(c,t,u,d)=>{camAt(c,'gv_wide',[0,4.4,-10],1.08,{});c.restore();snowFx(c,t,80,0.7);const k=eo(clamp(u/0.9));
  const ri=who(c,'imf',[0,0,0],F('focus','flat','smile',{seed:6,f:1,view:'3q',abs:{x:300,y:1700,s:2.3},hf:[lerp(60,150,k),-20]}));const rp=who(c,'pm',[0,0,0],F(u>0.8?'happy':'wide','up',u>0.8?'smile':'o',{seed:5,f:-1,view:'3q',abs:{x:790,y:1700,s:2.3},hf:[lerp(-40,-140,k),-20]}));
  if(ri){c.save();c.translate(lerp(ri.hf.x,rp?rp.hf.x:700,clamp((u-0.9)/0.5)),ri.hf.y+40);c.fillStyle='#2a2018';c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.roundRect(-70,-10,140,96,10);c.fill();c.stroke();c.strokeRect(-24,-26,48,18);c.fillStyle='#c8a040';c.fillRect(-60,30,120,8);c.restore();}
  cgrade(c,t,{v:0.55});if(card(c,540,500,640,200,clamp((t-TW('billion')+0.2)/0.3),{col:'#4ade80'})){txt(c,'$2.1 BILLION',0,-20,80,'#4ade80',{stroke:false});txt(c,'IMF RESCUE LOAN',0,52,34,'#fff',{stroke:false,ls:4});cardEnd(c);}};
// 15 · "But here's the surprising part." the clouds part over Reykjavík
XI.surprise=(c,t,u,d)=>{const k=eio(clamp(u/d));camAt(c,'rv_wide',[-0.8,9,-40],1.06-u*0.02,{});c.restore();c.save();c.globalAlpha=k;c.drawImage(IMG['rv_gold'],0,0,W,H);c.restore();snowFx(c,t,60,0.6*(1-k));cgrade(c,t,{flare:[880,560],v:0.55});};
// 16 · "Iceland didn't disappear into financial ruin." life goes on: people out on the golden street
XI.noruin=(c,t,u,d)=>{camAt(c,'rv_gold',[-0.8,9,-40],1.0+u*0.03,hh(t,2));const L=[];for(const [x,y,k] of [[300,1560,'ice1'],[760,1520,'ice3'],[560,1420,'ice2'],[420,1360,'fisher']]){const p=gp(x,y);L.push(A_(p,()=>who(c,k,p,F('happy','up','smile',{seed:x,walk:1,ph:t*6+x}))));}depth(L);c.restore();
  cgrade(c,t,{flare:[880,560],v:0.5});stamp(c,'NOT BANKRUPT',540,560,clamp((t-TW('ruin')+0.1)/0.3),'#4ade80',-0.1,80);};
// 17 · "It restructured its banking system, imposed temporary restrictions on money leaving the country, and gradually rebuilt its economy."
XI.rebuild=(c,t,u,d)=>{const t2=TW('imposed')-0.1,t3=TW('gradually')-0.1;
  if(t<t2){camAt(c,'fi_wideR',[0,30,-14],1.04,{});const k=clamp((t-TW('restructured'))/1.6);towers(c,t,[0,1,2].map(i=>1-eo(clamp(k*1.3-i*0.15))),{noDust:1});c.restore();cgrade(c,t,{v:0.5});tagC(c,540,420,'RESTRUCTURED',clamp((t-TW('restructured'))/0.3),'#4ade80');return;}
  if(t<t3){c.fillStyle='#0c1420';c.fillRect(0,0,W,H);const k=clamp((t-t2)/0.6);moneyStream(c,t,150,900,560,900,14,1,'€$£');c.save();c.fillStyle='#ff5a4a';c.strokeStyle=OL;c.lineWidth=6;c.fillRect(580,600,40,600);c.strokeRect(580,600,40,600);for(let i=0;i<6;i++){c.fillStyle=i%2?'#fff':'#ff5a4a';c.fillRect(620,620+i*95,240*eo(k),50);c.strokeRect(620,620+i*95,240*eo(k),50);}c.restore();
    txt(c,'CAPITAL CONTROLS',540,440,64,'#ffd23f',{sw:12});txt(c,'MONEY CAN\'T LEAVE',540,1500,44,'#fff',{sw:10});return;}
  camAt(c,'rv_gold',[-0.8,9,-40],1.04,{});const L=[];for(const [x,y,k] of [[340,1540,'fisher'],[720,1500,'ice3']]){const p=gp(x,y);L.push(A_(p,()=>who(c,k,p,F('happy','up','smile',{seed:x,walk:1,ph:t*6}))));}depth(L);c.restore();cgrade(c,t,{flare:[880,560],v:0.5});
  const k=clamp((t-t3)/1.6);if(card(c,540,540,640,260,clamp((t-t3)/0.3),{col:'#4ade80'})){c.strokeStyle='#4ade80';c.lineWidth=10;c.lineJoin='round';c.beginPath();for(let i=0;i<=30*k;i++){const s=i/30;const x=-260+s*520,y=70-Math.pow(s,1.3)*150+Math.sin(s*20)*8;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();txt(c,'ECONOMY ▲',0,-90,40,'#4ade80',{stroke:false});cardEnd(c);}};
// 18 · "The country that nearly went bankrupt became one of the most remarkable financial recovery stories of the crisis."
XI.recovery=(c,t,u,d)=>{camAt(c,'rv_gold',[-0.8,9,-40],lerp(1.12,1.0,eo(clamp(u/d))),{});const L=[];for(const [x,y,k] of [[260,1580,'ice2'],[820,1560,'ice4'],[560,1460,'ice1']]){const p=gp(x,y);L.push(A_(p,()=>who(c,k,p,F('happy','up','smile',{seed:x}))));}depth(L);c.restore();
  cgrade(c,t,{flare:[880,560],v:0.45});tagC(c,540,420,'A REMARKABLE RECOVERY',clamp((t-TW('remarkable')+0.1)/0.3),'#4ade80');};
// 19 · "And all of it started with three banks that had simply grown too big to save." the ruins at dusk → fade
XI.end=(c,t,u,d)=>{camAt(c,'fi_wideR',[0,30,-14],1.0+u*0.02,{});c.restore();snowFx(c,t,100,0.8);cgrade(c,t,{tint:'rgba(30,40,70,0.4)',v:0.7});
  const k=clamp((t-TW('big')+0.1)/0.3);if(k>0){c.save();c.globalAlpha=k;txt(c,'TOO BIG',540,520,130,'#fff',{sw:20});txt(c,'TO SAVE',540,660,130,'#ff4a3a',{sw:20});c.restore();}fadeBlack(c,(t-(END-1.7))/1.7);};
const XSEQ=[['wake',0],['ten',LT(1)-0.1],['iceland',LT(2)-0.1],['borrow',LT(3)-0.1],['powerful',TW('becoming')-0.2],['crisis',LT(4)-0.1],['confidence',LT(5)-0.1],['collapse',LT(6)-0.1],['krona',LT(7)-0.1],['stocks',LT(8)-0.1],
  ['gov',LT(9)-0.1],['question',LT(10)-0.1],['split',LT(11)-0.1],['imf',LT(12)-0.1],['surprise',LT(13)-0.1],['noruin',LT(14)-0.1],['rebuild',LT(15)-0.1],['recovery',LT(16)-0.1],['end',LT(17)-0.1]];
SHOTS.length=0;XSEQ.forEach(([k,t0],i)=>{const t1=i+1<XSEQ.length?XSEQ[i+1][1]:END;SHOTS.push([t0,(c,t)=>XI[k](c,t,t-t0,t1-t0)]);});SHOTS.sort((a,b)=>a[0]-b[0]);
