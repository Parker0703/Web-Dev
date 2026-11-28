SH.cover=function(c,t){t=2.0;L2={dx:1,rim:'#ffe0a0',amb:'#2a2a3a'};
  steppe(c,t,{x:540,y:1250,z:1.0,mm:35},{sky:'gold',snowfall:false,world:(c2,GY)=>{
    for(let r=0;r<4;r++){const s=0.4+r*0.12,y=GY+40+r*60;for(let x=-500+(r%2)*40;x<1600;x+=70*s+18)P(c2,r%2?'warrior2':'warrior',x,y,s,t,{seed:x+r,eyes:'open',brow:'angry',mouth:'flat'});}
    c2.save();c2.globalCompositeOperation='lighter';const g=c2.createRadialGradient(540,GY+300,0,540,GY+300,760);g.addColorStop(0,'rgba(255,190,80,0.5)');g.addColorStop(1,'rgba(255,160,60,0)');c2.fillStyle=g;c2.fillRect(-300,GY-600,1700,1800);c2.restore();
    P(c2,'temujin',400,GY+990,3.3,t,{eyes:'sly',brow:'angry',mouth:'smirk',hf:[44,92],hb:[-44,92]});}});
  // status window, tilted, beside him
  c.save();c.translate(800,1480);c.rotate(0.05);c.scale(0.92,0.92);c.translate(-540,-900);
  if(sysFrame(c,540,900,500,420,1,{title:'STATUS',icon:'i',t})){c.textBaseline='middle';const rows=[['LEVEL','MAX','#ffffff'],['CLASS','RULER',GOLD_C],['CHA','999',RED_C]];rows.forEach(([a,b,col],i)=>{const y=-60+i*86;c.font='900 44px "Inter Display"';c.textAlign='left';c.fillStyle=SYS;c.fillText(a,-210,y);c.textAlign='right';c.fillStyle=col;c.shadowColor=col;c.shadowBlur=14;c.fillText(b,210,y);c.shadowBlur=0;});sysEnd(c);}
  c.restore();
  const tg=c.createLinearGradient(0,0,0,760);tg.addColorStop(0,'rgba(10,8,20,0.9)');tg.addColorStop(1,'rgba(10,8,20,0)');c.fillStyle=tg;c.fillRect(0,0,W,760);
  c.save();c.shadowColor='rgba(0,0,0,0.9)';c.shadowBlur=40;c.shadowOffsetY=12;
  const fitLine=(parts,y,size)=>{const m=sz=>{c.font=`900 ${sz}px "Inter Display"`;c.letterSpacing='2px';const ws=parts.map(p=>c.measureText(p[0]).width);return [ws,ws.reduce((a,b)=>a+b,0)+sz*0.25*(parts.length-1)];};let [ws,tot]=m(size);if(tot>960){size*=960/tot;[ws,tot]=m(size);}let x=540-tot/2;parts.forEach((p,i)=>{txt(c,p[0],x+ws[i]/2,y,size,p[1],{sw:size*0.18,ls:2});x+=ws[i]+size*0.25;});};
  txt(c,'WHAT IF',540,150,80,'#ffd23f',{sw:16,ls:10});fitLine([['GENGHIS','#fff'],['KHAN','#fff']],310,150);fitLine([['HAD','#fff'],['A','#fff'],['SYSTEM?','#ff2a22']],490,150);c.restore();
  vignette(c,0.45);};
