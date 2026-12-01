SHOTS.length=0;SHOTS.push([0,(c,t)=>{t=3.1;T=t;cam(c,'cv_h3',{z:1.03,still:1});
  const pit=pp([0,-PD2+0.7,1.5]);glowAt(c,pit.x,pit.y,900,'90,255,90',0.55);uGlow(c,t,1.4);
  const top=pp([17,13.5,-12]);steamPuffs(c,t,Math.min(top.x,1000),top.y,2.8,18,0.8,0.35);c.restore();
  for(let i=0;i<45;i++){const x=hash(i)*620,y=1150+hash(i*3)*700;glowDot(c,x,y,3+hash(i*5)*5,'120,255,120',0.35+0.55*hash(i*7));}
  cgrade(c,t,{top:'rgba(255,130,70,0.25)',v:0.6});
  // dark top gradient for the title
  {const g=c.createLinearGradient(0,0,0,820);g.addColorStop(0,'rgba(8,6,14,0.92)');g.addColorStop(1,'rgba(8,6,14,0)');c.fillStyle=g;c.fillRect(0,0,W,820);}
  {const g=c.createLinearGradient(0,1500,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,10,4,0.55)');c.fillStyle=g;c.fillRect(0,1500,W,420);}
  const line=(parts,y,size)=>{const m=sz=>{c.font=`900 ${sz}px "Inter Display"`;c.letterSpacing='3px';const ws=parts.map(p=>c.measureText(p[0]).width);return [ws,ws.reduce((a,b)=>a+b,0)+sz*0.25*(parts.length-1)];};let [ws,tot]=m(size);if(tot>980){size*=980/tot;[ws,tot]=m(size);}let x=540-tot/2;parts.forEach((p,i)=>{txt(c,p[0],x+ws[i]/2,y,size,p[1],{sw:size*0.18,ls:3});x+=ws[i]+size*0.25;});};
  c.save();c.shadowColor='rgba(0,0,0,0.9)';c.shadowBlur=40;c.shadowOffsetY=12;
  txt(c,'HOW TO BUILD A',540,140,70,'#ffd23f',{sw:14,ls:10});line([['NUCLEAR','#ffffff']],310,200);line([['POWER','#ffffff'],['PLANT','#ffffff']],490,170);line([['IN YOUR','#ffffff'],['BACKYARD','#ff2a22']],650,110);c.restore();
  trefoil(c,940,1780,70,1);vignette(c,0.45);}]);
