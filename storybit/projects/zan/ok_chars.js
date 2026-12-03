'use strict';
// ===================== Harrison Okene · cast =====================
const SKD='#7a4e34',SKD2='#6a4430',SKM='#c89a76';
Object.assign(KIND2,{
  harrison:Object.assign(mkK({coat:'#f2f0ea',trim:'#d8d4c8',skin:SKD,pants:'#3a4a6a'}),{robe:false,long:false,hair4:'crew',hair:'#141010',browW:1.3,browCol:'#141010'}),
  harrisonW:Object.assign(mkK({coat:'#c8ccc4',trim:'#a8aca4',skin:SKD,pants:'#2a3a5a'}),{robe:false,long:false,hair4:'crew',hair:'#141010',browW:1.3,browCol:'#141010'}),// soaked
  crew1:Object.assign(mkK({coat:'#e87a1a',trim:'#2a2a2a',skin:SKD2,pants:'#2a3a5a'}),{robe:false,long:false,hair4:'crew',hair:'#141010',hat2:'hardhat',hatCol:'#f0d040',browW:1.3,browCol:'#141010'}),
  crew2:Object.assign(mkK({coat:'#2a4a7a',trim:'#e8e8e8',skin:SKD,pants:'#2a2a30'}),{robe:false,long:false,hair4:'crew',hair:'#141010',browW:1.3,browCol:'#141010'}),
  diver:Object.assign(mkK({coat:'#1a1c22',trim:'#e8b830',skin:SKM,pants:'#1a1c22'}),{robe:false,long:false,hair4:'crew',hair:'#2a2018',hat2:'divehelm',hatCol:'#e8b830',browW:1.3,tanks:1}),
  diver2:Object.assign(mkK({coat:'#1a1c22',trim:'#d83a2a',skin:SK[1],pants:'#1a1c22'}),{robe:false,long:false,hair4:'crew',hair:'#4a3a2a',hat2:'divehelm',hatCol:'#d83a2a',browW:1.3,tanks:1}),
});
// clear-domed diving helmet (face stays visible through the glass) with a head lamp; site hard hat
{const _hd=hatDraw;hatDraw=function(c,K,R,f,v,s,lift=0){const T=K.hat2;if(T!=='divehelm'&&T!=='hardhat')return _hd(c,K,R,f,v,s,lift);const lw=Math.max(2,4.5*s);c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=lw;
  if(T==='hardhat'){c.fillStyle=K.hatCol;c.beginPath();c.moveTo(-R*1.05,-R*0.45);c.bezierCurveTo(-R*1.0,-R*1.5,R*1.0,-R*1.5,R*1.05,-R*0.45);c.closePath();c.fill();c.stroke();c.beginPath();c.ellipse(0,-R*0.45,R*1.25,R*0.16,0,0,TAU);c.fill();c.stroke();c.restore();return;}
  // dome: a clear bubble around the whole head
  c.fillStyle='rgba(190,230,255,0.16)';c.strokeStyle=K.hatCol;c.lineWidth=lw*1.6;c.beginPath();c.arc(0,-R*0.1,R*1.42,0,TAU);c.fill();c.stroke();c.strokeStyle=OL;c.lineWidth=lw*0.7;c.beginPath();c.arc(0,-R*0.1,R*1.42+lw,0,TAU);c.stroke();
  c.strokeStyle='rgba(255,255,255,0.55)';c.lineWidth=lw*1.2;c.beginPath();c.arc(0,-R*0.1,R*1.18,Math.PI*1.1,Math.PI*1.45);c.stroke();
  c.fillStyle='#2a2d33';c.strokeStyle=OL;c.lineWidth=lw*0.8;c.beginPath();c.roundRect(-R*0.38,-R*1.85,R*0.76,R*0.42,R*0.1);c.fill();c.stroke();c.fillStyle='#fffbe0';c.beginPath();c.arc(0,-R*1.64,R*0.14,0,TAU);c.fill();
  c.fillStyle=K.hatCol;c.beginPath();c.roundRect(-R*1.1,R*1.08,R*2.2,R*0.32,R*0.1);c.fill();c.stroke();c.restore();};}
// scuba tanks behind a diver (call before who)
function tanks(c,pos,o={}){const p=o.abs?{x:o.abs.x,y:o.abs.y,s:o.abs.s}:pp(pos);if(!o.abs&&p.w<=0.1)return;const m=p.s/0.0061;c.save();c.fillStyle='#e8b830';c.strokeStyle=OL;c.lineWidth=Math.max(2,0.02*m);
  for(const dx of [-0.13,0.13]){c.beginPath();c.roundRect(p.x+dx*m-0.09*m,p.y-1.48*m,0.18*m,0.62*m,0.08*m);c.fill();c.stroke();}c.fillStyle='#3a3d44';c.fillRect(p.x-0.05*m,p.y-1.56*m,0.1*m,0.1*m);c.restore();}
