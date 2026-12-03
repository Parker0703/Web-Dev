SHOTS.length=0;SHOTS.push([0,(c,t)=>{t=36.4;T=t;camAt(c,'fi_wideR',[0,30,-14],1.06,{});towers(c,t,[0.15,0.45,0.0]);c.restore();snowFx(c,t,90,0.8);
  cgrade(c,t,{tint:'rgba(30,40,70,0.35)',v:0.55});
  {const g=c.createLinearGradient(0,1300,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,10,20,0.7)');c.fillStyle=g;c.fillRect(0,1300,W,620);}
  who(c,'banker',[0,0,0],F('shock','up','o',{seed:4,abs:{x:540,y:2080,s:3.0},sweat:true}));
  kronaCoin(c,880,1250,110,0.4,0.9);
  c.save();const tg=c.createLinearGradient(0,0,0,820);tg.addColorStop(0,'rgba(6,10,20,0.92)');tg.addColorStop(1,'rgba(6,10,20,0)');c.fillStyle=tg;c.fillRect(0,0,W,820);c.restore();
  const line=(parts,y,size)=>{const m=sz=>{c.font=`900 ${sz}px "Inter Display"`;c.letterSpacing='3px';const ws=parts.map(p=>c.measureText(p[0]).width);return [ws,ws.reduce((a,b)=>a+b,0)+sz*0.25*(parts.length-1)];};let [ws,tot]=m(size);if(tot>970){size*=970/tot;[ws,tot]=m(size);}let x=540-tot/2;parts.forEach((p,i)=>{txt(c,p[0],x+ws[i]/2,y,size,p[1],{sw:size*0.18,ls:3});x+=ws[i]+size*0.25;});};
  c.save();c.shadowColor='rgba(0,0,0,0.9)';c.shadowBlur=40;c.shadowOffsetY=12;txt(c,'ICELAND, 2008',540,140,62,'#ffd23f',{sw:13,ls:10});
  line([['3','#ff2a22'],['BANKS','#fff']],300,170);line([['10×','#ff2a22'],['BIGGER','#fff']],480,170);line([['THAN','#fff'],['THE','#fff'],['COUNTRY','#fff']],640,120);c.restore();vignette(c,0.4);}]);
