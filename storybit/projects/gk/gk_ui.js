'use strict';
// ===== the SYSTEM: holographic blue windows, notifications, status screen, XP bar =====
const SYS='#5fe3ff',SYS2='#2aa8ff',SYSD='rgba(6,14,32,0.86)';
// pop/glitch-in amount: k 0..1
function sysFrame(c,x,y,w,h,k,o={}){if(k<=0)return false;const col=o.col||SYS;c.save();const sc=lerp(0.86,1,eo(clamp(k*1.4)));const gl=k<0.35?(hash(Math.floor(k*60))-0.5)*24:0;c.translate(x+gl,y);c.scale(sc,lerp(0.08,1,eo(clamp(k*2))));c.globalAlpha=clamp(k*3)*(o.alpha??1);
  c.fillStyle=o.bg||SYSD;c.beginPath();c.roundRect(-w/2,-h/2,w,h,14);c.fill();
  c.save();c.beginPath();c.roundRect(-w/2,-h/2,w,h,14);c.clip();c.fillStyle='rgba(95,227,255,0.035)';for(let yy=-h/2;yy<h/2;yy+=6)c.fillRect(-w/2,yy,w,2);const sh=((performance.now?0:0)+(o.t||0)*300)%(h+200)-100;const gg=c.createLinearGradient(0,-h/2+sh-60,0,-h/2+sh+60);gg.addColorStop(0,'rgba(95,227,255,0)');gg.addColorStop(0.5,'rgba(95,227,255,0.08)');gg.addColorStop(1,'rgba(95,227,255,0)');c.fillStyle=gg;c.fillRect(-w/2,-h/2,w,h);c.restore();
  c.strokeStyle=col;c.lineWidth=4;c.shadowColor=col;c.shadowBlur=26;c.beginPath();c.roundRect(-w/2,-h/2,w,h,14);c.stroke();c.shadowBlur=0;
  c.lineWidth=7;const b=34;for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){c.beginPath();c.moveTo(sx*w/2,sy*(h/2-b));c.lineTo(sx*w/2,sy*h/2);c.lineTo(sx*(w/2-b),sy*h/2);c.stroke();}
  if(o.title){c.fillStyle=`rgba(95,227,255,0.12)`;c.fillRect(-w/2+20,-h/2+20,w-40,74);c.strokeStyle=col;c.lineWidth=2;c.strokeRect(-w/2+20,-h/2+20,w-40,74);
    c.beginPath();c.arc(-w/2+64,-h/2+57,22,0,TAU);c.strokeStyle=col;c.lineWidth=4;c.stroke();c.font='900 32px "Inter Display"';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(o.icon||'!',-w/2+64,-h/2+58);
    c.font='800 34px "Inter Display"';c.letterSpacing='8px';c.fillStyle='#e8fbff';c.textAlign='center';c.fillText(o.title,20,-h/2+58);c.letterSpacing='0px';}
  return true;}
function sysEnd(c){c.restore();}
// typewriter text inside a window (local coords)
function sysLine(c,s,x,y,size,k,col='#e8fbff',o={}){if(k<=0)return;const n=Math.floor(s.length*clamp(k));c.save();c.font=`${o.w||800} ${size}px "Inter Display"`;c.textAlign=o.al||'center';c.textBaseline='middle';c.fillStyle=col;if(o.glow){c.shadowColor=col;c.shadowBlur=18;}c.letterSpacing=(o.ls||2)+'px';c.fillText(s.slice(0,n),x,y);c.restore();}
// a full message window: title + lines appearing at times
function sysMsg(c,t,t0,lines,o={}){const k=(t-t0)/0.35;const w=o.w||900,h=o.h||(160+lines.length*86);if(!sysFrame(c,540,o.y||820,w,h,k,{title:o.title||'SYSTEM',icon:o.icon,col:o.col,t}))return;
  lines.forEach((L,i)=>{const [s,tt,col,sz]=L;sysLine(c,s,0,-h/2+150+i*86,sz||46,(t-(tt??t0+0.2+i*0.3))/0.5,col||'#e8fbff',{glow:!!col});});sysEnd(c);}
