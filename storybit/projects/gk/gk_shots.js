'use strict';
// ===== "What if Genghis Khan had a game system?" — Style B =====
SH={};
KEY.clear();['STEPPE','SCREEN','TEMÜJIN','XP','CHARISMA','STRENGTH','RATS','ARCHERY','SKY','COLLAR','SUNRISE','RIVER','UNBREAKABLE','SIDES','THOUSAND','1206','RULER','SYSTEM','PERSIA'].forEach(k=>KEY.add(k.replace(/[^A-Z0-9]/g,'')));
const P=(c,kind,x,y,s,t,o={})=>fig2(c,Object.assign({kind,x,y,s,t,view:'front',f:1,eyes:'open',brow:'flat',mouth:'flat'},o));
const darkBG=(c,t,col='#060a16')=>{c.fillStyle=col;c.fillRect(0,0,W,H);c.strokeStyle='rgba(95,227,255,0.06)';c.lineWidth=2;for(let x=0;x<W;x+=60)seg(c,x,0,x,H);for(let y=0;y<H;y+=60)seg(c,0,y,W,y);
  for(let i=0;i<40;i++){const y=((hash(i)*H)-t*40*(0.5+hash(i*3)))%H;c.fillStyle=`rgba(95,227,255,${0.15+0.2*hash(i*5)})`;c.fillRect(hash(i*7)*W,(y+H)%H,3,3);}};
// composite recurve bow held in the front hand, arrow drawn back to the rear hand
function bow(c,fh,bh,s,draw=1,o={}){const ang=Math.atan2(fh.y-bh.y,fh.x-bh.x);c.save();c.translate(fh.x,fh.y);c.rotate(ang);c.strokeStyle=K2;c.lineWidth=11*s;c.lineCap='round';
  const L=70*s;c.beginPath();c.moveTo(-6*s,-L);c.quadraticCurveTo(18*s,-L*0.55,4*s,-L*0.1);c.quadraticCurveTo(-4*s,0,4*s,L*0.1);c.quadraticCurveTo(18*s,L*0.55,-6*s,L);c.stroke();c.strokeStyle='#7a4a24';c.lineWidth=6*s;c.stroke();
  const dx=bh.x-fh.x,dy=bh.y-fh.y,dl=Math.hypot(dx,dy);c.strokeStyle='#e8e4d8';c.lineWidth=2*s;c.beginPath();c.moveTo(-6*s,-L);c.lineTo(-dl*draw,0);c.lineTo(-6*s,L);c.stroke();
  if(o.arrow!==false){c.strokeStyle='#5a3a1a';c.lineWidth=4*s;seg(c,-dl*draw,0,40*s,0);c.fillStyle='#9a9aa2';c.beginPath();c.moveTo(52*s,0);c.lineTo(38*s,-6*s);c.lineTo(38*s,6*s);c.closePath();c.fill();c.fillStyle='#c8201a';c.fillRect(-dl*draw,-5*s,14*s,10*s);}c.restore();}
let BOW=null;
const bowAt=(ang,draw=0.7,arrow=1)=>(c,h,s,f)=>{BOW={x:h.x+Math.cos(ang)*50*s,y:h.y+Math.sin(ang)*50*s,ang,s};c.save();c.translate(h.x,h.y);c.rotate(ang);c.lineCap='round';const L=62*s;c.strokeStyle=K2;c.lineWidth=10*s;c.beginPath();c.moveTo(-8*s,-L);c.quadraticCurveTo(16*s,-L*0.5,2*s,-L*0.08);c.quadraticCurveTo(-4*s,0,2*s,L*0.08);c.quadraticCurveTo(16*s,L*0.5,-8*s,L);c.stroke();c.strokeStyle='#8a5a2a';c.lineWidth=5*s;c.stroke();
  const d=draw*70*s;c.strokeStyle='#eee8d8';c.lineWidth=2*s;c.beginPath();c.moveTo(-8*s,-L);c.lineTo(-d,0);c.lineTo(-8*s,L);c.stroke();if(arrow){c.strokeStyle='#4a2a14';c.lineWidth=4*s;seg(c,-d,0,44*s,0);c.fillStyle='#a8a8b0';c.beginPath();c.moveTo(56*s,0);c.lineTo(42*s,-6*s);c.lineTo(42*s,6*s);c.fill();c.fillStyle='#c8201a';c.fillRect(-d,-5*s,14*s,10*s);}c.restore();};
