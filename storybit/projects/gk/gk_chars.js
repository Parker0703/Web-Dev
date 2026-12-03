'use strict';
// ===== Genghis Khan · Mongol cast (Style B / fig2) =====
// deel robes (side-closing, sash), fur-brimmed hats, steppe helmets; boy Temüjin is the same rig at a smaller scale
Object.assign(KIND2,{
  temboy:{coat:'#6a4a34',limb:'#f2f0ea',hat:'mfur',hatCol:'#5a3a26',furCol:'#8a6a4a',hair:'#1a1410',skirt:'#6a4a34',skirtL:44,deel:'#3a2a20',sash:'#8a2a22',ragged:1},
  temteen:{braidsOnly:1,gk:'#1a1410',coat:'#5a4a3a',limb:'#f2f0ea',hat:'none',hair:'#1a1410',skirt:'#5a4a3a',skirtL:48,deel:'#3a2e24',sash:'#6a3a22',ragged:1},
  temujin:{coat:'#2a4a7a',limb:'#f2f0ea',hat:'mfur',hatCol:'#7a1a1e',furCol:'#3a2a1c',hair:'#1a1410',skirt:'#2a4a7a',skirtL:52,deel:'#d8b040',sash:'#c8a030',gk:'#1a1410',furCollar:'#3a2a1c'},
  khan:{coat:'#5a1418',limb:'#f2f0ea',hat:'khanhat',hatCol:'#efe9dc',furCol:'#f4eee0',hair:'#3a3430',skirt:'#5a1418',skirtL:60,deel:'#f0c040',sash:'#f0c040',gk:'#d8d4cc',gkOld:1,furCollar:'#f4eee0'},
  mother:{coat:'#4a5a6a',limb:'#f2f0ea',hat:'boqta',hatCol:'#3a2a3a',hair:'#1a1410',skirt:'#4a5a6a',skirtL:76,deel:'#2a3440',sash:'#8a3a3a',fem:1},
  sib:{coat:'#6a5a3a',limb:'#f2f0ea',hat:'mfur',hatCol:'#4a3a2a',furCol:'#7a6a50',hair:'#1a1410',skirt:'#6a5a3a',skirtL:44,deel:'#3a3020',sash:'#5a4a2a',ragged:1},
  rival:{coat:'#5a2a2a',limb:'#f2f0ea',hat:'mhelm',hair:'#1a1410',skirt:'#5a2a2a',skirtL:50,deel:'#2a1414',sash:'#2a2a2a',armor:1},
  rival2:{coat:'#4a3a2a',limb:'#f2f0ea',hat:'mfur',hatCol:'#2a1e14',furCol:'#5a4a38',hair:'#1a1410',skirt:'#4a3a2a',skirtL:50,deel:'#241a10',sash:'#5a2020'},
  warrior:{coat:'#3a4a6a',limb:'#f2f0ea',hat:'mhelm',hair:'#1a1410',skirt:'#3a4a6a',skirtL:50,deel:'#1e2a40',sash:'#8a6a2a',armor:1},
  warrior2:{coat:'#4a5a3a',limb:'#f2f0ea',hat:'mfur',hatCol:'#2a3020',furCol:'#7a6a4a',hair:'#1a1410',skirt:'#4a5a3a',skirtL:50,deel:'#2a3020',sash:'#8a3a2a'},
  noble:{coat:'#5a3a6a',limb:'#f2f0ea',hat:'mfur',hatCol:'#3a2048',furCol:'#d8c8a8',hair:'#1a1410',skirt:'#5a3a6a',skirtL:56,deel:'#d8b040',sash:'#d8b040',stache:1},
});
// deel details on the torso: diagonal side closure with trim, sash, lamellar plates for armoured men, patches for the poor
{const _rT=romanTorso;romanTorso=function(c,K,s,f,t,TOR){_rT(c,K,s,f,t,TOR);if(!K.deel)return;const top=-TOR*s;
  if(K.armor){c.save();c.beginPath();c.moveTo(-23*s,top+8*s);c.quadraticCurveTo(0,top,23*s,top+8*s);c.lineTo(27*s,6*s);c.quadraticCurveTo(0,12*s,-27*s,6*s);c.closePath();c.clip();
    for(let r=0;r<8;r++)for(let k=-3;k<=3;k++){c.fillStyle=(r+k)%2?'#8a8c94':'#6a6c74';c.fillRect(k*8*s-3.5*s+(r%2)*4*s,top+12*s+r*11*s,7*s,10*s);}c.strokeStyle='rgba(0,0,0,0.35)';c.lineWidth=1.2*s;for(let r=0;r<8;r++){c.beginPath();c.moveTo(-27*s,top+22*s+r*11*s);c.lineTo(27*s,top+22*s+r*11*s);c.stroke();}c.restore();}
  c.strokeStyle=K.deel;c.lineWidth=7*s;c.lineCap='round';c.beginPath();c.moveTo(-f*6*s,top+6*s);c.quadraticCurveTo(f*10*s,top+20*s,f*18*s,top+40*s);c.lineTo(f*14*s,-4*s);c.stroke();c.strokeStyle=K2;c.lineWidth=1.6*s;c.stroke();
  c.fillStyle=K.sash;c.fillRect(-27*s,-16*s,54*s,12*s);c.strokeStyle=K2;c.lineWidth=2.4*s;c.strokeRect(-27*s,-16*s,54*s,12*s);c.fillStyle=K.sash;c.fillRect(f*8*s,-6*s,7*s,22*s);
  if(K.furCollar){c.fillStyle=K.furCollar;c.strokeStyle=K2;c.lineWidth=3*s;c.beginPath();c.ellipse(0,top+6*s,30*s,13*s,0,0,TAU);c.fill();c.stroke();c.strokeStyle='rgba(0,0,0,0.25)';c.lineWidth=1.4*s;for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(i*4.5*s,top-4*s);c.lineTo(i*4.8*s,top+16*s);c.stroke();}}
  if(K.ragged){c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(-18*s,top+50*s,10*s,9*s);c.fillRect(8*s,top+28*s,9*s,8*s);c.strokeStyle='rgba(255,255,255,0.25)';c.lineWidth=1.4*s;c.strokeRect(-18*s,top+50*s,10*s,9*s);}};}