// small toast notification sliding in (top)
function toast(c,t,t0,s,o={}){const k=(t-t0);if(k<0||k>(o.dur||2.2))return;const a=Math.min(clamp(k/0.25),clamp(((o.dur||2.2)-k)/0.3));const y=o.y??470;const col=o.col||SYS;c.save();c.globalAlpha=a;c.translate(540+(1-eo(clamp(k/0.3)))*300,y);
  c.font='800 40px "Inter Display"';c.letterSpacing='3px';const w=c.measureText(s).width+120;c.fillStyle=SYSD;c.beginPath();c.roundRect(-w/2,-46,w,92,46);c.fill();c.strokeStyle=col;c.lineWidth=4;c.shadowColor=col;c.shadowBlur=22;c.stroke();c.shadowBlur=0;
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,3);c.restore();}
// floating "+10 XP"
function plusPop(c,t,t0,s,x,y,col=SYS){const k=t-t0;if(k<0||k>1.2)return;c.save();c.globalAlpha=1-clamp((k-0.7)/0.5);txt(c,s,x,y-k*120,52,col,{sw:10});c.restore();}
// XP bar
function xpBar(c,t,x,y,w,v,o={}){c.save();c.fillStyle='rgba(6,14,32,0.85)';c.beginPath();c.roundRect(x-w/2,y-20,w,40,20);c.fill();c.strokeStyle=SYS;c.lineWidth=3;c.shadowColor=SYS;c.shadowBlur=14;c.stroke();c.shadowBlur=0;
  const g=c.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'#2aa8ff');g.addColorStop(1,'#9ff0ff');c.fillStyle=g;c.beginPath();c.roundRect(x-w/2+5,y-15,Math.max(0,(w-10)*clamp(v)),30,15);c.fill();
  txt(c,o.label||'XP',x-w/2-50,y+2,30,SYS,{sw:0});if(o.lv)txt(c,'LV.'+o.lv,x+w/2+70,y+2,34,'#fff',{sw:8});c.restore();}
// the STATUS window: name, level, class, title, 4 stats with highlights
const STATS=['STR','AGI','INT','CHA'];
function statusWin(c,t,t0,st,o={}){const w=880,h=760;const k=(t-t0)/0.35;if(!sysFrame(c,540,o.y||740,w,h,k,{title:'STATUS',icon:'i',t}))return;
  const y0=-h/2+150;c.textBaseline='middle';const row=(lab,val,y,col='#e8fbff')=>{c.font='800 38px "Inter Display"';c.textAlign='left';c.fillStyle=SYS;c.fillText(lab,-w/2+60,y);c.textAlign='right';c.fillStyle=col;c.fillText(val,w/2-60,y);};
  row('NAME',st.name||'TEMÜJIN',y0);row('LEVEL',String(st.lv||1),y0+60,'#fff');row('CLASS',st.cls||'NONE',y0+120,st.clsCol||'#e8fbff');row('TITLE',st.title||'—',y0+180,st.titleCol||'#e8fbff');
  c.strokeStyle='rgba(95,227,255,0.35)';c.lineWidth=2;seg(c,-w/2+50,y0+225,w/2-50,y0+225);
  STATS.forEach((S,i)=>{const y=y0+290+i*78;const hi=st.hi&&st.hi[S];const v=st[S]??5;const hk=hi?clamp(hi):0;
    if(hk>0){c.save();c.globalAlpha=hk*0.9;c.fillStyle=S==='CHA'?'rgba(255,80,60,0.18)':'rgba(95,227,255,0.18)';c.fillRect(-w/2+36,y-34,w-72,68);c.strokeStyle=S==='CHA'?'#ff6a5a':SYS;c.lineWidth=3;c.strokeRect(-w/2+36,y-34,w-72,68);c.restore();}
    c.font='900 44px "Inter Display"';c.textAlign='left';c.fillStyle=S==='CHA'&&st.chaRed?'#ff6a5a':SYS;c.fillText(S,-w/2+60,y);
    const bw=420;c.fillStyle='rgba(95,227,255,0.12)';c.fillRect(-w/2+190,y-12,bw,24);c.fillStyle=S==='CHA'&&st.chaRed?'#ff6a5a':'#5fe3ff';c.fillRect(-w/2+190,y-12,bw*clamp(v/(st.max||100)),24);
    c.textAlign='right';c.fillStyle='#fff';c.fillText(String(Math.round(v)),w/2-60,y);});
  if(st.pts!=null){c.font='800 34px "Inter Display"';c.textAlign='center';c.fillStyle=GOLD_C;c.fillText('POINTS AVAILABLE: '+st.pts,0,h/2-50);}sysEnd(c);}
// burst rays behind a big notification
function sysBurst(c,t,t0,x,y,col='95,227,255'){const k=t-t0;if(k<0||k>1.6)return;const a=1-clamp(k/1.6);c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(k*0.4);for(let i=0;i<18;i++){c.rotate(TAU/18);const g=c.createLinearGradient(0,0,0,-900);g.addColorStop(0,`rgba(${col},${0.4*a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.moveTo(-10,0);c.lineTo(-60,-900);c.lineTo(60,-900);c.lineTo(10,0);c.fill();}c.restore();}
// blue light cast by a window onto a scene
function sysGlow(c,x,y,r,a=0.4){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(95,200,255,${a})`);g.addColorStop(1,'rgba(95,200,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