function arrowFly(c,x0,y0,x1,y1,k,s=1){if(k<=0||k>=1)return;const ar=Math.max(0,Math.hypot(x1-x0,y1-y0)*0.06);const x=lerp(x0,x1,k),y=lerp(y0,y1,k)-Math.sin(k*Math.PI)*ar;const dy=(y1-y0)-Math.cos(k*Math.PI)*Math.PI*ar,a=Math.atan2(dy,x1-x0);c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='rgba(255,255,255,0.35)';c.lineWidth=3*s;seg(c,-140*s,0,-50*s,0);c.strokeStyle='#4a2a14';c.lineWidth=4*s;seg(c,-50*s,0,20*s,0);c.fillStyle='#c8201a';c.fillRect(-50*s,-5*s,14*s,10*s);c.fillStyle='#a8a8b0';c.beginPath();c.moveTo(32*s,0);c.lineTo(18*s,-7*s);c.lineTo(18*s,7*s);c.fill();c.restore();}
// a marmot sitting up on its burrow mound
function marmot(c,x,y,s,t,dead=0){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
  c.fillStyle='#6a5236';c.beginPath();c.ellipse(0,2,58,14,0,0,TAU);c.fill();c.fillStyle='#2a1e14';c.beginPath();c.ellipse(14,2,20,6,0,0,TAU);c.fill();
  if(dead){c.rotate(-1.45);c.translate(10,10);}const br=dead?0:Math.sin(t*3)*1.5,look=dead?0:Math.sin(t*1.7)*3;
  const g=c.createRadialGradient(-10,-60,6,0,-40,60);g.addColorStop(0,'#c49a64');g.addColorStop(0.6,'#9a7246');g.addColorStop(1,'#5e4226');c.strokeStyle=K2;c.lineWidth=4;
  c.fillStyle='#5e4226';c.beginPath();c.ellipse(-26,-6,14,8,0.5,0,TAU);c.fill();c.stroke();
  c.fillStyle=g;c.beginPath();c.moveTo(-26,0);c.quadraticCurveTo(-34,-50,-16,-78+br);c.quadraticCurveTo(0,-90+br,16,-78+br);c.quadraticCurveTo(34,-50,26,0);c.quadraticCurveTo(0,8,-26,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e2c89a';c.beginPath();c.ellipse(0,-30,14,26,0,0,TAU);c.fill();
  c.fillStyle=g;c.beginPath();c.ellipse(look,-94+br,22,19,0,0,TAU);c.fill();c.stroke();
  for(const sx of [-1,1]){c.fillStyle='#7a5a36';c.beginPath();c.arc(look+sx*15,-110+br,6,0,TAU);c.fill();c.stroke();}
  c.fillStyle='#e8d4ac';c.beginPath();c.ellipse(look,-86+br,11,8,0,0,TAU);c.fill();
  if(dead){c.strokeStyle='#1a1010';c.lineWidth=2.5;for(const sx of [-1,1]){seg(c,look+sx*8-3,-100,look+sx*8+3,-94);seg(c,look+sx*8+3,-100,look+sx*8-3,-94);}}
  else{for(const sx of [-1,1]){c.fillStyle='#120c08';c.beginPath();c.arc(look+sx*8,-97+br,3.6,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(look+sx*8+1.2,-98.4+br,1.2,0,TAU);c.fill();}}
  c.fillStyle='#d8807a';c.beginPath();c.ellipse(look,-89+br,3.4,2.4,0,0,TAU);c.fill();c.strokeStyle='rgba(30,20,10,0.6)';c.lineWidth=1.2;for(const sx of [-1,1])for(const dy of [-2,1]){seg(c,look+sx*5,-87+br+dy,look+sx*22,-89+br+dy*2);}
  c.fillStyle='#fff';c.fillRect(look-2.5,-84+br,5,4);c.strokeStyle=K2;c.lineWidth=3;c.fillStyle='#8a6a42';for(const sx of [-1,1]){c.beginPath();c.ellipse(sx*7,-58+br,6,9,0,0,TAU);c.fill();c.stroke();}
  c.restore();}
function rat(c,x,y,s,t,dead=0,dir=-1){c.save();c.translate(x,y);c.scale(s*dir,s);c.lineJoin='round';c.lineCap='round';c.fillStyle='rgba(0,0,0,0.3)';c.beginPath();c.ellipse(0,2,46,8,0,0,TAU);c.fill();
  if(dead){c.translate(0,-6);c.scale(1,-1);c.translate(0,22);}const sc=dead?0:Math.sin(t*16)*3;
  c.strokeStyle='#d89a8a';c.lineWidth=4;c.beginPath();c.moveTo(-34,-14);c.bezierCurveTo(-70,-10,-80,-40,-110,-30+Math.sin(t*4)*6);c.stroke();
  for(const [lx,ph] of [[-20,0],[16,Math.PI]]){c.strokeStyle='#5a4a42';c.lineWidth=5;seg(c,lx,-10,lx+Math.sin(t*16+ph)*4,0);}
  const g=c.createRadialGradient(-6,-32,4,0,-20,46);g.addColorStop(0,'#8a8078');g.addColorStop(1,'#4a403a');c.fillStyle=g;c.strokeStyle=K2;c.lineWidth=4;
  c.beginPath();c.moveTo(-38,-14);c.quadraticCurveTo(-36,-42,0,-40);c.quadraticCurveTo(30,-40,44,-24+sc*0.3);c.lineTo(60,-16+sc*0.3);c.quadraticCurveTo(44,-6,30,-8);c.quadraticCurveTo(0,-2,-38,-14);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8a8a0';c.beginPath();c.ellipse(34,-38,9,11,-0.3,0,TAU);c.fill();c.stroke();c.fillStyle='#d88880';c.beginPath();c.arc(61,-16+sc*0.3,4,0,TAU);c.fill();
  if(dead){c.strokeStyle='#120c08';c.lineWidth=2.4;seg(c,40,-28,46,-22);seg(c,46,-28,40,-22);}else{c.fillStyle='#120c08';c.beginPath();c.arc(44,-25+sc*0.3,3.4,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(45,-26+sc*0.3,1.1,0,TAU);c.fill();}
  c.strokeStyle='rgba(20,14,10,0.6)';c.lineWidth=1.2;for(const dy of [-3,0,3])seg(c,58,-16+dy,80,-20+dy*2);c.strokeStyle=K2;c.lineWidth=4;c.fillStyle='#6a5e56';for(const lx of [-26,22]){c.beginPath();c.ellipse(lx,-8,8,6,0,0,TAU);c.fill();}c.restore();}
function bird(c,x,y,s,t,ph=0,dead=0){c.save();c.translate(x,y);c.scale(s,s);if(dead)c.rotate(dead*3);const fl=Math.sin(t*14+ph)*(dead?0.2:1);c.strokeStyle='#1a1a22';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-34,-fl*18);c.quadraticCurveTo(-14,-4-fl*10,0,0);c.quadraticCurveTo(14,-4-fl*10,34,-fl*18);c.stroke();c.fillStyle='#1a1a22';c.beginPath();c.ellipse(0,1,8,5,0,0,TAU);c.fill();c.restore();}
// the wooden collar (cangue): a heavy board around the neck
function cangue(c,x,y,s){c.save();c.translate(x,y);const g=c.createLinearGradient(0,-30*s,0,30*s);g.addColorStop(0,'#9a7448');g.addColorStop(1,'#5a3e22');c.fillStyle=g;c.strokeStyle=K2;c.lineWidth=5*s;c.beginPath();c.rect(-92*s,-20*s,184*s,44*s);c.fill();c.stroke();
  c.strokeStyle='rgba(40,24,10,0.6)';c.lineWidth=2*s;for(const yy of [-8,6,16])seg(c,-88*s,yy*s,88*s,yy*s);c.fillStyle='#3a2a1a';for(const xx of [-70,70]){c.beginPath();c.arc(xx*s,2*s,5*s,0,TAU);c.fill();}c.restore();}
function torchFire(c,x,y,s,t){c.save();c.strokeStyle='#4a2a14';c.lineWidth=7*s;seg(c,x,y,x,y-90*s);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y-100*s,0,x,y-100*s,160*s);g.addColorStop(0,'rgba(255,190,90,0.7)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.fillRect(x-160*s,y-260*s,320*s,320*s);
  c.fillStyle='rgba(255,210,120,0.95)';c.beginPath();c.moveTo(x-12*s,y-90*s);c.quadraticCurveTo(x-14*s+Math.sin(t*12)*4*s,y-120*s,x+Math.sin(t*9)*6*s,y-140*s);c.quadraticCurveTo(x+14*s,y-115*s,x+12*s,y-90*s);c.fill();c.restore();}
// ---------------- 1 · "A starving nine-year-old was left to die on the frozen steppe…"
SH.hook=function(c,t){L2={dx:1,rim:'#ffb8a0',amb:'#2a2a48'};const z=lerp(1.0,1.14,eo(clamp(t/A(1))));
  steppe(c,t,{x:540,y:1250,z,mm:50},{sky:'frost',wind:200,far:(c2,GY)=>{const k=t*30;for(let i=0;i<9;i++){const x=900+i*70+k,y=GY-118;c2.fillStyle='#2a2438';c2.beginPath();c2.ellipse(x,y,22,10,0,0,TAU);c2.fill();c2.fillRect(x-3,y-26,6,18);c2.beginPath();c2.arc(x,y-30,6,0,TAU);c2.fill();c2.fillRect(x+16,y-12,4,14);c2.fillRect(x-20,y-12,4,14);}},
    world:(c2,GY)=>{P(c2,'temboy',540,GY+580,2.3,t,{eyes:'open',brow:'worried',mouth:'wobble',hf:[30,96],hb:[-30,96],crouch:6});}});
  vignette(c,0.55);};
// 2 · "…and then a glowing blue screen appeared in front of him."
SH.screen=function(c,t){L2={dx:-1,rim:'#9fe8ff',amb:'#1a2440'};const tg=TW('glowing')-0.1,k=clamp((t-tg)/0.4);
  steppe(c,t,{x:540,y:1300,z:1.0,mm:85},{sky:'frost',snowfall:true,world:(c2,GY)=>{P(c2,'temboy',540,GY+820,2.9,t,{eyes:k>0?'wide':'open',brow:k>0?'up':'worried',mouth:k>0?'o':'wobble',hf:[30,96],hb:[-30,96]});}});
  if(k>0){sysGlow(c,540,640,900,0.35*k);sysFrame(c,540,600,780,380,k*1.2,{title:'SYSTEM',t});sysLine(c,'. . .',0,40,60,(t-tg-0.4)/0.4);sysEnd(c);}vignette(c,0.5);};
// 3 · "System activated. Welcome, Temüjin."
SH.activated=function(c,t){darkBG(c,t);sysBurst(c,t,A(2)-0.05,540,860);sysMsg(c,t,A(2)-0.1,[['SYSTEM ACTIVATED',A(2),SYS,62],['',0],['WELCOME, TEMÜJIN.',TW('welcome')-0.05,'#ffffff',58]],{y:860,h:520});};
// 4 · "The rules were simple."
SH.rules=function(c,t){darkBG(c,t);sysMsg(c,t,A(3)-0.1,[['THE RULES',A(3),SYS,60]],{y:900,h:300,title:'GUIDE',icon:'?'});};
// 5 · "Every hunt, every fight, every man who follows you… gives XP."
SH.xp=function(c,t){darkBG(c,t);const items=[['HUNT',TW('hunt')],['FIGHT',TW('fight')],['FOLLOWER',TW('man')]];
  items.forEach(([s,tt],i)=>{const k=(t-tt+0.1)/0.3;const y=560+i*260;if(!sysFrame(c,540,y,760,200,k,{t}))return;c.save();
    if(i===0){c.strokeStyle=SYS;c.lineWidth=7;c.beginPath();c.arc(-250,0,60,-1.2,1.2);c.stroke();seg(c,-226,-56,-226,56);}else if(i===1){c.strokeStyle=SYS;c.lineWidth=9;seg(c,-300,50,-200,-50);seg(c,-300,-50,-200,50);}else{c.fillStyle=SYS;c.beginPath();c.arc(-250,-24,26,0,TAU);c.fill();c.beginPath();c.ellipse(-250,40,44,30,0,Math.PI,TAU);c.fill();}
    sysLine(c,s,-170,0,54,1,'#fff',{al:'left',w:900});sysLine(c,'+XP',340,0,58,(t-TW('gives'))/0.3,GOLD_C,{glow:1,w:900,al:'right'});c.restore();sysEnd(c);});
  const xk=clamp((t-TW('gives'))/0.8);xpBar(c,t,540,1430,640,0.1+0.85*eo(xk),{lv:1});};
// 6 · "Level up, and you choose your stats."
SH.levelup=function(c,t){darkBG(c,t);const t0=A(5)-0.05;sysBurst(c,t,t0,540,800,'255,210,90');const k=back(clamp((t-t0)/0.35));c.save();c.translate(540,800);c.scale(k,k);glowTxt(c,'LEVEL UP!',0,0,140,GOLD_C,{ls:10});c.restore();
  sysMsg(c,t,TW('choose')-0.1,[['+5 STAT POINTS',TW('choose'),GOLD_C,54]],{y:1040,h:240,title:'REWARD',icon:'★'});};
// 7 · "Strength. Speed. Brains."  8 · "Or the dangerous one… charisma."
SH.stats=function(c,t){darkBG(c,t);statusWin(c,t,A(6)-0.15,{lv:2,STR:6,AGI:7,INT:5,CHA:Math.round(lerp(5,99,eo(clamp((t-TW('charisma'))/0.7)))),chaRed:t>TW('dangerous'),pts:5,
    hi:{STR:Math.min(clamp((t-TW('strength'))/0.2),1-clamp((t-TW('speed'))/0.2)),AGI:Math.min(clamp((t-TW('speed'))/0.2),1-clamp((t-TW('brains'))/0.2)),INT:Math.min(clamp((t-TW('brains'))/0.2),1-clamp((t-TW('dangerous'))/0.2)),CHA:clamp((t-TW('dangerous'))/0.3)}});
  if(t>TW('charisma')){toast(c,t,TW('charisma'),'⚠ DANGEROUS STAT',{col:RED_C,y:420});}};
// 9 · "First quest: Feed your family. Reward: plus two strength."
SH.quest=function(c,t){L2={dx:1,rim:'#ffc8a0',amb:'#2a2a48'};steppe(c,t,{x:540,y:1250,z:1.02,mm:50},{sky:'frost',gers:[[300,1.4]],world:(c2,GY)=>{
    P(c2,'mother',320,GY+560,1.8,t,{f:1,view:'3q',eyes:'closed',brow:'worried',mouth:'frown',hf:[30,96],hb:[-30,96]});P(c2,'sib',490,GY+580,1.5,t,{eyes:'open',brow:'worried',mouth:'frown',hf:[26,96],hb:[-26,96]});
    P(c2,'temboy',770,GY+590,1.75,t,{f:-1,view:'3q',eyes:'open',brow:'angry',mouth:'flat',hf:[-30,96],hb:[30,96]});}});
  sysMsg(c,t,A(8)-0.1,[['FEED YOUR FAMILY',TW('feed'),'#fff',54],['REWARD: +2 STR',TW('reward'),GOLD_C,50]],{y:640,h:330,title:'DAILY QUEST',icon:'!'});vignette(c,0.5);};
// 10 · "So he hunted rats. Marmots. Anything that moved."
SH.hunt=function(c,t){L2={dx:1,rim:'#ffc8a0',amb:'#2a2a48'};const sh=[TW('rats'),TW('marmots'),TW('anything')];const fly=sh.some(ts=>t>ts-0.02&&t<ts+0.25);
  steppe(c,t,{x:540,y:1250,z:1.0,mm:35},{sky:'frost',world:(c2,GY)=>{P(c2,'temboy',250,GY+580,1.85,t,{f:1,view:'3q',eyes:'squeeze',brow:'angry',mouth:'flat',hf:[100,-10],hb:[30,-4],propF:bowAt(0.22,fly?0.2:0.85,!fly)});
    const T=[[640,GY+250,'rat',2.0],[870,GY+420,'marmot',1.8],[700,GY+590,'rat',2.1]];
    sh.forEach((ts,i)=>{const [x,y,k,sc]=T[i];if(t<A(9)-0.2)return;const dead=t>ts+0.25;if(k==='rat')rat(c2,x,y,sc,t,dead?1:0,-1);else marmot(c2,x,y,sc,t,dead?1:0);
      if(BOW)arrowFly(c2,BOW.x,BOW.y,x,y-(k==='rat'?24:60)*sc,(t-ts)/0.25,1.2);});}});
  sh.forEach((ts,i)=>plusPop(c,t,ts+0.25,'+10 XP',[640,870,700][i],[1400,1560,1740][i]-170));xpBar(c,t,540,560,640,clamp((t-A(9))/3.5),{lv:2});vignette(c,0.5);};
// 11 · "Skill unlocked: Archery, level one."
SH.skill=function(c,t){L2={dx:1,rim:'#9fe8ff',amb:'#1a2440'};steppe(c,t,{x:540,y:1300,z:1.0,mm:85},{sky:'frost',world:(c2,GY)=>{P(c2,'temboy',540,GY+700,2.7,t,{eyes:'wide',brow:'up',mouth:'smile',hf:[34,92],hb:[-34,92]});}});
  sysBurst(c,t,A(10)-0.05,540,720);sysMsg(c,t,A(10)-0.1,[['SKILL UNLOCKED',A(10),SYS,56],['ARCHERY · LV.1',TW('archery'),'#fff',60]],{y:720,h:330,title:'NEW SKILL',icon:'➶'});vignette(c,0.45);};
// 12 · "A week later, he was hitting birds out of the sky."
SH.birds=function(c,t){L2={dx:1,rim:'#ffd8b0',amb:'#2a3048'};const t0=A(11);const shots=[t0+0.5,t0+1.2,t0+1.9];const fly=shots.some(ts=>t>ts-0.02&&t<ts+0.3);
  steppe(c,t,{x:540,y:1350,z:1.0,mm:35},{sky:'dawn',snow:1,world:(c2,GY)=>{P(c2,'temboy',330,GY+580,1.85,t,{f:1,view:'3q',eyes:'sly',brow:'angry',mouth:'smirk',hf:[80,-90],hb:[14,-40],propF:bowAt(-0.85,fly?0.2:0.85,!fly)});
    for(let i=0;i<5;i++){const hitT=shots[i%3]+0.3;const dead=i<3&&t>hitT;const bx=((200+i*190+t*120)%1300)-100,by=380+(i%2)*140+(dead?(t-hitT)*(t-hitT)*900:0);bird(c2,bx,by,1.3,t,i,dead?clamp((t-hitT)*2):0);
      if(i<3&&BOW){const hx=((200+i*190+hitT*120)%1300)-100,hy=380+(i%2)*140;arrowFly(c2,BOW.x,BOW.y,hx,hy,(t-shots[i])/0.3,1.4);}}}});
  const lv=1+Math.floor(clamp((t-t0-0.4)/2.0)*6);toast(c,t,t0+0.4,'ARCHERY  LV.'+lv,{dur:3,y:470});vignette(c,0.45);};
// 13 · "Then rivals caught him and locked a heavy wooden collar around his neck."
SH.caught=function(c,t){L2={dx:1,rim:'#ffb070',amb:'#141a30'};steppe(c,t,{x:540,y:1250,z:1.02+(t-A(12))*0.015,mm:50},{sky:'night',moonX:220,gers:[[880,1.2]],world:(c2,GY)=>{
    torchFire(c2,170,GY+520,1.6,t);torchFire(c2,930,GY+520,1.6,t+1);P(c2,'rival',180,GY+560,1.9,t,{f:1,view:'3q',eyes:'sly',brow:'angry',mouth:'smirk',hf:[20,40],hb:[-30,94]});P(c2,'rival2',900,GY+560,1.9,t,{f:-1,view:'3q',eyes:'open',brow:'angry',mouth:'flat',hf:[-20,40],hb:[30,94]});
    const lk=clamp((t-TW('locked'))/0.4);P(c2,'temteen',540,GY+600,2.3,t,{eyes:lk>0?'squeeze':'shock',brow:lk>0?'angry':'up',mouth:lk>0?'teeth':'o',hf:[34,94],hb:[-34,94]});if(lk>0){const cy=GY+600-2.3*178;cangue(c2,540,lerp(cy-140,cy,eo(lk)),2.3);}}});
  if(Math.abs(t-TW('locked')-0.35)<0.06){c.fillStyle='rgba(255,255,255,0.3)';c.fillRect(0,0,W,H);}vignette(c,0.6);};
// 14 · "Hidden quest: Escape before sunrise."
SH.hidden=function(c,t){darkBG(c,t,'#120608');c.save();c.globalAlpha=0.5+0.3*Math.sin(t*6);c.fillStyle='rgba(255,40,30,0.06)';c.fillRect(0,0,W,H);c.restore();
  sysMsg(c,t,A(13)-0.1,[['ESCAPE',TW('escape'),'#fff',72],['BEFORE SUNRISE',TW('before'),RED_C,52]],{y:880,h:360,title:'HIDDEN QUEST',icon:'!',col:RED_C});};
// 15 · "He dumped every point into speed, slipped out at night, and hid in a freezing river."
SH.escape=function(c,t){const ts=TW('slipped')-0.1;if(t<ts){darkBG(c,t);const k=clamp((t-A(14))/(ts-A(14)-0.2));statusWin(c,t,A(14)-0.15,{lv:5,STR:12,AGI:Math.round(lerp(7,32,k)),INT:9,CHA:14,pts:Math.round(lerp(25,0,k)),hi:{AGI:1},max:40});return;}
  L2={dx:-1,rim:'#a8c8ff',amb:'#0a1020'};const inR=t>TW('hid')-0.1;
  if(!inR){steppe(c,t,{x:540,y:1250,z:1.0,mm:35},{sky:'night',moonX:840,gers:[[300,1.2],[760,0.9]],world:(c2,GY)=>{const x=lerp(260,820,clamp((t-ts)/1.4));P(c2,'temteen',x,GY+580,2.4,t,{f:1,view:'3q',run:1,ph:t*12,eyes:'open',brow:'angry',mouth:'teeth'});cangue(c2,x+20,GY+580-2.4*172,2.4);}});speedLines(c,t,0.3);}
  else river(c,t,{x:540,y:1150,z:1.04,mm:50},{world:(c2,GY,wy)=>{torchFire(c2,240,wy-20,1.3,t);torchFire(c2,860,wy-30,1.2,t+2);P(c2,'rival',260,wy-20,1.3,t,{f:1,view:'3q',eyes:'sly',brow:'angry',mouth:'flat'});
      const x=540,y=wy+520;c2.save();c2.beginPath();c2.rect(0,0,W,y-120);c2.clip();P(c2,'temteen',x,y,2.3,t,{eyes:'squeeze',brow:'worried',mouth:'teeth',hf:[34,90],hb:[-34,90]});cangue(c2,x,y-2.3*178,2.3);c2.restore();
      c2.fillStyle='rgba(20,40,80,0.6)';c2.fillRect(-400,y-120,2000,600);c2.strokeStyle='rgba(180,210,255,0.6)';c2.lineWidth=4;for(let i=0;i<3;i++){c2.beginPath();c2.ellipse(x,y-120,220+i*60+((t*80)%60),20+i*6,0,0,TAU);c2.stroke();}}});
  vignette(c,0.55);};
// 16 · "Title earned: Unbreakable."
SH.title=function(c,t){L2={dx:1,rim:'#ffd8a0',amb:'#2a2030'};steppe(c,t,{x:540,y:1300,z:1.0,mm:85},{sky:'dawn',snow:1,snowfall:false,world:(c2,GY)=>{P(c2,'temteen',540,GY+700,2.7,t,{eyes:'sly',brow:'angry',mouth:'smirk',hf:[34,92],hb:[-34,92]});}});
  sysBurst(c,t,A(15)-0.05,540,700,'255,210,90');sysMsg(c,t,A(15)-0.1,[['TITLE EARNED',A(15),GOLD_C,52],['UNBREAKABLE',TW('unbreakable'),'#fff',78]],{y:700,h:330,title:'ACHIEVEMENT',icon:'★',col:GOLD_C});vignette(c,0.45);};
// 17 · "But his real cheat code was charisma." the grown man, CHA overflowing
SH.cheat=function(c,t){L2={dx:1,rim:'#ffe0a0',amb:'#2a2a3a'};steppe(c,t,{x:540,y:1300,z:lerp(1.0,1.08,clamp((t-A(16))/2)),mm:85},{sky:'gold',snowfall:false,world:(c2,GY)=>{
    const a=clamp((t-TW('charisma',1))/0.4);if(a>0){c2.save();c2.globalCompositeOperation='lighter';const g=c2.createRadialGradient(540,GY+300,0,540,GY+300,700);g.addColorStop(0,`rgba(255,200,90,${0.45*a})`);g.addColorStop(1,'rgba(255,160,60,0)');c2.fillStyle=g;c2.fillRect(-200,GY-500,1500,1600);c2.restore();}
    P(c2,'temujin',540,GY+720,2.8,t,{eyes:'sly',brow:'flat',mouth:'smirk',hf:[38,92],hb:[-38,92]});}});
  const k=clamp((t-TW('charisma',1))/0.6);if(sysFrame(c,540,560,760,170,(t-A(16)+0.1)/0.3,{t})){sysLine(c,'CHA',-300,0,64,1,RED_C,{al:'left',glow:1,w:900});c.fillStyle='rgba(255,90,78,0.15)';c.fillRect(-150,-18,300,36);c.fillStyle=RED_C;c.fillRect(-150,-18,300*lerp(0.2,1,eo(k)),36);sysLine(c,k>=1?'MAX':String(Math.round(lerp(14,99,eo(k)))),300,0,60,1,'#fff',{al:'right',w:900});sysEnd(c);}vignette(c,0.45);};
// 18 · "Enemy warriors looked at him… and switched sides."
SH.switch=function(c,t){L2={dx:1,rim:'#ffe0a0',amb:'#2a2a3a'};const sw=TW('switched')-0.05;steppe(c,t,{x:540,y:1250,z:1.0,mm:50},{sky:'gold',snowfall:false,world:(c2,GY)=>{
    const turned=t>sw;for(let i=0;i<4;i++){const x=600+i*130,y=GY+380+(i%2)*40,ws=1.3-i*0.06;P(c2,i%2?'rival2':'rival',x,y,ws,t,{f:-1,view:'3q',eyes:turned?'wide':'open',brow:turned?'up':'angry',mouth:turned?'o':'flat'});
      const k=clamp((t-sw-i*0.12)/0.25);const col=k>0?SYS:RED_C;c2.save();c2.font='900 44px "Inter Display"';c2.textAlign='center';c2.fillStyle=col;c2.shadowColor=col;c2.shadowBlur=14;c2.fillText(k>0?'ALLY':'ENEMY',x,y-ws*340);c2.restore();}
    P(c2,'temujin',230,GY+580,2.4,t,{f:1,view:'3q',eyes:'sly',brow:'flat',mouth:'smirk',hf:[60,10],hb:[-30,92]});}});vignette(c,0.45);};
// 19 · "One follower. Ten. A thousand." the army grows behind him
SH.army=function(c,t){L2={dx:1,rim:'#ffe0a0',amb:'#2a2a3a'};const n=t<TW('ten')?1:t<TW('thousand')-0.25?10:1000;const g=clamp((t-TW('thousand'))/0.6);
  steppe(c,t,{x:540,y:1250,z:lerp(1.05,0.92,g),mm:35},{sky:'gold',snowfall:false,world:(c2,GY)=>{if(n>=1000){for(let r=0;r<5;r++){const s=0.45+r*0.15,y=GY+60+r*70;for(let x=-500+(r%2)*40;x<1600;x+=70*s+20)P(c2,r%2?'warrior2':'warrior',x,y,s,t,{seed:x+r,eyes:'open',brow:'angry',mouth:'flat'});}}
    else if(n>=10){for(let i=0;i<10;i++)P(c2,i%2?'warrior2':'warrior',100+i*95,GY+260+(i%3)*30,1.0,t,{seed:i,eyes:'open',brow:'angry',mouth:'flat'});}else P(c2,'warrior2',760,GY+420,1.4,t,{f:-1,view:'3q',eyes:'open',brow:'flat',mouth:'smile'});
    P(c2,'temujin',540,GY+580,2.4,t,{eyes:'sly',brow:'flat',mouth:'smirk',hf:[38,92],hb:[-38,92]});}});
  if(sysFrame(c,540,520,620,170,(t-A(18)+0.1)/0.3,{t})){sysLine(c,'FOLLOWERS',-250,0,40,1,SYS,{al:'left',w:900});sysLine(c,n.toLocaleString('en-US'),250,0,72,1,'#fff',{al:'right',w:900,glow:1});sysEnd(c);}vignette(c,0.45);};
// 20 · "In 1206, the tribes knelt."
SH.kurultai=function(c,t){L2={dx:1,rim:'#ffe0a0',amb:'#2a2a3a'};const kn=clamp((t-TW('knelt')+0.2)/0.4);steppe(c,t,{x:540,y:1250,z:1.0,mm:35},{sky:'gold',snowfall:false,gers:[[120,0.8],[960,0.9]],world:(c2,GY)=>{
    for(let i=0;i<9;i++)tug(c2,160+i*95,GY+160,0.9,t);c2.fillStyle='#6a4a2a';c2.strokeStyle=K2;c2.lineWidth=5;c2.fillRect(380,GY+250,320,70);c2.strokeRect(380,GY+250,320,70);
    P(c2,'temujin',540,GY+255,1.6,t,{eyes:'sly',brow:'flat',mouth:'smirk'});
    for(let r=0;r<3;r++){const s=1.3+r*0.35,y=GY+480+r*200;for(let i=0;i<5;i++){const x=80+i*230+(r%2)*110;P(c2,['noble','warrior','warrior2'][(i+r)%3],x,y,s,t,{back:1,seed:i+r*7,crouch:kn*40,lean:kn*0.25});}}}});
  dzYear(c,'1206',clamp((t-TW('1206')+0.1)/0.35));vignette(c,0.45);};
// 21 · "Class change: Universal Ruler."
SH.classc=function(c,t){L2={dx:1,rim:'#ffe0a0',amb:'#2a2030'};const tc=TW('universal')-0.1;steppe(c,t,{x:540,y:1300,z:1.0,mm:85},{sky:'gold',snowfall:false,world:(c2,GY)=>{
    sysBurst(c2,t,tc,540,GY+300,'255,210,90');P(c2,t>tc?'khan':'temujin',540,GY+720,2.8,t,{eyes:'sly',brow:'flat',mouth:'smirk',hf:[38,92],hb:[-38,92]});}});if(Math.abs(t-tc)<0.08){c.fillStyle='rgba(255,240,200,0.4)';c.fillRect(0,0,W,H);}
  sysMsg(c,t,A(20)-0.1,[['CLASS CHANGE',A(20),GOLD_C,52],['UNIVERSAL RULER',tc,'#fff',66]],{y:640,h:330,title:'EVOLUTION',icon:'♛',col:GOLD_C});vignette(c,0.45);};
// 22 · "And here's the scary part." the system glitches out
SH.scary=function(c,t){darkBG(c,t,'#05070c');const k=clamp((t-A(21))/1.2);for(let i=0;i<6;i++){const y=hash(Math.floor(t*20)+i)*H;c.fillStyle=`rgba(95,227,255,${0.25*k})`;c.fillRect(0,y,W,4+hash(i)*10);}
  if(sysFrame(c,540+(hash(Math.floor(t*30))-0.5)*40*k,900,760,260,1-k*0.6,{t,title:'SYSTEM',col:k>0.5?RED_C:SYS})){sysLine(c,'ERROR',0,40,72,1,RED_C,{glow:1});sysEnd(c);}};
// 23 · "The real Genghis Khan never had a system." alone, no windows
SH.real=function(c,t){L2={dx:1,rim:'#ffd0a0',amb:'#2a2a3a'};steppe(c,t,{x:540,y:1300,z:lerp(1.0,1.06,clamp((t-A(22))/2.4)),mm:85},{sky:'dawn',snow:1,snowfall:true,world:(c2,GY)=>{P(c2,'khan',540,GY+720,2.8,t,{eyes:'open',brow:'flat',mouth:'flat',hf:[38,92],hb:[-38,92]});}});
  const k=clamp((t-TW('system',1)+0.1)/0.4);if(k>0){c.save();c.globalAlpha=k;txt(c,'NO SYSTEM',540,520,96,'#ffffff',{sw:16,ls:8});c.strokeStyle=RED_C;c.lineWidth=14;c.lineCap='round';seg(c,240,560,240+600*eo(k),480);c.restore();}vignette(c,0.5);};
// 24 · "He still went from eating rats… to ruling an empire from China to Persia."
SH.empire=function(c,t){const tg=TW('ruling')-0.2;const k=eio(clamp((t-tg)/2.2));asiaMap(c,t,{z:lerp(1.6,1.0,k),cx:lerp(103,90,k),cy:lerp(47,42,k),grow:k,labels:k>0.6});
  if(t<tg+0.3){c.save();c.globalAlpha=1-clamp((t-tg)/0.3);marmot(c,540,1200,2.4,t);c.restore();}
  const fade=clamp((t-(END-1.7))/1.7);if(fade>0){c.fillStyle=`rgba(0,0,0,${fade})`;c.fillRect(0,0,W,H);}};
function dzYear(c,s,k,y=430){if(k<=0)return;c.save();c.translate(540,y);const sc=lerp(1.7,1,eo(k));c.scale(sc,sc);c.globalAlpha=clamp(k*2);txt(c,s,0,0,150,GOLD_C,{sw:22});c.restore();}
window.SHOTS=[[0,'hook'],[A(1)-0.1,'screen'],[A(2)-0.1,'activated'],[A(3)-0.1,'rules'],[A(4)-0.1,'xp'],[A(5)-0.1,'levelup'],[A(6)-0.1,'stats'],[A(8)-0.1,'quest'],[A(9)-0.1,'hunt'],[A(10)-0.1,'skill'],[A(11)-0.1,'birds'],
  [A(12)-0.1,'caught'],[A(13)-0.1,'hidden'],[A(14)-0.1,'escape'],[A(15)-0.1,'title'],[A(16)-0.1,'cheat'],[A(17)-0.1,'switch'],[A(18)-0.1,'army'],[A(19)-0.1,'kurultai'],[A(20)-0.1,'classc'],[A(21)-0.1,'scary'],[A(22)-0.1,'real'],[A(23)-0.1,'empire']];
window.IMPACTS=[[A(2),10,0.3,'#9fe8ff',0.35],[A(5),12,0.3,'#ffe08a',0.3],[TW('locked')+0.35,18,0.35],[A(15),10,0.3,'#ffe08a',0.3],[TW('universal'),16,0.4,'#ffe08a',0.4]];
