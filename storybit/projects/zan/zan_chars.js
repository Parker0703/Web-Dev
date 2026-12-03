'use strict';
// ===================== Zanzibar 1896 · cast =====================
Object.assign(KIND2,{
  khalid:Object.assign(mkK({coat:'#2a2440',trim:'#e0b040',skin:'#a87a56',pants:'#f2eee4',sash:'#c8402a'}),{robe:false,long:false,hair4:'crew',hair:'#141010',hat2:'turban',hatCol:'#d8a040',hatJewel:'#c8201a',browW:1.5,browCol:'#141010',beardD:'#141010'}),
  hamad:Object.assign(mkK({coat:'#2a4a3a',trim:'#e0b040',skin:'#a87a56',pants:'#f2eee4'}),{robe:false,long:false,hair4:'crew',hair:'#8a8480',hat2:'turban',hatCol:'#f6f2e8',browW:1.3,browCol:'#8a8480',beardD:'#b8b4ac'}),
  cave:Object.assign(mkK({coat:'#f2f0e6',trim:'#c8c0a8',skin:'#f0c8a6',pants:'#ece8dc'}),{robe:false,long:false,hair4:'crew',hair:'#6a4a2a',hat2:'topee',hatCol:'#f4f0e0',browW:1.3,browCol:'#6a4a2a',mst:'brush',mstCol:'#6a4a2a'}),
  rawson:Object.assign(mkK({coat:'#1a2440',trim:'#e0b040',skin:'#f0c8a6',pants:'#1a2440',belt:1}),{robe:false,long:false,hair4:'crew',hair:'#c8c0b0',hat2:'police',hatCol:'#1a2440',browW:1.4,browCol:'#a8a090',beardD:'#c8c0b0'}),
  askari:Object.assign(mkK({coat:'#f0ece0',trim:'#c8302a',skin:'#5a3a26',pants:'#f0ece0',belt:1}),{robe:false,long:false,hair4:'crew',hair:'#141010',hat2:'kufi',hatCol:'#c8302a',browW:1.3,browCol:'#141010'}),
  askari2:Object.assign(mkK({coat:'#e8e2d0',trim:'#c8302a',skin:'#4a3020',pants:'#e8e2d0',belt:1}),{robe:false,long:false,hair4:'crew',hair:'#141010',hat2:'kufi',hatCol:'#b8282a',browW:1.3,browCol:'#141010'}),
});
// colonial pith helmet (topee)
{const _hd=hatDraw;hatDraw=function(c,K,R,f,v,s,lift=0){if(K.hat2!=='topee')return _hd(c,K,R,f,v,s,lift);const lw=Math.max(2,4.5*s);c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=lw;c.fillStyle=K.hatCol;
  c.beginPath();c.ellipse(0,-R*0.5,R*1.45,R*0.3,0,0,TAU);c.fill();c.stroke();c.beginPath();c.moveTo(-R*1.0,-R*0.55);c.bezierCurveTo(-R*1.0,-R*1.75,R*1.0,-R*1.75,R*1.0,-R*0.55);c.closePath();c.fill();c.stroke();
  c.fillStyle='#c8b890';c.beginPath();c.rect(-R*1.0,-R*0.78,R*2.0,R*0.2);c.fill();c.stroke();c.fillStyle=K.hatCol;c.beginPath();c.arc(0,-R*1.52,R*0.12,0,TAU);c.fill();c.stroke();c.restore();};}
// rifle held at the side / port arms (draw after the figure)
function rifle(c,x,y,s,ang=-1.35){c.save();c.translate(x,y);c.rotate(ang);c.lineCap='round';c.strokeStyle=OL;c.lineWidth=13*s;seg(c,-60*s,0,150*s,0);c.strokeStyle='#6a4426';c.lineWidth=8*s;seg(c,-60*s,0,60*s,0);c.strokeStyle='#3a3a40';c.lineWidth=5*s;seg(c,40*s,-2*s,150*s,-2*s);c.restore();}
// flags
function ujack(c,x,y,w,h,t,ph=0){c.save();c.translate(x,y);const N=12;const wv=i=>Math.sin(t*6+ph-i*0.7)*h*0.08*(i/N);c.beginPath();for(let i=0;i<=N;i++)c.lineTo(i*w/N,wv(i));for(let i=N;i>=0;i--)c.lineTo(i*w/N,h+wv(i));c.closePath();c.save();c.clip();
  const X=(u,v)=>[u*w,v*h+wv(u*N)];const P=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((q,i)=>{const [a,b]=X(...q);i?c.lineTo(a,b):c.moveTo(a,b);});c.fill();};
  c.fillStyle='#1a2a6a';c.fillRect(-5,-h,w+10,h*3);const d=(a,b,cc,ww)=>{c.strokeStyle=cc;c.lineWidth=ww;c.beginPath();for(let i=0;i<=20;i++){const u=lerp(a[0],b[0],i/20),v=lerp(a[1],b[1],i/20);const [p,q]=X(u,v);i?c.lineTo(p,q):c.moveTo(p,q);}c.stroke();};
  d([0,0],[1,1],'#fff',h*0.2);d([0,1],[1,0],'#fff',h*0.2);d([0,0],[1,1],'#c8202a',h*0.07);d([0,1],[1,0],'#c8202a',h*0.07);d([0.5,0],[0.5,1],'#fff',h*0.33);d([0,0.5],[1,0.5],'#fff',h*0.33);d([0.5,0],[0.5,1],'#c8202a',h*0.2);d([0,0.5],[1,0.5],'#c8202a',h*0.2);
  c.restore();c.strokeStyle=OL;c.lineWidth=4;c.beginPath();for(let i=0;i<=N;i++)c.lineTo(i*w/N,wv(i));for(let i=N;i>=0;i--)c.lineTo(i*w/N,h+wv(i));c.closePath();c.stroke();c.restore();}
function redFlag(c,x,y,w,h,t,ph=0,col='#c8202a'){c.save();c.translate(x,y);const N=12;const wv=i=>Math.sin(t*6+ph-i*0.7)*h*0.1*(i/N);c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=4;c.beginPath();for(let i=0;i<=N;i++)c.lineTo(i*w/N,wv(i));for(let i=N;i>=0;i--)c.lineTo(i*w/N,h+wv(i));c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(0,0,0,0.15)';for(let i=0;i<N;i+=3){c.beginPath();c.moveTo(i*w/N,wv(i));c.lineTo((i+1.5)*w/N,wv(i+1.5));c.lineTo((i+1.5)*w/N,h+wv(i+1.5));c.lineTo(i*w/N,h+wv(i));c.fill();}c.restore();}
