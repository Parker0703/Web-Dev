SHOTS.length=0;SHOTS.push([0,(c,t)=>{t=36;T=t;camAt(c,'z_palC',[-14,8,-14],1.0,{});smokeCol(c,t,pp(PAL.c1).x,pp(PAL.c1).y,33,1.2,0.6);smokeCol(c,t,pp(PAL.c2).x,pp(PAL.c2).y,34,1.0,0.5);
  boomAt(c,pp(PAL.c2).x,pp(PAL.c2).y,0.22,1.3,3);boomAt(c,pp(PAL.roofL).x,pp(PAL.roofL).y,0.35,1.0,7);palFlag(c,t);c.restore();
  cgrade(c,t,{tint:'rgba(255,150,80,0.35)',v:0.5});glowAt(c,pp(PAL.c2).x,pp(PAL.c2).y,500,'255,170,80',0.3);
  {const g=c.createLinearGradient(0,1350,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,6,4,0.6)');c.fillStyle=g;c.fillRect(0,1350,W,570);}
  who(c,'khalid',[0,0,0],F('shock','worried','o',{seed:5,f:1,view:'3q',run:1,ph:1.3,abs:{x:560,y:2060,s:2.7}}));
  c.save();const tg=c.createLinearGradient(0,0,0,820);tg.addColorStop(0,'rgba(10,6,4,0.92)');tg.addColorStop(1,'rgba(10,6,4,0)');c.fillStyle=tg;c.fillRect(0,0,W,820);c.restore();
  const line=(parts,y,size)=>{const m=sz=>{c.font=`900 ${sz}px "Inter Display"`;c.letterSpacing='3px';const ws=parts.map(p=>c.measureText(p[0]).width);return [ws,ws.reduce((a,b)=>a+b,0)+sz*0.25*(parts.length-1)];};let [ws,tot]=m(size);if(tot>970){size*=970/tot;[ws,tot]=m(size);}let x=540-tot/2;parts.forEach((p,i)=>{txt(c,p[0],x+ws[i]/2,y,size,p[1],{sw:size*0.18,ls:3});x+=ws[i]+size*0.25;});};
  c.save();c.shadowColor='rgba(0,0,0,0.9)';c.shadowBlur=40;c.shadowOffsetY=12;txt(c,'ZANZIBAR, 1896',540,130,58,'#ffd23f',{sw:12,ls:10});
  line([['THE','#fff'],['WAR','#fff']],290,170);line([['THAT','#fff'],['LASTED','#fff']],450,140);line([['38','#ff2a22'],['MINUTES','#ffd23f']],630,150);c.restore();vignette(c,0.4);}]);