// hats: fur-brimmed Mongol cap, the khan's tall hat with white fur, steppe helmet with aventail, married woman's tall boqta
function gkFace(c,K,s,R){const o=CURO||{};const ox=o.view==='3q'?(o.f||1)*R*0.2:0;const col=K.gk,dk=shd(col,-0.3);c.save();c.lineCap='round';c.lineJoin='round';
  for(const sx of [-1,1]){const bx=sx*R*0.9+ox*0.3;c.strokeStyle=K2;c.lineWidth=13*s;c.beginPath();c.moveTo(bx,-R*0.2);c.quadraticCurveTo(bx+sx*R*0.22,R*0.5,bx+sx*R*0.08,R*1.15);c.stroke();c.strokeStyle=K.hair||'#1a1410';c.lineWidth=8*s;c.stroke();
    c.strokeStyle='rgba(255,255,255,0.18)';c.lineWidth=2*s;for(let k=0;k<5;k++){const yy=-R*0.05+k*R*0.24;c.beginPath();c.moveTo(bx+sx*R*0.02+sx*R*0.1*(k/5)-4*s,yy);c.lineTo(bx+sx*R*0.1*(k/5)+4*s,yy+6*s);c.stroke();}
    c.fillStyle=K.hair||'#1a1410';c.beginPath();c.arc(bx+sx*R*0.08,R*1.2,5*s,0,TAU);c.fill();}
  if(K.braidsOnly){c.restore();return;}
  const my=R*0.46,mx=ox*0.8;const bl=K.gkOld?R*1.05:R*0.75;
  c.fillStyle=col;c.strokeStyle=K2;c.lineWidth=3*s;c.beginPath();c.moveTo(mx-R*0.22,R*0.62);c.quadraticCurveTo(mx-R*0.18,R*0.62+bl*0.6,mx,R*0.62+bl);c.quadraticCurveTo(mx+R*0.18,R*0.62+bl*0.6,mx+R*0.22,R*0.62);c.quadraticCurveTo(mx,R*0.72,mx-R*0.22,R*0.62);c.closePath();c.fill();c.stroke();
  c.strokeStyle=dk;c.lineWidth=1.6*s;for(const dx of [-0.08,0,0.08]){c.beginPath();c.moveTo(mx+dx*R,R*0.7);c.lineTo(mx+dx*R*0.6,R*0.62+bl*0.85);c.stroke();}
  for(const sx of [-1,1]){c.strokeStyle=K2;c.lineWidth=8*s;c.beginPath();c.moveTo(mx+sx*R*0.04,my-R*0.04);c.quadraticCurveTo(mx+sx*R*0.36,my-R*0.06,mx+sx*R*0.42,my+R*0.3);c.quadraticCurveTo(mx+sx*R*0.46,my+R*0.62,mx+sx*R*0.4,my+R*0.78);c.stroke();
    c.strokeStyle=col;c.lineWidth=4.6*s;c.stroke();}
  c.restore();}
{const _h=hat2b;hat2b=function(c,h,s,f,R,t){const K0=CURK||{};if(K0.gk&&!(CURO&&CURO.back))gkFace(c,K0,s,R);if(!['mfur','khanhat','mhelm','boqta'].includes(h))return _h(c,h,s,f,R,t);const K=CURK||{};c.save();c.strokeStyle=K2;c.lineWidth=4*s;c.lineJoin='round';
  if(h==='mfur'||h==='khanhat'){const col=K.hatCol||'#3a2a1a',fur=K.furCol||'#8a6a4a';const tall=h==='khanhat'?1.35:1;
    const g=c.createLinearGradient(0,-R*1.9*tall,0,-R*0.5);g.addColorStop(0,shd(col,0.25));g.addColorStop(1,shd(col,-0.15));c.fillStyle=g;c.beginPath();c.moveTo(-R*0.82,-R*0.7);c.quadraticCurveTo(-R*0.7,-R*1.7*tall,R*0.05,-R*1.95*tall);c.quadraticCurveTo(R*0.75,-R*1.7*tall,R*0.82,-R*0.7);c.closePath();c.fill();c.stroke();
    if(h==='khanhat'){c.fillStyle='#f0c040';c.beginPath();c.arc(R*0.05,-R*1.98*tall,R*0.14,0,TAU);c.fill();c.stroke();c.strokeStyle='#f0c040';c.lineWidth=3*s;c.beginPath();c.moveTo(-R*0.5,-R*1.2);c.quadraticCurveTo(0,-R*1.45,R*0.5,-R*1.2);c.stroke();}
    const fg=c.createLinearGradient(0,-R*1.05,0,-R*0.4);fg.addColorStop(0,shd(fur,0.2));fg.addColorStop(1,shd(fur,-0.25));c.fillStyle=fg;c.strokeStyle=K2;c.lineWidth=4*s;c.beginPath();c.ellipse(0,-R*0.72,R*1.18,R*0.3,0,0,TAU);c.fill();c.stroke();
    c.strokeStyle='rgba(0,0,0,0.25)';c.lineWidth=1.6*s;for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(i*R*0.2,-R*0.92);c.lineTo(i*R*0.21,-R*0.52);c.stroke();}
    for(const sx of [-1,1]){c.fillStyle=shd(fur,-0.1);c.strokeStyle=K2;c.lineWidth=3*s;c.beginPath();c.ellipse(sx*R*1.02,-R*0.32,R*0.22,R*0.42,sx*0.2,0,TAU);c.fill();c.stroke();}}
  else if(h==='mhelm'){const g=c.createRadialGradient(-R*0.3,-R*1.4,R*0.1,0,-R*0.9,R*1.3);g.addColorStop(0,'#d8dae0');g.addColorStop(0.6,'#8a8c94');g.addColorStop(1,'#4a4c54');
    c.fillStyle='#6a4a2a';for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*R*0.95,-R*0.5);c.lineTo(sx*R*1.2,R*0.4);c.lineTo(sx*R*0.85,R*0.45);c.lineTo(sx*R*0.78,-R*0.4);c.closePath();c.fill();c.stroke();}
    c.fillStyle=g;c.beginPath();c.moveTo(-R*1.02,-R*0.5);c.quadraticCurveTo(-R*0.95,-R*1.55,0,-R*1.95);c.quadraticCurveTo(R*0.95,-R*1.55,R*1.02,-R*0.5);c.quadraticCurveTo(0,-R*0.68,-R*1.02,-R*0.5);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#5a3a1a';c.lineWidth=5*s;c.beginPath();c.moveTo(0,-R*1.95);c.lineTo(0,-R*2.4);c.stroke();c.fillStyle='#b8201a';c.beginPath();c.moveTo(0,-R*2.4);c.quadraticCurveTo(-R*0.3,-R*2.1,-R*0.2,-R*1.85);c.quadraticCurveTo(0,-R*2.0,0,-R*2.4);c.fill();
    c.strokeStyle='#c8a040';c.lineWidth=3*s;c.beginPath();c.moveTo(-R*0.98,-R*0.58);c.quadraticCurveTo(0,-R*0.78,R*0.98,-R*0.58);c.stroke();}
  else if(h==='boqta'){const col=K.hatCol||'#3a2a3a';c.fillStyle=col;c.beginPath();c.moveTo(-R*0.5,-R*0.85);c.lineTo(-R*0.3,-R*2.6);c.lineTo(R*0.3,-R*2.7);c.lineTo(R*0.5,-R*0.85);c.closePath();c.fill();c.stroke();
    c.fillStyle='#c8a040';c.fillRect(-R*0.34,-R*2.72,R*0.68,R*0.16);c.strokeRect(-R*0.34,-R*2.72,R*0.68,R*0.16);c.fillStyle='#2a2a3a';c.beginPath();c.ellipse(0,-R*0.78,R*1.05,R*0.26,0,0,TAU);c.fill();c.stroke();}
  c.restore();};}
let CURK=null,CURO=null;{const _f=fig2;fig2=function(c,o){CURK=KIND2[o.kind]||null;CURO=o;return _f(c,o);};}
